import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { looksLikePath, looksLikeSlashCommand, classifyTerminalClip } from '../nova-terminal-clip.mjs';

const STORE = mkdtempSync(join(tmpdir(), 'nova-slash-removed-'));
process.env.NOVA_LINK_HOME = STORE;
process.env.NOVA_STORE = STORE;

const cli = await import('../nova-powers.mjs');
const SRC = readFileSync(new URL('../nova-powers.mjs', import.meta.url), 'utf8');

test('terminal chat no longer routes lines starting with / as commands', () => {
  assert.ok(!SRC.includes('Unknown command:'));
  assert.ok(!/if\s*\(\s*!droppedPath\s*&&\s*lower\.startsWith\('\/'\)/.test(SRC));
  assert.ok(!SRC.includes('terminalCommandCatalog'));
  assert.ok(!SRC.includes('openSlashPicker'));
});

test('slash-looking text is not confused with Mac paths', () => {
  assert.equal(looksLikeSlashCommand('/models'), true);
  assert.equal(looksLikePath('/models'), false);
  assert.equal(looksLikeSlashCommand('/users/aironthompson'), false);
  assert.equal(looksLikePath('/users/aironthompson'), true);
  assert.equal(classifyTerminalClip('/models'), null);
});

test('/models and /help are ordinary input (no unknown-command path)', async () => {
  const logs = [];
  const orig = console.log;
  console.log = (...args) => {
    logs.push(args.map(a => String(a)).join(' '));
    orig(...args);
  };
  const ac = new AbortController();
  setTimeout(() => ac.abort(), 50);
  try {
    await cli.handleInput('/models', null, { signal: ac.signal, steerInbox: [] });
    await cli.handleInput('/help', null, { signal: ac.signal, steerInbox: [] });
  } catch {
    // aborted agent turn is fine
  } finally {
    console.log = orig;
  }
  assert.ok(!logs.some(l => /Unknown command/i.test(l)));
  assert.ok(!logs.some(l => /Powers slash commands/i.test(l)));
});

test('approval mode uses typed mode commands', async () => {
  const fakeLLM = async () => { throw new Error('no llm needed'); };
  const vaultGet = { tool: 'vault', action: 'get', name: 'definitely-not-a-real-entry' };

  await cli.handleInput('mode review');
  const held = await cli.executeAction(vaultGet, fakeLLM, false);
  assert.equal(held.needsApproval, true);

  cli.setApprovalMode('auto');
  const ran = await cli.executeAction(vaultGet, fakeLLM, false);
  assert.notEqual(ran.needsApproval, true);
  assert.match(String(ran.error || ''), /No vault entry/);

  cli.setApprovalMode('auto');
});

test('approval mode persists to disk and status bar shows it', async () => {
  await cli.handleInput('mode review');
  const persisted = JSON.parse(readFileSync(join(process.env.NOVA_STORE, 'approval-mode.json'), 'utf8'));
  assert.equal(persisted.mode, 'review');
  assert.match(cli.statusBarText({ model: 'x', health: {} }), /REVIEW/);
  cli.setApprovalMode('auto');
  assert.match(cli.statusBarText({ model: 'x', health: {} }), /AUTO-APPROVAL/);
});

test.after(() => {
  rmSync(STORE, { recursive: true, force: true });
});