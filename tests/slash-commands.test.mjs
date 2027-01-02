import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { looksLikePath, classifyTerminalClip } from '../nova-terminal-clip.mjs';
import { parseSlashMenu, isFilesystemSlash } from '../nova-slash-menu.mjs';
import { slashClickLines } from '../nova-slash-click.mjs';

const STORE = mkdtempSync(join(tmpdir(), 'nova-slash-menu-'));
process.env.NOVA_LINK_HOME = STORE;
process.env.NOVA_STORE = STORE;

const cli = await import('../nova-powers.mjs');
const SRC = readFileSync(new URL('../nova-powers.mjs', import.meta.url), 'utf8');

test('new slash menu does not reuse the old slash router', () => {
  assert.ok(!SRC.includes('Unknown command:'));
  assert.ok(!SRC.includes('openSlashPicker'));
  assert.ok(!SRC.includes('terminalCommandCatalog'));
  assert.ok(SRC.includes('parseSlashMenu'));
});

test('Mac paths are not slash-menu commands', () => {
  assert.equal(isFilesystemSlash('/Users/aironthompson/file.txt'), true);
  assert.equal(parseSlashMenu('/Users/aironthompson/file.txt'), null);
  assert.equal(parseSlashMenu('/users/aironthompson'), null);
  assert.equal(looksLikePath('/users/aironthompson'), true);
  assert.equal(classifyTerminalClip('/models'), null);
});

test('clickable slash rows have no numbers', () => {
  const lines = slashClickLines({
    title: 'Click a model',
    items: [
      { id: 'nvidia::moonshotai/kimi-k3.1-pro', label: 'nvidia  moonshotai/kimi-k3.1-pro' },
      { id: 'openrouter::openrouter/free', label: 'openrouter  openrouter/free' },
    ],
    selected: 0,
  });
  assert.equal(lines.some(line => /^\s*\d+\./.test(line)), false);
  assert.match(lines[1], /nvidia  moonshotai\/kimi-k3.1-pro/);
  assert.match(lines.at(-1), /Up\/Down choose/);
  assert.match(lines.at(-1), /Enter confirm/);
});

test('slash menu parses providers, models, mode, and skill', () => {
  assert.deepEqual(parseSlashMenu('/'), { kind: 'commands' });
  assert.deepEqual(parseSlashMenu('/commands'), { kind: 'commands' });
  assert.deepEqual(parseSlashMenu('/providers'), { kind: 'providers', rest: '' });
  assert.deepEqual(parseSlashMenu('/nvidia'), { kind: 'provider', provider: 'nvidia', rest: '' });
  assert.deepEqual(parseSlashMenu('/openrouter z-ai/glm-5.3-flash'), { kind: 'provider', provider: 'openrouter', rest: 'z-ai/glm-5.3-flash' });
  assert.deepEqual(parseSlashMenu('/models'), { kind: 'models', provider: 'all', filter: '' });
  assert.deepEqual(parseSlashMenu('/models nvidia'), { kind: 'models', provider: 'nvidia', filter: '' });
  assert.deepEqual(parseSlashMenu('/mode auto'), { kind: 'mode', rest: 'auto' });
  assert.deepEqual(parseSlashMenu('/mode review'), { kind: 'mode', rest: 'review' });
  assert.deepEqual(parseSlashMenu('/skill watch transcript'), { kind: 'skill', name: 'watch', request: 'transcript' });
});

test('/mode auto and /mode review switch approval mode', async () => {
  const fakeLLM = async () => { throw new Error('no llm needed'); };
  const vaultGet = { tool: 'vault', action: 'get', name: 'definitely-not-a-real-entry' };

  await cli.handleInput('/mode review');
  const held = await cli.executeAction(vaultGet, fakeLLM, false);
  assert.equal(held.needsApproval, true);

  await cli.handleInput('/mode auto');
  const ran = await cli.executeAction(vaultGet, fakeLLM, false);
  assert.notEqual(ran.needsApproval, true);
  assert.match(String(ran.error || ''), /No vault entry/);
});

test('/nvidia pins the one NVIDIA model', async () => {
  await cli.handleInput('/nvidia');
  const status = cli.providerStatus();
  assert.equal(status.provider, 'nvidia');
  assert.equal(status.model, 'moonshotai/kimi-k3.1-pro');
});

test('/skill lists skills without treating the line as chat', async () => {
  const logs = [];
  const orig = console.log;
  console.log = (...args) => { logs.push(args.map(a => String(a)).join(' ')); };
  try {
    await cli.handleInput('/skill');
  } finally {
    console.log = orig;
  }
  assert.ok(logs.some(l => /Skills:/.test(l)));
});

test('approval mode persists to disk and status bar shows it', async () => {
  await cli.handleInput('/mode review');
  const persisted = JSON.parse(readFileSync(join(process.env.NOVA_STORE, 'approval-mode.json'), 'utf8'));
  assert.equal(persisted.mode, 'review');
  assert.match(cli.statusBarText({ model: 'x', health: {} }), /REVIEW/);
  cli.setApprovalMode('auto');
  assert.match(cli.statusBarText({ model: 'x', health: {} }), /AUTO-APPROVAL/);
});

test.after(() => {
  rmSync(STORE, { recursive: true, force: true });
});

test('/engine list and show route to the canonical registry', async () => {
  const {ENGINE_IDS} = await import('../nova-engine-registry.mjs');
  const logs = [];
  const orig = console.log;
  console.log = (...args) => logs.push(args.join(' '));
  try {
    assert.deepEqual(parseSlashMenu('/engine list'), {kind:'engine',rest:'list'});
    await cli.handleInput('/engine list');
    for (const id of ENGINE_IDS) assert.ok(logs.some(line => line.includes(id+' — ')), id);
    await cli.handleInput('/engine show universal_interaction');
    assert.ok(logs.some(line => line.includes('Universal Interaction Engine — interaction')));
  } finally { console.log = orig; }
});
