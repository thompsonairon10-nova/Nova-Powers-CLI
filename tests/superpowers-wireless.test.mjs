import test from 'node:test';
import assert from 'node:assert/strict';
import { superpowersPrompt } from '../nova-superpowers.mjs';
import { wirelessStatus } from '../nova-powers-mcp.mjs';

test('superpowers prompt routes and appends runtime precedence after the full skill', () => {
  const prompt = superpowersPrompt('please do a code review of this change');
  assert.ok(prompt.includes('name: requesting-code-review'));
  const overrideAt = prompt.indexOf('Runtime precedence');
  assert.ok(overrideAt > 0);
  assert.ok(overrideAt > prompt.indexOf('## '), 'override must come after the skill body');
  assert.ok(prompt.trimEnd().endsWith('require their normal explicit approval.'));
  const direct = superpowersPrompt('using-superpowers');
  assert.ok(direct.includes('name: using-superpowers'));
  assert.ok(direct.indexOf('Runtime precedence') > direct.indexOf('# '));
  assert.equal(superpowersPrompt('what is the weather'), '');
});

test('wirelessStatus handles plain IPv4, mDNS conflicts, IPv6, and malformed input', async () => {
  assert.equal(await wirelessStatus(['192.168.1.5'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\n192.168.1.5:5555\tdevice\n' : ''), true);

  assert.equal(await wirelessStatus(['192.168.1.9'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\nadb-R5CT-xYz1Qa (2)._adb-tls-connect._tcp\tdevice\n'
    : 'adb-R5CT-xYz1Qa\t_adb-tls-connect._tcp\t192.168.1.9:5555\n'), true);

  assert.equal(await wirelessStatus(['192.168.1.9'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\nadb-B (2)._adb-tls-connect._tcp.\tdevice\n'
    : 'adb-B\t_adb-tls-connect._tcp.\t192.168.1.9:5555\n'), true);

  assert.equal(await wirelessStatus(['fd7a::1'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\n[fd7a::1]:5555\tdevice\n' : ''), true);

  // Multiple spaces/tabs, CRLF, offline/unauthorized ignored
  assert.equal(await wirelessStatus(['192.168.1.7'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\r\n192.168.1.8:5555\toffline\r\n192.168.1.9:5555   unauthorized\r\n192.168.1.7:5555    device\r\n'
    : ''), true);

  assert.equal(await wirelessStatus(['192.168.1.5'], async () => 'adb-1\tdevice\n'), false);
  assert.equal(await wirelessStatus(['not-an-ip', '', null], async () => {
    throw new Error('should not run');
  }), false);
  assert.equal(await wirelessStatus([], async () => {
    throw new Error('should not run');
  }), false);
  assert.equal(await wirelessStatus(['192.168.1.5'], async () => ''), false);
  assert.equal(await wirelessStatus(['192.168.1.5'], async () => { throw new Error('adb missing'); }), false);
  assert.equal(await wirelessStatus(['192.168.1.5'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\nadb-R5CT-xYz1Qa._adb-tls-connect._tcp\tdevice\n'
    : 'garbage line'), false);
});
