import http from 'node:http';
import { readFileSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir, hostname } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { runSisterRequest } from '../nova-powers.mjs';
import { SisterTools } from '../nova-tools.mjs';
import { SisterBrowser } from '../nova-browser.mjs';
import { NovaUiSessions } from '../nova-ui-session-store.mjs';
import { SisterMind } from '../nova-mind.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.NOVA_POWERS_UI_PORT || 17660);
const sessions = new Map();
const tasks = new Map();
let busyCount = 0;
let queueTail = Promise.resolve();
// Owner order: no URL permits — this UI runs in its own pane (not a
// browser tab); it must reach the PC term-sync :17656 and chat APIs
// on any host/port. Token headers still gate the write endpoints.
const subscribers = new Map(); // sessionId -> Set<res> for /api/events SSE
const phoneSteps = [];
const thumbMetaCache = new Map();
const thumbImgCache = new Map();
function publish(sessionId, event) {
  const set = subscribers.get(sessionId);
  if (!set) return;
  for (const res of set) { try { res.write(`event: task\ndata: ${JSON.stringify(event)}\n\n`); } catch {} }
}
function publishAll(event) { for (const sid of subscribers.keys()) publish(sid, event); }
function cliStoreFile(name) { return join(homedir(), '.nova-cli', name); }
function readFileSyncSafePrefs() { try { return readFileSync(cliStoreFile('PROACTIVE-PREFERENCES.md'), 'utf8'); } catch { return ''; } }
function readTermToken() { try { return readFileSync(cliStoreFile('term-token.txt'), 'utf8').trim(); } catch { return ''; } }
const respond = (res, status, body, type = 'application/json; charset=utf-8') => {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src * data: blob:; frame-ancestors 'none'" });
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
};
async function bodyOf(req) {
  const parts = []; let bytes = 0;
  for await (const part of req) { bytes += part.length; if (bytes > 16000) throw Error('Message is too long.'); parts.push(part); }
  return JSON.parse(Buffer.concat(parts).toString('utf8'));
}
function session(id) {
  if (!id || !sessions.has(id)) return null;
  const record = sessions.get(id); record.last = Date.now(); return record;
}
function sendEvent(res, name, data) {
  if (res.destroyed || res.writableEnded) return;
  res.write(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
}
function safeEventValue(value, key = '') {
  if (/(?:api.?key|token|secret|password|authorization|credential)/i.test(key)) return '[redacted]';
  if (typeof value === 'string') return SisterTools._redact(value).slice(0, 4000);
  if (Array.isArray(value)) return value.slice(0, 100).map(item => safeEventValue(item));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).slice(0, 100).map(([k,v]) => [k, safeEventValue(v, k)]));
  return value;
}
const resultQueue = new Map();
const SOURCE_TOOLS = new Set(['read_file','read_window','edit_file','write_file','surgical_edit']);
function sourceForResult(act, out) {
  const tool = String(act?.tool || out?.tool || '');
  if (!SOURCE_TOOLS.has(tool)) return null;
  const path = String(act?.path || out?.path || '');
  if (!path) return null;
  try {
    const st = statSync(path);
    if (!st.isFile() || st.size > 524288) return null;
    const lines = readFileSync(path, 'utf8').split('\n');
    let start = 1;
    const dm = String(out?.diff || '').match(/@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (dm) start = Math.max(1, Number(dm[1]) - 6);
    else { const ln = Number(act?.line ?? act?.start ?? act?.offset ?? 0); if (Number.isFinite(ln) && ln > 0) start = Math.max(1, Math.floor(ln)); }
    return { path, start, lines: lines.slice(start - 1, start - 1 + 36).map(l => l.slice(0, 300)) };
  } catch { return null; }
}
function enrichResult(act, out) {
  const entry = {};
  const src = sourceForResult(act, out);
  if (src) entry.source = src;
  const output = String(out?.output || out?.msg || '').slice(0, 6000);
  if (output) entry.output = output;
  const diff = String(out?.diff || '').slice(0, 6000);
  if (diff) entry.diff = diff;
  const key = String(act?.tool || 'tool');
  if (!resultQueue.has(key)) resultQueue.set(key, []);
  const q = resultQueue.get(key);
  q.push(entry);
  if (q.length > 6) q.shift();
}
const server = http.createServer(async (req, res) => {
  const path = new URL(req.url || '/', 'http://127.0.0.1').pathname;
  // No origin permit (owner): the pane is the terminal UI itself.
  if (req.method === 'GET' && path === '/') {
    const page = readFileSync(join(root, 'index.html'), 'utf8').replace('</body>', '<script src="/models-ui.js"></script><script src="/vendor/elevenlabs-client.js"></script><script type="module" src="/live-voice-ui.js"></script></body>');
    return respond(res, 200, page, 'text/html; charset=utf-8');
  }
  if (req.method === 'GET' && path === '/models-ui.js') return respond(res, 200, readFileSync(join(root, 'models-ui.js')), 'text/javascript; charset=utf-8');
  if (req.method === 'GET' && path === '/live-voice-ui.js') return respond(res, 200, readFileSync(join(root, 'live-voice-ui.js')), 'text/javascript; charset=utf-8');
  if (req.method === 'GET' && path === '/vendor/elevenlabs-client.js') { try { return respond(res, 200, readFileSync(join(root, '..', 'node_modules', '@elevenlabs', 'client', 'dist', 'lib.iife.js')), 'text/javascript; charset=utf-8'); } catch { return respond(res, 404, { error: 'ElevenLabs client not installed (run npm install in Nova-Powers-CLI)' }); } }
  if (req.method === 'GET' && path === '/api/elevenlabs/live-voice/session') {
    const apiKey = process.env.ELEVENLABS_API_KEY || '';
    if (!apiKey) return respond(res, 500, { error: 'ElevenLabs key not configured (start the UI with --env-file from Nova-Powers-CLI/.env)' });
    let agentId = '';
    try { agentId = JSON.parse(readFileSync(join(root, '..', 'elevenlabs-live-voice.json'), 'utf8')).agent_id || ''; } catch {}
    if (!agentId) return respond(res, 500, { error: 'Live voice agent not configured (elevenlabs-live-voice.json missing agent_id)' });
    try {
      const r = await fetch(`https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${encodeURIComponent(agentId)}`, { headers: { 'xi-api-key': apiKey, 'accept': 'application/json' } });
      const b = await r.json().catch(() => null);
      if (!r.ok || !b?.signed_url) return respond(res, 502, { error: 'ElevenLabs signed-url request failed', status: r.status, detail: String(b?.detail?.message || b?.detail || '').slice(0, 200) });
      return respond(res, 200, { signedUrl: b.signed_url });
    } catch (e) { return respond(res, 502, { error: 'ElevenLabs signed-url request failed', detail: String(e?.message || e).slice(0, 200) }); }
  }
  if (req.method === 'POST' && path === '/api/elevenlabs/tts') {
    let text = '';
    try { text = String((await bodyOf(req)).text || '').trim(); } catch { return respond(res, 400, { error: 'Invalid JSON body' }); }
    if (!text) return respond(res, 400, { error: 'text is required' });
    if (text.length > 2000) return respond(res, 400, { error: 'text too long (max 2000 chars)' });
    const apiKey = process.env.ELEVENLABS_API_KEY || '';
    if (!apiKey) return respond(res, 500, { error: 'ElevenLabs key not configured (start the UI with --env-file from Nova-Powers-CLI/.env)' });
    let voiceId = 'ufIE5LzEQaxC6o6nZyLw';
    try { voiceId = JSON.parse(readFileSync(join(root, '..', 'elevenlabs-live-voice.json'), 'utf8')).voice_id || voiceId; } catch {}
    try {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, { method: 'POST', headers: { 'xi-api-key': apiKey, 'accept': 'audio/mpeg', 'content-type': 'application/json' }, body: JSON.stringify({ text, model_id: 'eleven_flash_v2', voice_settings: { stability: 0.5, similarity_boost: 0.8 } }) });
      if (!r.ok) { const b = await r.json().catch(() => null); return respond(res, 502, { error: 'ElevenLabs TTS request failed', status: r.status, detail: String(b?.detail?.message || b?.detail || '').slice(0, 200) }); }
      const audio = Buffer.from(await r.arrayBuffer());
      return respond(res, 200, audio, 'audio/mpeg');
    } catch (e) { return respond(res, 502, { error: 'ElevenLabs TTS request failed', detail: String(e?.message || e).slice(0, 200) }); }
  }
  if (req.method === 'GET' && path === '/preview.png') return respond(res, 200, readFileSync(join(root, 'preview.png')), 'image/png');
  if (req.method === 'GET' && path === '/api/status') {
    let governingLoaded = [];
    let journalRecent = [];
    try { governingLoaded = SisterMind.governingContext?.().loaded || []; } catch {}
    try { journalRecent = (SisterMind.journalRecent?.(5).entries || []); } catch {}
    return respond(res, 200, { ok: true, busy: busyCount > 0, queued: [...tasks.values()].filter(t=>t.status==='queued').length, running: [...tasks.values()].filter(t=>t.status==='running').length, governingLoaded, journalRecent });
  }
  if (req.method === 'GET' && path === '/api/session/latest') {
    const saved = NovaUiSessions.latest();
    if (!saved) return respond(res, 200, { ok:true, session:null });
    sessions.set(saved.id, { messages:saved.messages, last:Date.now() });
    return respond(res, 200, { ok:true, session:saved });
  }
  if (req.method === 'GET' && path === '/api/browser/status') return respond(res, 200, { ...(await SisterBrowser.status()), takenOver:SisterBrowser.isTakenOver() });
  if (req.method === 'GET' && path === '/api/browser/view') {
    const status = await SisterBrowser.status();
    if (!status.open) return respond(res, 409, { error:'Open a browser task first; no live browser page is available.' });
    const shot = await SisterBrowser.screenshot('nova-powers-ui-browser.png', { fullPage:false });
    if (!shot.ok) return respond(res, 502, { error:shot.error || 'Could not capture the browser.' });
    try { return respond(res, 200, readFileSync(shot.path), 'image/png'); }
    catch (error) { return respond(res, 500, { error:`Could not read the browser preview: ${error.message}` }); }
  }
  if (req.method === 'POST' && path === '/api/browser/takeover') {
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error:e.message }); }
    const result = await SisterBrowser.takeOver(input.takeover === true);
    return respond(res, result.ok ? 200 : 409, result);
  }
  if (req.method === 'POST' && path === '/api/browser/input') {
    if (!SisterBrowser.isTakenOver()) return respond(res, 409, { error:'Take over the browser before sending input.' });
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error:e.message }); }
    const result = await SisterBrowser.humanAction(input);
    return respond(res, result.ok ? 200 : 409, result);
  }
  if (req.method === 'POST' && path === '/api/stop') {
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error:e.message }); }
    const task = tasks.get(String(input.taskId || ''));
    if (!task) return respond(res, 404, { error:'That task is no longer active.' });
    if (!['queued','running'].includes(task.status)) return respond(res, 200, { ok:true, status:task.status });
    task.controller.abort(new DOMException('Stopped by the user.', 'AbortError'));
    return respond(res, 200, { ok:true, status:'stopping' });
  }
  if (req.method === 'GET' && path === '/api/models') {
    const configPath = join(process.env.USERPROFILE || '', '.nova-cli', 'config.json');
    let config = {}; try { config = JSON.parse(readFileSync(configPath, 'utf8')); } catch {}
    const base = String(config.ApiBase || 'https://openrouter.ai/api/v1').replace(/\/+$/, '');
    const selected = String(config.ModelOR || 'z-ai/glm-5.3-flash');
    const models = [];
    if (config.ApiKey) {
      try {
        const upstream = await fetch(`${base}/models`, { headers: { Authorization: `Bearer ${config.ApiKey}` }, signal: AbortSignal.timeout(12000) });
        if (!upstream.ok) throw Error(`OpenRouter model list returned ${upstream.status}.`);
        const data = await upstream.json();
        for (const model of Array.isArray(data.data) ? data.data : []) {
          if (typeof model.id === 'string' && model.id) {
            const label = `${model.id} ${model.name || ''}`.toLowerCase();
            const level = 'low'; // all OpenRouter reasoning levels default to low (owner setting)
            const prompt = Number(model?.pricing?.prompt || 0);
            const completion = Number(model?.pricing?.completion || 0);
            const isFree = /:free($|\/|\?|#)/i.test(model.id) || (prompt === 0 && completion === 0);
            const recommended = /(^z-ai\/glm-5\.3-flash$|^openrouter\/free$|stepfun\/step-3\.5-flash:free|deepseek|gemini.*flash|qwen.*coder|llama.*instruct|gpt-4o-mini|claude.*haiku)/i.test(model.id);
            models.push({ id: model.id, name: String(model.name || model.id), context: Number(model.context_length || 0), level, isFree, recommended });
          }
        }
        models.sort((a,b)=> (Number(b.isFree)-Number(a.isFree)) || (Number(b.recommended)-Number(a.recommended)) || (b.context-a.context) || a.id.localeCompare(b.id));
      } catch (e) { return respond(res, 502, { error: `Could not load OpenRouter models: ${e.message}` }); }
    }
    const picks = [
      models.find(m=>m.id==='z-ai/glm-5.3-flash'),
      models.find(m=>m.id==='openrouter/free') || models.find(m=>m.isFree),
      models.find(m=>m.isFree && /stepfun|coder|deepseek|qwen.*coder/i.test(m.id)),
      models.find(m=>m.isFree && /gemma|llama|nemotron|thinking|r1/i.test(m.id)),
      models.find(m=>!m.isFree && /deepseek\/deepseek-chat|gemini.*flash|gpt-4o-mini|claude.*haiku/i.test(m.id)),
    ].filter((m,i,a)=>m && a.findIndex(x=>x && x.id===m.id)===i).slice(0,4).map(m=>({id:m.id,name:m.name,isFree:m.isFree}));
    return respond(res, 200, { provider: 'OpenRouter', selected, models, picks, local: String(config.LocalModel || process.env.NOVA_LOCAL_MODEL || 'qwen3.5:4b'), localBase: String(config.LocalBase || process.env.NOVA_LOCAL_MODEL_URL || 'http://127.0.0.1:11434/v1'), hasKey: !!config.ApiKey });
  }
  if (req.method === 'POST' && path === '/api/session') {
    const id = randomUUID(); sessions.set(id, { messages: null, last: Date.now() });
    for (const [key, item] of sessions) if (sessions.size > 20 || Date.now() - item.last > 86400000) sessions.delete(key);
    return respond(res, 200, { id });
  }
  if (req.method === 'POST' && path === '/api/upload') {
    let raw = ''; let tooBig = false;
    for await (const part of req) { raw += part; if (raw.length > 45_000_000) { tooBig = true; break; } }
    if (tooBig) return respond(res, 413, { error: 'File too large (max ~30MB).' });
    let input; try { input = JSON.parse(raw); } catch(e) { return respond(res, 400, { error: 'Bad upload JSON.' }); }
    const name = String(input.name || 'upload').replace(/[^\w.\- ]/g,'_').slice(0,120) || 'upload';
    const mime = String(input.mime || '').slice(0,80);
    const b64 = String(input.dataBase64 || '');
    if (!b64) return respond(res, 400, { error: 'File data missing.' });
    if (mime.startsWith('video/')) return respond(res, 400, { error: 'Video upload is not supported.' });
    try {
      const dir = cliStoreFile('uploads'); mkdirSync(dir, { recursive: true });
      const pth = join(dir, Date.now() + '-' + name);
      writeFileSync(pth, Buffer.from(b64, 'base64'));
      return respond(res, 200, { ok: true, path: pth, name, size: statSync(pth).size });
    } catch(e) { return respond(res, 500, { error: String(e.message || e) }); }
  }
  if (req.method === 'GET' && path === '/api/thumb-meta') {
    let u; try { u = new URL(String(new URL(req.url, 'http://127.0.0.1').searchParams.get('u') || '')); } catch { return respond(res, 400, { ok:false, error:'Bad url.' }); }
    if (!['http:','https:'].includes(u.protocol)) return respond(res, 400, { ok:false, error:'Only http(s) links.' });
    const key = u.toString();
    if (thumbMetaCache.has(key)) return respond(res, 200, thumbMetaCache.get(key));
    const meta = { ok:true, title:'', desc:'', domain:u.hostname, image:null, favicon:null, url:key };
    try {
      const r = await fetch(u, { headers:{ 'user-agent':'Mozilla/5.0 (compatible; NovaPowersThumb/1.0)', accept:'text/html,*/*' }, signal:AbortSignal.timeout(8000), redirect:'follow' });
      if (r.ok) {
        const html = (await r.text()).slice(0, 600000);
        const tagAttrs = tag => { const o = {}; for (const a of (tag.match(/[\w:-]+\s*=\s*["'][^"']*["']/g) || [])) { const eq = a.indexOf('='); o[a.slice(0,eq).trim().toLowerCase()] = a.slice(eq+1).trim().replace(/^["']|["']$/g,''); } return o; };
        let title = '', desc = '', image = '', favicon = '';
        for (const m of html.matchAll(/<meta\s[^>]*>/gi)) {
          const a = tagAttrs(m[0]);
          const k = String(a.property || a.name || '').toLowerCase();
          if (k === 'og:title' || k === 'twitter:title') title = title || a.content || '';
          else if (k === 'og:description' || k === 'twitter:description' || k === 'description') desc = desc || a.content || '';
          else if (k === 'og:image' || k === 'twitter:image') image = image || a.content || '';
        }
        if (!title) { const t = html.match(/<title[^>]*>([^<]*)<\/title>/i); if (t) title = t[1].trim(); }
        const lm = html.match(/<link\s[^>]*rel=["'][^"']*icon[^"']*["'][^>]*>/i);
        if (lm) favicon = tagAttrs(lm[0]).href || '';
        const abs = v => { try { return v ? new URL(v, r.url || u).toString() : null; } catch { return null; } };
        meta.title = title.slice(0, 300); meta.desc = desc.slice(0, 500);
        const imageAbs = abs(image), favAbs = abs(favicon);
        if (imageAbs) meta.image = '/api/thumb-img?u=' + encodeURIComponent(imageAbs);
        if (favAbs) meta.favicon = '/api/thumb-img?u=' + encodeURIComponent(favAbs);
      }
    } catch {}
    if (thumbMetaCache.size > 200) thumbMetaCache.clear();
    thumbMetaCache.set(key, meta);
    return respond(res, 200, meta);
  }
  if (req.method === 'GET' && path === '/api/thumb-img') {
    let u; try { u = new URL(String(new URL(req.url, 'http://127.0.0.1').searchParams.get('u') || '')); } catch { return respond(res, 400, 'Bad url', 'text/plain'); }
    if (!['http:','https:'].includes(u.protocol)) return respond(res, 400, 'Only http(s).', 'text/plain');
    const key = u.toString();
    if (thumbImgCache.has(key)) { const c = thumbImgCache.get(key); res.writeHead(200, { 'content-type': c.type, 'cache-control':'public, max-age=3600' }); return res.end(c.buf); }
    try {
      const r = await fetch(u, { headers:{ 'user-agent':'Mozilla/5.0 (compatible; NovaPowersThumb/1.0)' }, signal:AbortSignal.timeout(8000), redirect:'follow' });
      const ctype = String(r.headers.get('content-type') || '').split(';')[0].trim();
      if (!r.ok || !ctype.startsWith('image/')) return respond(res, 502, 'No image.', 'text/plain');
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.byteLength > 1500000) return respond(res, 413, 'Image too large.', 'text/plain');
      if (thumbImgCache.size > 40) thumbImgCache.clear();
      thumbImgCache.set(key, { type: ctype, buf });
      res.writeHead(200, { 'content-type': ctype, 'cache-control':'public, max-age=3600' });
      return res.end(buf);
    } catch { return respond(res, 502, 'Image fetch failed.', 'text/plain'); }
  }
  if (req.method === 'POST' && path === '/api/chat') {
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error: e.message }); }
    const record = session(input.sessionId);
    if (!record) return respond(res, 400, { error: 'Start a new chat session.' });
    const text = String(input.text || '').trim(), model = String(input.model || '').trim(), level = ['low','medium','high'].includes(input.level) ? input.level : 'low';
    const attachRefs = Array.isArray(input.attachments) ? input.attachments.filter(a => a && a.path).map(a => String(a.path)) : [];
    const fullText = attachRefs.length ? text + '\n\n[Attached files saved on this PC: ' + attachRefs.join(', ') + ' — read them with read_file if you need their contents.]' : text;
    if (!text || text.length > 8000) return respond(res, 400, { error: 'Enter a message of up to 8,000 characters.' });
    /* JSON chat (the terminal UI pane): {answer} + live /api/events steps.
       Explicit Accept: text/event-stream keeps the streaming path below. */
    if (!String(req.headers.accept || '').includes('text/event-stream')) {
      const sid = input.sessionId;
      publish(sid, { type: 'progress', message: 'Nova is working…' });
      try {
        const answer = await runSisterRequest(fullText, {
          messages: record.messages || undefined,
          model: model === 'local' ? '' : model,
          localOnly: model === 'local',
          level,
          onConversation: conversation => { record.messages = conversation; },
          onAction: async action => { publish(sid, { type: 'tool', tool: String(action.tool || 'tool'), status: 'started', message: 'Running ' + String(action.tool || 'tool') }); },
          onStep: async step => { publish(sid, { type: 'progress', message: String(step?.message || step?.text || 'Working…') }); },
        });
        record.messages = record.messages || null;
        try { NovaUiSessions.save(sid, record.messages, SisterTools._redact, { status: 'done' }); } catch {}
        publish(sid, { type: 'progress', message: 'Reply ready.' });
        return respond(res, 200, { answer: SisterTools._redact(answer) });
      } catch (e) {
        publish(sid, { type: 'error', message: String(e?.message || e) });
        return respond(res, 500, { error: String(e?.message || e) });
      }
    }
    const task = { id:randomUUID(), sessionId:input.sessionId, controller:new AbortController(), status:'queued', createdAt:Date.now(), steps:0, timeline:[] };
    tasks.set(task.id, task);
    const cleanupTimer = setTimeout(() => tasks.delete(task.id), 15 * 60_000); cleanupTimer.unref?.();
    res.writeHead(200, { 'content-type':'text/event-stream; charset=utf-8', 'cache-control':'no-store', connection:'keep-alive', 'x-accel-buffering':'no' });
    res.flushHeaders?.();
    sendEvent(res, 'task', { id:task.id, status:task.status });
    res.on('close', () => { if (!res.writableEnded && ['queued','running'].includes(task.status)) task.controller.abort(new DOMException('Client disconnected.', 'AbortError')); });
    let visibleBuffer = '', hidingCode = false;
    const streamVisible = token => {
      visibleBuffer += String(token || '');
      while (visibleBuffer) {
        if (hidingCode) {
          const end = visibleBuffer.indexOf('```');
          if (end < 0) { visibleBuffer = visibleBuffer.slice(-2); return; }
          visibleBuffer = visibleBuffer.slice(end + 3); hidingCode = false; continue;
        }
        const start = visibleBuffer.indexOf('```');
        if (start >= 0) {
          if (start) sendEvent(res, 'delta', { text:SisterTools._redact(visibleBuffer.slice(0, start)) });
          visibleBuffer = visibleBuffer.slice(start + 3); hidingCode = true; continue;
        }
        if (visibleBuffer.length > 2) { sendEvent(res, 'delta', { text:SisterTools._redact(visibleBuffer.slice(0, -2)) }); visibleBuffer = visibleBuffer.slice(-2); }
        return;
      }
    };
    const work = async () => {
      if (task.controller.signal.aborted) { task.status='cancelled'; sendEvent(res,'cancelled',{id:task.id}); return; }
      busyCount++;
      task.status='running'; sendEvent(res,'status',{id:task.id,status:'running'});
      try {
        const answer = await runSisterRequest(fullText, {
          messages: record.messages || undefined,
          model: model === 'local' ? '' : model,
          localOnly: model === 'local',
          level,
          signal: task.controller.signal,
          onConversation: conversation => { record.messages = conversation; },
          onAction: async action => { const event={ at:new Date().toISOString(), type:'action', tool:String(action.tool||'tool') }; task.timeline.push(event); if(task.timeline.length>120)task.timeline.shift(); sendEvent(res,'action',event); },
          onToolResult: async (act, out) => { try { enrichResult(act, out); } catch {} },
          onToken: token => {
            if (token && typeof token === 'object' && token.type === 'reset') { visibleBuffer=''; hidingCode=false; sendEvent(res,'reset',{}); }
            else streamVisible(token);
          },
          onStep: async step => {
            task.steps++;
            let safeStep = step;
            if (step?.type === 'action') {
              const pick = {};
              for (const k of ['tool','action','path','cmd','command','url','query','pattern','name','app','repo','task','model','text','selector']) if (step.input?.[k] !== undefined) pick[k] = step.input[k];
              safeStep = { ...step, input: pick };
            } else if (step?.type === 'result') {
              const queued = (resultQueue.get(step.tool) || []).shift();
              if (queued) { if (queued.source) safeStep = { ...safeStep, source: queued.source }; if (queued.output) safeStep = { ...safeStep, output: queued.output }; if (queued.diff && !safeStep.diff) safeStep = { ...safeStep, diff: queued.diff }; }
            }
            const event=safeEventValue({ ...safeStep, at:new Date().toISOString() });
            task.timeline.push(event); if(task.timeline.length>120)task.timeline.shift();
            sendEvent(res,'step',event);
          },
        });
        if (!hidingCode && visibleBuffer) sendEvent(res,'delta',{text:SisterTools._redact(visibleBuffer)});
        task.status='done'; sendEvent(res,'final',{id:task.id,answer:SisterTools._redact(answer)});
      } catch(e) {
        if (task.controller.signal.aborted || e?.name==='AbortError') { task.status='cancelled'; sendEvent(res,'cancelled',{id:task.id,steps:task.steps}); }
        else { task.status='failed'; sendEvent(res,'error',{id:task.id,error:e?.message||String(e)}); }
      } finally {
        NovaUiSessions.save(task.sessionId, record.messages, SisterTools._redact, { id:task.id, at:new Date(task.createdAt).toISOString(), status:task.status, events:task.timeline });
        record.messages = record.messages || null;
        busyCount--;
        if (!res.destroyed && !res.writableEnded) { sendEvent(res,'done',{id:task.id,status:task.status}); res.end(); }
      }
    };
    const queued = queueTail.then(work, work);
    queueTail = queued.catch(() => {});
    return queued;
  }
  if (req.method === 'POST' && path === '/api/session/resume') {
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error: e.message }); }
    const record = session(String(input.sessionId || ''));
    if (!record) return respond(res, 404, { error: 'Session not found.' });
    return respond(res, 200, { ok: true, id: String(input.sessionId) });
  }
  if (req.method === 'GET' && path === '/api/events') {
    const sid = new URL(req.url || '/', 'http://127.0.0.1').searchParams.get('sessionId') || 'default';
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive', 'x-accel-buffering': 'no', 'access-control-allow-origin': '*' });
    res.write(': connected\n\n');
    if (!subscribers.has(sid)) subscribers.set(sid, new Set());
    subscribers.get(sid).add(res);
    const keep = setInterval(() => { try { res.write(': ping\n\n'); } catch {} }, 25000); keep.unref?.();
    res.on('close', () => { clearInterval(keep); subscribers.get(sid)?.delete(res); if (subscribers.get(sid)?.size === 0) subscribers.delete(sid); });
    return;
  }
  if (req.method === 'GET' && path === '/api/settings') {
    let cfg = {}; try { cfg = JSON.parse(readFileSync(cliStoreFile('config.json'), 'utf8')); } catch {}
    let windowStr = '';
    try {
      const prefs = readFileSync(cliStoreFile('PROACTIVE-PREFERENCES.md'), 'utf8');
      const m = prefs.match(/(\d{2}:\d{2})\s*(?:to|-)\s*(\d{2}:\d{2})/);
      if (m) windowStr = m[1] + '-' + m[2];
    } catch {}
    let mcp = { name: '', url: '', protocol: '', enabled: false };
    try {
      const c = JSON.parse(readFileSync(cliStoreFile('nova-powers-mcp-connection.json'), 'utf8'));
      let en = false;
      try { en = /enabled|true|1/i.test(readFileSync(cliStoreFile('nova-powers-mcp-enabled'), 'utf8')); } catch {}
      mcp = { name: c.name || '', url: c.url || '', protocol: c.protocol || '', enabled: en, tokenSet: !!c.token };
    } catch {}
    let uiSettings = {}; try { uiSettings = JSON.parse(readFileSync(cliStoreFile('ui-settings.json'), 'utf8')); } catch {}
    let link = { connected: false, road: '', sinceISO: '' };
    try { link = { ...link, ...JSON.parse(readFileSync(cliStoreFile('stream/stream-status.json'), 'utf8')) }; } catch {}
    return respond(res, 200, { model: cfg.ModelOR || '', provider: cfg.Provider || (cfg.ModelOR ? String(cfg.ModelOR).split('/')[0] : ''), progressWindow: windowStr, checkInsOff: /check-ins off/i.test(readFileSyncSafePrefs()), mcp, voice: uiSettings.voice || null, keys: 'Harlem', level: uiSettings.level || 'low', hasKey: !!cfg.ApiKey, chains: uiSettings.chains || {}, permissions: uiSettings.permissions || {}, link, device: { hostname: hostname() || '', platform: process.platform || '' } });
  }
  /* Settings write-back (wired settings subtabs): persists model to
     config.json ModelOR (other keys untouched, ApiKey never returned)
     and voice/level to ui-settings.json. Read-modify-write server-side. */
  if (req.method === 'POST' && path === '/api/settings') {
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error: e.message }); }
    const { writeFileSync } = await import('node:fs');
    let cfg = {}; try { cfg = JSON.parse(readFileSync(cliStoreFile('config.json'), 'utf8')); } catch {}
    let uiSettings = {}; try { uiSettings = JSON.parse(readFileSync(cliStoreFile('ui-settings.json'), 'utf8')); } catch {}
    if (input.model !== undefined) {
      const model = String(input.model || '').trim();
      if (!model || model.length > 120 || /[\s\x00-\x1f]/.test(model)) return respond(res, 400, { error: 'Invalid model id.' });
      cfg.ModelOR = model;
      writeFileSync(cliStoreFile('config.json'), JSON.stringify(cfg, null, 4) + '\n');
    }
    if (input.level !== undefined) {
      if (!['low', 'medium', 'high'].includes(input.level)) return respond(res, 400, { error: 'Invalid level.' });
      uiSettings.level = input.level;
    }
    if (input.voice !== undefined) {
      const voice = String(input.voice || '').trim().slice(0, 80);
      uiSettings.voice = voice || null;
    }
    if (input.checkIns !== undefined) {
      if (!['on', 'off'].includes(input.checkIns)) return respond(res, 400, { error: 'Invalid check-ins value.' });
      const whenText = input.checkIns === 'off'
        ? 'Check-ins OFF (owner instruction via phone, 2026-12-11): send no proactive check-in messages at any time of day. Only direct replies to his messages, and a failure notice for a job he is actively waiting on, may reach him unsolicited.'
        : "06:30 to 21:30 local time. Outside the window items wait for a quiet moment inside it, except a failure on a job he is actively waiting on.";
      let prefs = readFileSyncSafePrefs();
      if (/^## When\s*\n[\s\S]*?(?=^## |\Z)/m.test(prefs)) prefs = prefs.replace(/^## When\s*\n[\s\S]*?(?=^## |\Z)/m, `## When\n\n${whenText}\n\n`);
      else prefs += `\n## When\n\n${whenText}\n`;
      writeFileSync(cliStoreFile('PROACTIVE-PREFERENCES.md'), prefs);
    }
    if (input.chains !== undefined) {
      const cleanChains = {};
      for (const sec of ['main', 'video', 'image', 'audio']) {
        const arr = Array.isArray(input.chains?.[sec]) ? input.chains[sec] : [];
        cleanChains[sec] = arr.map(x => String(x || '').trim()).filter(x => x && x.length <= 120 && !/[\s\x00-\x1f]/.test(x)).slice(0, 8);
      }
      uiSettings.chains = cleanChains;
    }
    if (input.permissions !== undefined && input.permissions && typeof input.permissions === 'object') {
      const cleanPerms = {};
      for (const [k, v] of Object.entries(input.permissions).slice(0, 40)) {
        if (['FREE', 'ASK', 'NEVER'].includes(v)) cleanPerms[String(k).slice(0, 60)] = v;
      }
      uiSettings.permissions = cleanPerms;
    }
    if (input.mcpAdd !== undefined) {
      const { name, url, token } = input.mcpAdd || {};
      let u; try { u = new URL(String(url || '')); } catch { return respond(res, 400, { error: 'Invalid MCP server address.' }); }
      if (!['http:', 'https:'].includes(u.protocol) || !u.pathname.endsWith('/mcp')) return respond(res, 400, { error: 'MCP address must be an http(s) URL ending in /mcp.' });
      writeFileSync(cliStoreFile('nova-powers-mcp-connection.json'), JSON.stringify({ name: String(name || 'MCP server').slice(0, 80), url: u.toString(), protocol: 'mcp', token: String(token || '') }, null, 2) + '\n', { mode: 0o600 });
    }
    if (input.mcpRemove === true) {
      try { const { unlinkSync } = await import('node:fs'); unlinkSync(cliStoreFile('nova-powers-mcp-connection.json')); } catch {}
    }
    if (input.resetUi === true) { uiSettings = {}; }
    writeFileSync(cliStoreFile('ui-settings.json'), JSON.stringify(uiSettings, null, 2) + '\n');
    return respond(res, 200, { ok: true, model: cfg.ModelOR || '', level: uiSettings.level || 'low', voice: uiSettings.voice || null });
  }
  if (req.method === 'GET' && path === '/api/term-token') {
    if (process.env.NOVA_NO_TERM_TOKEN === '1') return respond(res, 403, { error: 'Term token disabled (public mode).' });
    const token = readTermToken();
    if (!token) return respond(res, 404, { error: 'No term token on this PC yet.' });
    return respond(res, 200, { token });
  }
  if (path === '/api/phone-steps' && req.method === 'POST') {
    const tok = readTermToken();
    if (!tok || req.headers['x-nova-term-token'] !== tok) return respond(res, 403, { error: 'Bad term token.' });
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error: e.message }); }
    const text = String(input.text || '').trim().slice(0, 500);
    if (!text) return respond(res, 400, { error: 'Empty step text.' });
    const ev = { type: 'phone-step', source: 'phone', kind: String(input.kind || 'step').slice(0, 40), text, at: Date.now() };
    phoneSteps.push(ev); if (phoneSteps.length > 200) phoneSteps.shift();
    // Muted 2026-12-13 (owner): work chatter no longer broadcasts into every session. History stays pull-only via GET /api/phone-steps.
    return respond(res, 200, { ok: true });
  }
  if (req.method === 'GET' && path === '/api/phone-steps') {
    return respond(res, 200, { steps: phoneSteps.slice(-50) });
  }
  respond(res, 404, { error: 'Not found.' });
});

export async function startNovaPowersUi() {
  try {
    const healMod = await import('../nova-self-heal.mjs');
    const r = await healMod.NovaSelfHeal.startup();
    if (!r.ok && !r.unavailable) for (const f of r.findings || []) await healMod.NovaSelfHeal.rollback(f.file).catch(() => {});
  } catch {}
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Invalid NOVA_POWERS_UI_PORT.');
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, '0.0.0.0', resolve); });
  return { server, url: `http://127.0.0.1:${port}/` };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startNovaPowersUi().then(({ url }) => console.log(`Nova-Powers interface: ${url}`)).catch(e => { console.error(e.message); process.exitCode = 1; });
}
