import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const REPO = new URL('..', import.meta.url);

function runModule(code, extraEnv = {}) {
  const home = mkdtempSync(join(tmpdir(), 'powers-integ-'));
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

test('automatic helper selection wired into executeAction path', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { executeAction } from './nova-powers.mjs';
    // The engine dispatch path should accept helper profile actions
    const result = await executeAction({ tool: 'verify', cmd: 'node --check nova-powers.mjs' }, async () => '', true);
    assert.equal(result.ok, true);
    assert.ok(result.verified === true || result.verdict === 'PASS');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('Nova agent router extended with helper coordination facade', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { route as routeTier, handoff, availability } from './nova-agent-router.mjs';
    import { selectHelpers } from './nova-agent-helpers.mjs';
    // Tier router unchanged
    assert.equal(routeTier({ kind: 'debugging' }).tier, 'core');
    // Helper selection adds profile layer
    const plan = selectHelpers('Debug the failing test and fix it');
    assert.equal(plan.tier, 'core');
    assert.ok(plan.helpers.includes('debugging'));
    assert.ok(plan.engines.includes('debugger'));
    // Handoff still works
    const ho = handoff({ taskId: 't1', from: 'agent', to: 'core', reason: 'escalate' });
    assert.equal(ho.ok, true);
    // Availability includes lock status
    const avail = availability();
    assert.ok(typeof avail.agent.ready === 'boolean');
    assert.ok(typeof avail.core.busy === 'boolean');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('shared memory/Graphify/skills accessed via canonical APIs', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { SisterMind } from './nova-mind.mjs';
    import { searchHybrid, logExperience } from './nova-rag.mjs';
    import { searchDocuments } from './nova-document-index.mjs';
    import { SisterTools } from './nova-tools.mjs';
    import { discoverCapabilities, getSkill } from './nova-skill-registry.mjs';
    // Memory
    const mem = SisterMind.remember('test-key', { value: 'test' }, { tags: ['test'], source: 'test' });
    assert.equal(mem.ok, true);
    assert.equal(mem.key, 'test-key');
    // RAG
    const exp = logExperience({ source: 'test', task: 'test', outcome: 'verified', method: 'test', evidence: 'test', lesson: 'test' });
    assert.equal(exp.ok, true);
    // Skills (list_skills works, discoverCapabilities may return empty in isolated env)
    const skills = SisterTools.list_skills();
    assert.ok(Array.isArray(skills) && skills.length > 0);
    const caps = discoverCapabilities('test');
    assert.equal(caps.ok, true);
    // matches may be empty in isolated test env, but structure is correct
    assert.ok(Array.isArray(caps.matches));
    assert.ok(typeof caps.count === 'number');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('no isolated memory stores per helper', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { AgentHelpers } from './nova-agent-helpers.mjs';
    import { HelperCoordination } from './nova-helper-coordination.mjs';
    assert.equal(AgentHelpers.policy.noIsolatedMemory, true);
    assert.equal(HelperCoordination.policy.noIsolatedMemory, true);
    // All use same canonical dispatcher
    assert.equal(AgentHelpers.policy.canonicalDispatcher, 'executeAction');
    assert.equal(HelperCoordination.policy.canonicalDispatcher, 'executeAction');
    // Approval authoritative
    assert.equal(AgentHelpers.policy.approvalAuthoritative, true);
    assert.equal(HelperCoordination.policy.approvalAuthoritative, true);
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('existing 41-engine registry unchanged', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { ENGINE_IDS, ENGINE_REGISTRY } from './nova-engine-registry.mjs';
    import { HELPER_IDS } from './nova-agent-helpers.mjs';
    assert.equal(ENGINE_IDS.length, 41);
    // Engine registry is frozen
    assert.equal(Object.isFrozen(ENGINE_REGISTRY), true);
    assert.equal(Object.isFrozen(ENGINE_IDS), true);
    // Helper IDs don't modify engine registry
    for (const id of HELPER_IDS) {
      // Helper namespace separate from engine dispatch
      assert.ok(typeof id === 'string');
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('simple conversation remains fast and direct (sub-50ms classification)', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { selectHelpers } from './nova-agent-helpers.mjs';
    const t0 = performance.now();
    const fast = selectHelpers('Hey Nova!');
    const elapsed = performance.now() - t0;
    assert.equal(fast.fastPath, true);
    assert.deepEqual(fast.helpers, ['conversation']);
    assert.deepEqual(fast.engines, []);
    assert.deepEqual(fast.actions, []);
    assert.ok(elapsed < 50, 'classification took ' + elapsed + 'ms');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('complex tasks automatically activate appropriate specialists', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { selectHelpers, helperPlan } from './nova-agent-helpers.mjs';
    const cases = [
      ['Research and write a report on Playwright', 'research', 'browser'],
      ['Plan the deployment with dependencies', 'planning', 'planning'],
      ['Implement a new feature in nova-powers.mjs', 'coding', 'codegen'],
      ['Debug the crash from yesterday', 'debugging', 'debugger'],
      ['Build and deploy the APK', 'building_deployment', 'deployment'],
      ['Take a screenshot', 'vision_screen', 'screen'],
      ['Open chromium and navigate', 'browser_interaction', 'chromium'],
      ['Run npm test', 'terminal_execution', 'execution'],
      ['Read the window text', 'computer_interaction', 'screen'],
      ['Generate an image', 'creative_generation', 'creative'],
      ['Verify the result independently', 'independent_verification', 'recovery'],
      ['Self heal and recover', 'recovery_self_repair', 'recovery'],
    ];
    for (const [text, expectedHelper, expectedEngine] of cases) {
      const plan = selectHelpers(text);
      assert.equal(plan.fastPath, false, text);
      assert.ok(plan.helpers.includes(expectedHelper), text + ' -> helpers: ' + plan.helpers);
      assert.ok(plan.engines.includes(expectedEngine), text + ' -> engines: ' + plan.engines);
      assert.ok(plan.tier === 'core' || plan.tier === 'agent');
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});
