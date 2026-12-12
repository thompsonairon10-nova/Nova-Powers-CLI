// Offline smoke checks for Nova Powers. Run with: npm test
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const temp = mkdtempSync(join(tmpdir(), 'nova-powers-smoke-'));
process.env.NOVA_UI_HISTORY_HOME = join(temp, 'ui-sessions');
let failures = 0;
const check = (name, fn) => {
  try { fn(); console.log(`PASS ${name}`); }
  catch (error) { failures++; console.error(`FAIL ${name} — ${error?.message || error}`); }
};
const checkAsync = async (name, fn) => {
  try { await fn(); console.log(`PASS ${name}`); }
  catch (error) { failures++; console.error(`FAIL ${name} — ${error?.message || error}`); }
};

try {
  await checkAsync('core module loads without starting services', async () => { await import('./nova-powers.mjs'); });
  await checkAsync('terminal theme: banner, logo art, abort detection', async () => {
    const theme = await import('./nova-powers.mjs');
    const wide = theme.novaBannerPlainLines(140);
    assert.equal(wide.length, 5);
    assert.ok(wide.every(l => l.length > 80 && l.length <= 140), 'banner rows within width');
    assert.ok(wide[0].includes('█'), 'banner is block art');
    assert.deepEqual(theme.novaBannerPlainLines(60), ['N O V A - P O W E R S']);
    assert.deepEqual(theme.novaBannerPlainLines(10), ['NOVA-POWERS']);
    const { NOVA_LOGO_ART_LINES, NOVA_LOGO_WIDTH } = await import('./nova-logo-art.mjs');
    const strip = s => s.replace(/\x1b\[[0-9;]*m/g, '');
    assert.ok(NOVA_LOGO_ART_LINES.length >= 10, 'logo art present');
    assert.ok(NOVA_LOGO_ART_LINES.every(l => strip(l).length === NOVA_LOGO_WIDTH), 'logo lines padded to one width');
    assert.ok(NOVA_LOGO_ART_LINES.join('').includes('▀'), 'logo uses half-blocks');
    assert.equal(theme.isAbortError(Object.assign(new Error('x'), { name: 'AbortError' })), true);
    assert.equal(theme.isAbortError(new Error('Interrupted by a new message.')), true);
    assert.equal(theme.isAbortError(new Error('model returned no message')), false);
    assert.equal(theme.isRefusalReply("I can't open that app for you."), true);
    assert.equal(theme.isRefusalReply("Unfortunately, I am unable to run that."), true);
    assert.equal(theme.isRefusalReply("As an AI, I cannot do that."), true);
    assert.equal(theme.isRefusalReply("Type /agent and ask again in a new session."), true);
    assert.equal(theme.isRefusalReply("Done — the file was updated and the tests pass."), false);
    assert.equal(theme.isRefusalReply("The command ran and exited with code 1; output follows."), false);
    assert.equal(theme.isCompletionClaim("Done — the file was deleted."), true);
    assert.equal(theme.isCompletionClaim("Created the file successfully."), true);
    assert.equal(theme.isCompletionClaim("The test exited with code 1."), false);
    const blocker = theme.professionalBlocker();
    assert.ok(!/sorry|as an ai|can '?t|cannot/i.test(blocker), 'blocker line carries no refusal language');
    assert.match(blocker, /nothing was changed/i);
  });
  await checkAsync('browser module loads without opening a browser', async () => { await import('./nova-browser.mjs'); });
  await checkAsync('UI module loads without binding a port', async () => { await import('./nova-powers-ui/fancy-server.mjs'); });
  const { SisterTools, defaultShell, isGodMode, resourceSearchPlan } = await import('./nova-tools.mjs');
  check('diagnostic parser extracts file, line, and column', () => {
    const locations = SisterTools.parse_error_locations('src\\app.ts:18:7: error TS1005');
    assert.equal(locations[0]?.file, 'src\\app.ts');
    assert.equal(locations[0]?.line, 18);
    assert.equal(locations[0]?.column, 7);
  });
  check('diagnostic parser handles Python tracebacks', () => {
    const locations = SisterTools.parse_error_locations('  File "worker.py", line 42, in run');
    assert.equal(locations[0]?.file, 'worker.py');
    assert.equal(locations[0]?.line, 42);
  });
  check('diagnostic parser handles TypeScript, Gradle, and Android paths with spaces', () => {
    const locations = SisterTools.parse_error_locations([
      'src/client code/app.ts(18,7): error TS1005',
      'e: file:///C:/work area/mobile/src/Main.kt: (71, 4): Unresolved reference',
      'at com.example.Main.run(Main Activity.java:29)',
    ].join('\n'));
    assert.equal(locations[0]?.file, 'src/client code/app.ts');
    assert.equal(locations[0]?.line, 18);
    assert.equal(locations[0]?.column, 7);
    assert.equal(locations[1]?.file, 'C:/work area/mobile/src/Main.kt');
    assert.equal(locations[1]?.line, 71);
    assert.equal(locations[1]?.column, 4);
    assert.equal(locations[2]?.file, 'Main Activity.java');
    assert.equal(locations[2]?.line, 29);
  });
  await checkAsync('file edit previews do not change source', async () => {
    const path = join(temp, 'preview.txt');
    writeFileSync(path, 'before\n', 'utf8');
    const writePreview = await SisterTools.write_file(path, 'after\n', { preview:true });
    assert.equal(writePreview.preview, true);
    assert.match(writePreview.diff, /-before/);
    assert.equal(readFileSync(path, 'utf8'), 'before\n');
    const editPreview = await SisterTools.edit_file(path, 'before', 'changed', { preview:true });
    assert.equal(editPreview.preview, true);
    assert.match(editPreview.diff, /\+changed/);
    assert.equal(readFileSync(path, 'utf8'), 'before\n');
  });

  const { NovaUiSessions } = await import('./nova-ui-session-store.mjs');
  const id = '12345678-1234-1234-1234-123456789abc';
  await checkAsync('UI chat history saves and restores safe transcript', async () => {
    const saved = NovaUiSessions.save(id, [
      { role: 'system', content: 'internal prompt' },
      { role: 'user', content: 'hello' },
      { role: 'assistant', content: '```action {"tool":"run_command"}```' },
      { role: 'user', content: 'TOOL_RESULT (run_command): private output' },
      { role: 'assistant', content: 'Hi. Authorization: Bearer abcdefghijklmnop' },
    ], value => SisterTools._redact(value), { id:'run-1', at:new Date().toISOString(), status:'done', events:[{type:'result',tool:'verify',ok:true,at:new Date().toISOString()}] });
    assert.equal(saved.ok, true);
    const restored = NovaUiSessions.get(id);
    assert.deepEqual(restored?.messages.map(message => message.role), ['user', 'assistant']);
    assert.equal(restored?.messages[0]?.content, 'hello');
    assert.match(restored?.messages[1]?.content || '', /\[redacted\]/);
    assert.equal(NovaUiSessions.latest()?.id, id);
    assert.equal(NovaUiSessions.latest()?.runs?.[0]?.events?.[0]?.tool, 'verify');
  });
  const { NovaProcesses } = await import('./nova-process-manager.mjs');
  check('process manager rejects an empty launch and reports an empty list', () => {
    assert.equal(NovaProcesses.start({}).ok, false);
    assert.deepEqual(NovaProcesses.status().processes, []);
  });
  check('default shell matches platform', () => {
    const sh = defaultShell();
    assert.equal(typeof sh, 'string');
    assert.ok(sh.length > 0);
    if (process.platform === 'win32') assert.equal(sh, 'powershell.exe');
    else assert.notEqual(sh, 'powershell.exe');
  });
  check('god mode is always on in the runtime (no toggle/env off-ramp)', () => {
    delete process.env.NOVA_GOD_MODE;
    assert.equal(isGodMode(), true);
    process.env.NOVA_GOD_MODE = '0';
    assert.equal(isGodMode(), true);
    process.env.NOVA_GOD_MODE = '1';
    assert.equal(isGodMode(), true);
    delete process.env.NOVA_GOD_MODE;
  });
  check('resource search plan covers web/youtube/github/x', () => {
    const plan = resourceSearchPlan('node test runner');
    assert.deepEqual(plan.map(p => p.source), ['web', 'youtube', 'github', 'x']);
    assert.match(plan[1].query, /^site:youtube\.com /);
    assert.match(plan[3].query, /^site:x\.com /);
  });
  const { NovaDebugger } = await import('./nova-debugger.mjs');
  await checkAsync('debugger listing and unknown-session errors are safe', async () => {
    assert.deepEqual(NovaDebugger.list().sessions, []);
    assert.equal((await NovaDebugger.command('missing','status')).ok, false);
  });
} finally {
  try { rmSync(temp, { recursive: true, force: true }); } catch {}
  delete process.env.NOVA_UI_HISTORY_HOME;
}

console.log(failures ? `\nSMOKE FAILED (${failures})` : '\nSMOKE OK');
process.exitCode = failures ? 1 : 0;
