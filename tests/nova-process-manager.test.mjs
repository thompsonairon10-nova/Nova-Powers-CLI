import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { NovaProcesses } from '../nova-process-manager.mjs';

const waitFor = async (predicate, timeoutMs = 5000) => {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) { if (predicate()) return; await new Promise(r => setTimeout(r, 25)); }
  assert.fail('timed out waiting for process tree to stop');
};

test('stop terminates a managed parent and its child process', async () => {
  if (process.platform === 'win32') return; // taskkill tree behavior is covered by platform implementation.
  const parentCode = `const {spawn}=require('node:child_process'); const c=spawn(process.execPath,['-e','setInterval(()=>{},1000)'],{stdio:'ignore'}); process.stdout.write(String(c.pid)+'\\n'); setInterval(()=>{},1000);`;
  const started = NovaProcesses.start({ name:'owned-process-tree-test', command:process.execPath, args:['-e', parentCode] });
  assert.equal(started.ok, true);
  const id = started.processes[0].id;
  const logPath = started.processes[0].logPath;
  let childPid = '';
  const deadline = Date.now() + 5000;
  while (!childPid && Date.now() < deadline) {
    childPid = NovaProcesses.logs(id).output.match(/stdout (\d+)/)?.[1] || '';
    await new Promise(r => setTimeout(r, 25));
  }
  assert.ok(childPid, 'test child reported its pid');
  assert.equal(statSync(logPath).mode & 0o777, 0o600, 'managed logs are owner-only');
  assert.equal(NovaProcesses.stop(id).ok, true);
  await waitFor(() => NovaProcesses.status(id).processes[0]?.status === 'stopped', 10000);
  await waitFor(() => { try { process.kill(Number(childPid), 0); return false; } catch { return true; } }, 10000);
});

test('graceful stop escalation kills the entire process group', async () => {
  if (process.platform === 'win32') return;
  const parentCode = `process.on('SIGTERM',()=>{}); const {spawn}=require('node:child_process'); const c=spawn(process.execPath,['-e',\"process.on('SIGTERM',()=>{});process.stdout.write('ready '+process.pid+'\\\\n');setInterval(()=>{},1000)\"],{stdio:['ignore','pipe','ignore']}); c.stdout.pipe(process.stdout); setInterval(()=>{},1000);`;
  const started = NovaProcesses.start({ name:'owned-process-tree-escalation-test', command:process.execPath, args:['-e', parentCode] });
  assert.equal(started.ok, true);
  const id = started.processes[0].id;
  let childPid = '';
  const deadline = Date.now() + 5000;
  while (!childPid && Date.now() < deadline) {
    childPid = NovaProcesses.logs(id).output.match(/ready (\d+)/)?.[1] || '';
    await new Promise(r => setTimeout(r, 25));
  }
  assert.ok(childPid, 'test child reported its pid');
  assert.equal(NovaProcesses.stop(id).ok, true);
  await waitFor(() => NovaProcesses.status(id).processes[0]?.status === 'stopped', 10000);
  await waitFor(() => { try { process.kill(Number(childPid), 0); return false; } catch { return true; } }, 10000);
});
