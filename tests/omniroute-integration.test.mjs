import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const STORE = mkdtempSync(join(tmpdir(), 'nova-omniroute-int-'));
process.env.NOVA_LINK_HOME = STORE;
process.env.NOVA_STORE = STORE;

const cli = await import('../nova-powers.mjs');

test('provider omniroute switches session without slash commands', async () => {
  const logs = [];
  const orig = console.log;
  console.log = (...args) => { logs.push(args.map(a => String(a)).join(' ')); };
  try {
    await cli.handleInput('provider omniroute openrouter/free');
    await cli.handleInput('provider status');
  } finally {
    console.log = orig;
  }
  const joined = logs.join('\n');
  assert.match(joined, /omniroute/i);
  assert.match(joined, /openrouter\/free/);
  assert.ok(!joined.includes('Unknown command'));
});

test('help documents omniroute flag not slash provider', () => {
  const src = readFileSync(new URL('../nova-powers.mjs', import.meta.url), 'utf8');
  assert.match(src, /--omniroute/);
  assert.match(src, /provider omniroute/);
  assert.ok(!/['"]\/omniroute['"]/.test(src));
});

test.after(() => {
  rmSync(STORE, { recursive: true, force: true });
});