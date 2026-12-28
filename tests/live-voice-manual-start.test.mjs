import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TOOL_CATALOG } from '../nova-tool-catalog.mjs';

test('terminal live voice starts only from an explicit manual request', () => {
  const source = readFileSync(new URL('../nova-powers.mjs', import.meta.url), 'utf8');
  assert.match(source, /Live voice is manual only: never launch the terminal voice loop because ordinary chat mentions/);
  assert.doesNotMatch(source, /When the owner says "live" or "go live" in any chat, immediately call go_live/);
  assert.match(source, /if \(lower === 'live' \|\| lower === 'go live'\)/, 'the explicit terminal command remains available');
  const tool = TOOL_CATALOG.find(([name]) => name === 'go_live');
  assert.ok(tool);
  assert.match(tool[1], /only when the owner clearly asks to start it/);
});
