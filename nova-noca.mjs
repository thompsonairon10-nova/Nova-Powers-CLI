// NVIDIA NOCA Phase 3: opt-in, independent controller qualification.
// Upstream contract: NVIDIA/NOCA@3e901c089916543881f0ca2b10014e2e4ef0be1e.
// Qualification only. Never redirect a VM request to a host tool.
import { request } from 'node:https';
import { readFileSync, statSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';

const kinds = Object.freeze(['terminal', 'browser', 'computer']);
const health = Object.freeze({ terminal: '/health', browser: '/health', computer: '/health/ready' });
const active = new Set();
const uncertain = new Set();
const MAX_BYTES = 4 * 1024 * 1024;
const fail = (controller, state, error) => ({ ok: false, backend: 'noca', controller, state, error });
const digest = value => createHash('sha256').update(value).digest('hex');

function config(kind) {
  const prefix = 'NOVA_NOCA_' + kind.toUpperCase() + '_';
  if (process.env.NOVA_NOCA_QUALIFICATION !== '1') throw Error('NOCA qualification is disabled.');
  const port = Number(process.env[prefix + 'PORT']);
  const caFile = process.env[prefix + 'CA_FILE'];
  const tokenFile = process.env[prefix + 'TOKEN_FILE'];
  if (!Number.isInteger(port) || port < 1024 || port > 65535 || !caFile || !tokenFile)
    throw Error('Controller tunnel, trust certificate, and token file must be configured.');
  const tokenStat = statSync(tokenFile);
  if (!tokenStat.isFile() || tokenStat.size > 8192 || (tokenStat.mode & 0o077))
    throw Error('Controller token file must be private (0600).');
  const token = readFileSync(tokenFile, 'utf8').trim();
  if (!token || /[\r\n]/.test(token)) throw Error('Invalid controller credential file.');
  return { port, ca: readFileSync(caFile), token };
}

// A fixed loopback destination, validated TLS, no redirects, no raw errors.
// Controller responses are untrusted and are never passed into the model.
function call(cfg, path, method, body, signal, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const payload = body === undefined ? undefined : JSON.stringify(body);
    const req = request({
      hostname: '127.0.0.1', servername: 'localhost', port: cfg.port, path, method,
      ca: cfg.ca, rejectUnauthorized: true, agent: false, signal,
      headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/json',
        ...(payload === undefined ? {} : { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }) },
    }, res => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.destroy(); reject(new Error('Controller HTTP ' + res.statusCode)); return;
      }
      let size = 0; const chunks = [];
      res.on('data', chunk => {
        size += chunk.length;
        if (size > MAX_BYTES) { res.destroy(new Error('Controller response too large')); return; }
        chunks.push(chunk);
      });
      res.on('error', reject);
      res.on('end', () => {
        try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
        catch { reject(new Error('Invalid controller JSON')); }
      });
    });
    const timer = setTimeout(() => req.destroy(new Error('Controller deadline exceeded')), timeout);
    req.on('close', () => clearTimeout(timer));
    req.on('error', reject);
    req.end(payload);
  });
}

