import test from 'node:test';
import assert from 'node:assert/strict';
import { slaySamsungPhoneProblems } from '../nova-level5.mjs';

test('Level 5 reports success only when all stubbed ADB commands succeed', async () => {
  const ok = await slaySamsungPhoneProblems({ adb: async command => ({ ok: true, out: command === 'devices' ? 'emulator-5554\tdevice' : '' }) });
  assert.equal(ok.ok, true);
  const failed = await slaySamsungPhoneProblems({ adb: async command => ({ ok: command === 'devices', out: command === 'devices' ? 'emulator-5554\tdevice' : '', error: command === 'devices' ? '' : 'injected failure' }) });
  assert.equal(failed.ok, false);
  assert.ok(failed.failed.length > 0);
});
