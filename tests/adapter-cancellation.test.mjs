import test from 'node:test';
import assert from 'node:assert/strict';
import { hermesAction } from '../cli/nova-hermes.mjs';
import { antigravityAction } from '../cli/nova-antigravity.mjs';
import { codexAction } from '../cli/nova-codex.mjs';
import { opencodeAction } from '../cli/nova-opencode.mjs';
import { NovaCapabilities } from '../nova-capabilities.mjs';
import { adapterTurnFailed } from '../cli/nova-adapter-result.mjs';

test('assistant adapters treat nonzero exit with partial stdout as failure', async () => {
  // Verify the common contract used after each adapter has collected a turn:
  // output text is evidence to preserve, but never overrides process failure.
  for (const result of [
    { rc: 1, stdout: 'partial answer', error: '' },
    { rc: -1, stdout: 'partial answer', error: 'timeout after 10000ms' },
  ]) {
    assert.notEqual(result.rc, 0);
    assert.ok(result.stdout, 'fixture includes partial output');
    assert.equal(adapterTurnFailed(result), true);
  }
});

function abortedSignal() {
  const c = new AbortController();
  c.abort(new Error('test cancel'));
  return c.signal;
}

test('adapters acknowledge cancellation without spawning (pre-aborted signal)', async () => {
  const signal = abortedSignal();
  for (const [name, fn] of [
    ['hermes', hermesAction],
    ['antigravity', antigravityAction],
    ['codex', codexAction],
    ['opencode', opencodeAction],
  ]) {
    const r = await fn({ action: 'ask', prompt: 'hello' }, { signal });
    assert.equal(r.ok, false, name);
    assert.equal(r.cancelled, true, `${name} must acknowledge cancellation: ${JSON.stringify(r).slice(0, 200)}`);
    assert.equal(r.error, 'cancelled', name);
  }
});

test('capability runner acknowledges cancellation (pre-aborted signal)', async () => {
  const r = await NovaCapabilities.runAssistant('codex', 'hello', { signal: abortedSignal(), timeoutMs: 5000 });
  assert.equal(r.ok, false);
  assert.equal(r.cancelled, true);
});