async function qualify(kind, cfg, signal) {
  const get = path => call(cfg, path, 'GET', undefined, signal);
  const post = (path, body, timeout) => call(cfg, path, 'POST', body, signal, timeout);
  if (kind === 'terminal') {
    // No user-supplied commands during qualification.
    const boot = process.env.NOVA_NOCA_EXPECTED_BOOT_ID;
    if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(boot || ''))
      throw Error('Expected guest boot identity missing.');
    const nonce = randomUUID();
    const result = await post('/command/execute', { command: "printf '%s\\n' '" + nonce + "'; cat /proc/sys/kernel/random/boot_id", timeout: 10 }, 20000);
    const lines = String(result.output || '').trim().split(/\r?\n/);
    if (result.success !== true || result.return_code !== 0 || result.output_truncated || lines.length !== 2 || lines[0] !== nonce || lines[1] !== boot)
      throw Error('Terminal guest identity or command evidence mismatch.');
    return { exitCode: 0, challengeMatched: true, bootIdentityMatched: true };
  }
  if (kind === 'computer') {
    const windows = await get('/accessibility/windows');
    if (windows.ok !== true || !Array.isArray(windows.data?.roots)) throw Error('Invalid computer root evidence.');
    const root = windows.data.roots.find(r => r.focused === true && r.capabilities?.includes('visual_observe'));
    if (!root || typeof root.root_id !== 'string') throw Error('No focused visual root in guest.');
    const shot = await get('/screenshot/?root_id=' + encodeURIComponent(root.root_id));
    const state = shot.data?.state;
    if (shot.ok !== true || typeof state?.header?.state_id !== 'string') throw Error('No retained computer observation.');
    // Only return metadata; never expose desktop screenshot or window titles in logs.
    return { rootCount: windows.data.roots.length, observationIdHash: digest(state.header.state_id) };
  }
  let session;
  try {
    const init = await post('/session/initiate', {});
    if (typeof init.session_id !== 'string' || !/^\d{1,30}$/.test(init.session_id)) {
      uncertain.add(kind); throw Error('Browser session identity unavailable.');
    }
    session = init.session_id;
    const identity = { session_id: session };
    const nav = await post('/navigation/go_to_url', { ...identity, url: 'https://example.com/' }, 45000);
    if (typeof nav.result !== 'string' || !nav.result) throw Error('Invalid browser navigation evidence.');
    const page = await post('/state/get_page_content', identity, 45000);
    if (typeof page.result !== 'string' || !page.result.includes('Example Domain')) throw Error('Expected page evidence missing.');
    return { pageVerified: true, contentHash: digest(page.result) };
  } catch (err) {
    if (!session) uncertain.add(kind);
    throw err;
  } finally {
    if (session) {
      try {
        const result = await call(cfg, '/session/cleanup', 'POST', {session_id: session}, undefined, 15000);
        if (typeof result.result !== 'string' || !result.result.includes(session)) throw Error('Cleanup evidence missing.');
      } catch {
        uncertain.add(kind);
        throw Error('Browser cleanup unverified; operator reconciliation required.');
      }
    }
  }
}

export async function runNocaQualification(act = {}, { signal } = {}) {
  const kind = String(act.controller || '').toLowerCase();
  const operation = String(act.operation || 'status').toLowerCase();
  if (!kinds.includes(kind) || !['status','probe'].includes(operation)) return fail(kind, 'BLOCKED', 'Choose terminal, browser, or computer and status or probe.');
  if (signal?.aborted) return fail(kind, 'CANCELLED', 'Cancelled before dispatch.');
  if (uncertain.has(kind)) return fail(kind, 'BLOCKED', 'Previous controller operation needs reconciliation; no retry or fallback.');
  if (active.has(kind)) return fail(kind, 'BLOCKED', 'Controller is busy; no duplicate dispatch.');
  let cfg;
  try { cfg = config(kind); } catch { return fail(kind, 'BLOCKED', 'Qualification disabled or local controller configuration invalid.'); }
  active.add(kind);
  try {
    const ready = await call(cfg, health[kind], 'GET', undefined, signal);
    if (!ready || typeof ready !== 'object' || Array.isArray(ready) || ready.ok === false || ready.status === 'unhealthy')
      return fail(kind, 'BLOCKED', 'Controller did not report readiness.');
    if (operation === 'status') return { ok: true, backend: 'noca', controller: kind, state: 'REACHABLE', qualified: false };
    const evidence = await qualify(kind, cfg, signal);
    return { ok: true, backend: 'noca', controller: kind, state: 'PROBE_PASSED', qualified: false, evidence };
  } catch {
    if (kind === 'terminal' && operation === 'probe') uncertain.add(kind);
    return fail(kind, signal?.aborted ? 'CANCELLED' : 'VERIFY', 'Controller request or evidence failed; inspect locally before retry. No host fallback.');
  } finally {
    active.delete(kind);
  }
}
