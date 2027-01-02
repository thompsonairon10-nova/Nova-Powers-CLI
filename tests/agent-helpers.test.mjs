import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const REPO = new URL('..', import.meta.url);

function runModule(code, extraEnv = {}) {
  const home = mkdtempSync(join(tmpdir(), 'powers-helpers-'));
  try {
    return spawnSync(process.execPath, ['--input-type=module', '-e', code], {
      cwd: REPO, encoding: 'utf8', timeout: 90000,
      env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
        NOVA_LINK_HOME: join(home, '.nova-cli'), NOVA_JOB_AWAKEN: '0', ...extraEnv },
    });
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test('15 helper profiles cover everyday and specialized roles without adding engines', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { HELPER_PROFILES, HELPER_IDS } from './nova-agent-helpers.mjs';
    import { ENGINE_IDS } from './nova-engine-registry.mjs';
    const expected = ['conversation','research','planning','memory','task_management',
      'coding','debugging','building_deployment','computer_interaction','browser_interaction',
      'terminal_execution','vision_screen','creative_generation','independent_verification','recovery_self_repair'];
    assert.deepEqual([...HELPER_IDS], expected);
    assert.equal(ENGINE_IDS.length, 41);
    for (const p of HELPER_PROFILES) {
      assert.ok(p.intent instanceof RegExp, p.id + ' intent');
      assert.ok(p.engines.length > 0, p.id + ' engines');
      for (const e of p.engines) assert.ok(ENGINE_IDS.includes(e), p.id + ' unknown engine ' + e);
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('automatic intent recognition keeps simple conversation fast and tool-free', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { selectHelpers } from './nova-agent-helpers.mjs';
    const t0 = performance.now();
    const p = selectHelpers('Hey Nova, how are you today?');
    const elapsed = performance.now() - t0;
    assert.equal(p.fastPath, true);
    assert.deepEqual(p.helpers, ['conversation']);
    assert.deepEqual(p.engines, []);
    assert.deepEqual(p.actions, []);
    assert.ok(elapsed < 50, 'classification must stay sub-50ms, got ' + elapsed);
    const q = selectHelpers('Thanks! What can you do?');
    assert.equal(q.fastPath, true);
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('automatic intent recognition selects specialized helpers and canonical engines', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { selectHelpers } from './nova-agent-helpers.mjs';
    const cases = [
      ['Research Playwright Firefox docs on GitHub', 'research', 'browser'],
      ['Break down the deployment into steps and acceptance criteria', 'planning', 'planning'],
      ['Remember what we fixed yesterday about the browser cache', 'memory', 'memory'],
      ['Checkpoint this work and resume unfinished tasks', 'task_management', 'scheduler'],
      ['Implement a syntax check for nova-powers.mjs', 'coding', 'codegen'],
      ['Debug the crash log from the failing test', 'debugging', 'debugger'],
      ['Build and deploy the Android APK', 'building_deployment', 'deployment'],
      ['Take a screenshot of the desktop window', 'computer_interaction', 'screen'],
      ['Open a website in Chromium', 'browser_interaction', 'chromium'],
      ['Run the command npm test in the terminal', 'terminal_execution', 'execution'],
      ['Look at the screen and read the window text', 'vision_screen', 'screen'],
      ['Generate an image of a blue cube', 'creative_generation', 'creative'],
      ['Independently verify the test result', 'independent_verification', 'recovery'],
      ['Recover from the failure and self-heal the module', 'recovery_self_repair', 'recovery'],
    ];
    for (const [text, helper, engine] of cases) {
      const plan = selectHelpers(text);
      assert.equal(plan.fastPath, false, text);
      assert.ok(plan.helpers.includes(helper), text + ' helpers=' + plan.helpers);
      assert.ok(plan.engines.includes(engine), text + ' engines=' + plan.engines);
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});
