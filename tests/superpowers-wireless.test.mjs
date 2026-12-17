import test from 'node:test';
import assert from 'node:assert/strict';
import { superpowersPrompt } from '../nova-superpowers.mjs';
import { wirelessStatus } from '../nova-powers-mcp.mjs';

test('superpowers prompt routes and appends runtime precedence after skill', () => {
  const prompt = superpowersPrompt('please do a code review of this change');
  assert.match(prompt, /CODE REVIEW|code review/);
  const direct = superpowersPrompt('using-superpowers');
  assert.ok(direct.length > 0);
  assert.ok(direct.indexOf('Runtime precedence') > direct.indexOf('using-superpowers'));
  assert.equal(superpowersPrompt('what is the weather'), '');
});

test('wirelessStatus matches plain IPv4, mDNS conflict serials, and bracketed IPv6', async () => {
  assert.equal(await wirelessStatus(['192.168.1.5'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\n192.168.1.5:5555\tdevice\n' : ''), true);

  assert.equal(await wirelessStatus(['192.168.1.9'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\nadb-R5CT-xYz1Qa (2)._adb-tls-connect._tcp\tdevice\n'
    : 'adb-R5CT-xYz1Qa\t_adb-tls-connect._tcp\t192.168.1.9:5555\n'), true);

  assert.equal(await wirelessStatus(['fd7a::1'], async (args) => args[0] === 'devices'
    ? 'List of devices attached\n[fd7a::1]:5555\tdevice\n' : ''), true);

  assert.equal(await wirelessStatus(['not-an-ip', '', null], async () => {
    throw new Error('should not run');
  }), false);
  assert.equal(await wirelessStatus(['192.168.1.5'], async () => ''), false);
  assert.equal(await wirelessStatus(['192.168.1.5'], async () => 'adb-1\tdevice\n'), false);
});
