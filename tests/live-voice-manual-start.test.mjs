import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TOOL_CATALOG } from '../nova-tool-catalog.mjs';

test('Powers Terminal no longer starts or exposes the local voice loop', () => {
  const source = readFileSync(new URL('../nova-powers.mjs', import.meta.url), 'utf8');
  const mcp = readFileSync(new URL('../nova-powers-mcp.mjs', import.meta.url), 'utf8');
  assert.match(source, /The local live voice loop has been removed from Powers Terminal/);
  assert.doesNotMatch(source, /launchLiveVoice|act\.tool === 'go_live'|lower === 'go live'/);
  assert.doesNotMatch(mcp, /nova_powers_go_live/);
  assert.equal(TOOL_CATALOG.some(([name]) => name === 'go_live'), false);
});
