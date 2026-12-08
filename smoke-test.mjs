// Nova Powers smoke test: syntax of every .mjs, default model chain,
// find_app, and (soft) MCP health. Run: node smoke-test.mjs
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
let fail = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`);
  if (!ok) fail++;
};

for (const f of readdirSync(root).filter(x => x.endsWith('.mjs')).sort()) {
  const r = spawnSync(process.execPath, ['--check', join(root, f)], { encoding: 'utf8' });
  check('syntax ' + f, r.status === 0, r.status === 0 ? '' : String(r.stderr || '').slice(0, 160).replace(/\s+/g, ' '));
}

try {
  const m = await import('./nova-powers.mjs');
  const s = m.providerStatus();
  check('provider chain', s.provider === 'openrouter' && /tinsel/i.test(s.model) && (s.fallbacks || []).length >= 2,
    `model=${s.model} fallbacks=${(s.fallbacks || []).join(',')}`);
  const { SisterTools } = await import('./nova-tools.mjs');
  const f = await SisterTools.find_app('hermes');
  check('find_app hermes', !!f.ok && f.found.length > 0, f.found[0]?.path || 'none');
} catch (e) {
  check('imports/provider/find_app', false, e.message);
}

try {
  const h = await (await fetch('http://127.0.0.1:17658/health', { signal: AbortSignal.timeout(5000) })).json();
  check('mcp health', h.ok === true, JSON.stringify(h));
} catch (e) {
  console.log('WARN mcp health unreachable (server down?) — ' + e.message);
}

console.log(fail ? `\nSMOKE FAILED (${fail})` : '\nSMOKE OK');
process.exit(fail ? 1 : 0);
