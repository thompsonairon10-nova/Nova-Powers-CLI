import http from 'node:http';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { runSisterRequest } from './nova-powers.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.NOVA_POWERS_UI_PORT || 17660);
const sessions = new Map();
let busyCount = 0;
let queueTail = Promise.resolve();
const respond = (res, status, body, type = 'application/json; charset=utf-8') => {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'" });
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
const server = http.createServer(async (req, res) => {
  const path = new URL(req.url || '/', 'http://127.0.0.1').pathname;
  const origin = req.headers.origin;
  if (origin && origin !== `http://127.0.0.1:${port}` && origin !== `http://localhost:${port}`) return respond(res, 403, { error: 'This page must run from the Nova-Powers local address.' });
  if (req.method === 'GET' && path === '/') {
    const page = readFileSync(join(root, 'nova-powers-ui', 'index.html'), 'utf8').replace('</body>', '<script src="/models-ui.js"></script></body>');
    return respond(res, 200, page, 'text/html; charset=utf-8');
  }
  if (req.method === 'GET' && path === '/models-ui.js') return respond(res, 200, readFileSync(join(root, 'nova-powers-ui', 'models-ui.js')), 'text/javascript; charset=utf-8');
  if (req.method === 'GET' && path === '/preview.png') return respond(res, 200, readFileSync(join(root, 'nova-powers-ui', 'preview.png')), 'image/png');
  if (req.method === 'GET' && path === '/api/status') return respond(res, 200, { ok: true, busy: busyCount > 0 });
  if (req.method === 'GET' && path === '/api/models') {
    const configPath = join(process.env.USERPROFILE || '', '.nova-cli', 'config.json');
    let config = {}; try { config = JSON.parse(readFileSync(configPath, 'utf8')); } catch {}
    const base = String(config.ApiBase || 'https://openrouter.ai/api/v1').replace(/\/+$/, '');
    const selected = String(config.ModelOR || 'openrouter/free');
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
            const recommended = /(^openrouter\/free$|stepfun\/step-3\.5-flash:free|deepseek|gemini.*flash|qwen.*coder|llama.*instruct|gpt-4o-mini|claude.*haiku)/i.test(model.id);
            models.push({ id: model.id, name: String(model.name || model.id), context: Number(model.context_length || 0), level, isFree, recommended });
          }
        }
        models.sort((a,b)=> (Number(b.isFree)-Number(a.isFree)) || (Number(b.recommended)-Number(a.recommended)) || (b.context-a.context) || a.id.localeCompare(b.id));
      } catch (e) { return respond(res, 502, { error: `Could not load OpenRouter models: ${e.message}` }); }
    }
    const picks = [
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
  if (req.method === 'POST' && path === '/api/chat') {
    let input; try { input = await bodyOf(req); } catch(e) { return respond(res, 400, { error: e.message }); }
    const record = session(input.sessionId);
    if (!record) return respond(res, 400, { error: 'Start a new chat session.' });
    const text = String(input.text || '').trim(), model = String(input.model || '').trim(), level = ['low','medium','high'].includes(input.level) ? input.level : 'low';
    if (!text || text.length > 8000) return respond(res, 400, { error: 'Enter a message of up to 8,000 characters.' });
    const work = async () => {
      busyCount++;
      try {
        const actions = [];
        const steps = [];
        const answer = await runSisterRequest(text, {
          messages: record.messages || undefined,
          model: model === 'local' ? '' : model,
          localOnly: model === 'local',
          level,
          onConversation: conversation => { record.messages = conversation; },
          onAction: async action => actions.push(String(action.tool || 'tool')),
          onStep: async step => { steps.push(step); },
        });
        return respond(res, 200, { answer, actions, steps });
      } catch(e) { return respond(res, 500, { error: e?.message || String(e), steps: [] }); }
      finally { busyCount--; }
    };
    const queued = queueTail.then(work, work);
    queueTail = queued.catch(() => {});
    return queued;
  }
  respond(res, 404, { error: 'Not found.' });
});

export async function startNovaPowersUi() {
  try {
    const healMod = await import('./nova-self-heal.mjs');
    const r = await healMod.NovaSelfHeal.startup();
    if (!r.ok) for (const f of r.findings || []) await healMod.NovaSelfHeal.rollback(f.file).catch(() => {});
  } catch {}
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Invalid NOVA_POWERS_UI_PORT.');
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', resolve); });
  return { server, url: `http://127.0.0.1:${port}/` };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startNovaPowersUi().then(({ url }) => console.log(`Nova-Powers interface: ${url}`)).catch(e => { console.error(e.message); process.exitCode = 1; });
}
