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

test('helperPlan produces canonical executeAction specs using only existing engines', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { helperPlan, HELPER_IDS } from './nova-agent-helpers.mjs';
    import { ENGINE_IDS } from './nova-engine-registry.mjs';
    const cases = [
      ['coding', 'Implement a syntax check for nova-powers.mjs', { path: 'nova-powers.mjs' }, 'verify_syntax'],
      ['debugging', 'Debug the crash log from the failing test', { cmd: 'npm test' }, 'debug_run'],
      ['terminal_execution', 'Run the command node --version', { cmd: 'node --version' }, 'run_command'],
      ['independent_verification', 'Independently verify the build', { cmd: 'node --check nova-powers.mjs' }, 'verify'],
      ['recovery_self_repair', 'Recover from the failure and self-heal', {}, 'self_heal'],
      ['creative_generation', 'Generate an image of a blue cube', { topic: 'blue cube' }, 'generate_image'],
      ['browser_interaction', 'Open example.com in Chromium', { url: 'https://example.com' }, 'browser'],
      ['vision_screen', 'Take a screenshot of the screen', {}, 'computer'],
      ['computer_interaction', 'Click on the desktop window', {}, 'computer'],
      ['building_deployment', 'Build the project', { path: '.' }, 'compile_all'],
    ];
    for (const [helper, input, opts, expectedTool] of cases) {
      const plan = helperPlan(helper, input, opts);
      assert.equal(plan.ok, true, helper);
      assert.ok(plan.actions.length > 0, helper + ' has actions');
      for (const act of plan.actions) {
        assert.ok(typeof act.tool === 'string', helper + ' action tool');
        if (act.tool === 'engine') {
          assert.ok(ENGINE_IDS.includes(act.name), helper + ' engine ' + act.name);
        }
      }
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('specialized helpers compile to engine dispatch without fabricating work', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { helperPlan } from './nova-agent-helpers.mjs';
    // No path/cmd provided → returns ok but empty/no-op actions where not deterministically safe
    const coding = helperPlan('coding', 'fix this file', {});
    assert.equal(coding.ok, true);
    assert.equal(coding.actions.length, 0, 'coding without path should not fabricate');
    const debugging = helperPlan('debugging', 'debug this', {});
    assert.equal(debugging.ok, true);
    assert.equal(debugging.actions.length, 0, 'debugging without cmd should not fabricate');
    const browser = helperPlan('browser_interaction', 'go to example.com', {});
    assert.ok(browser.actions.some(a => a.tool === 'browser' || a.tool === 'engine'), 'browser intent produces browser action');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('helpers share memory/Graphify/skills/project context — no isolated stores', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { AgentHelpers } from './nova-agent-helpers.mjs';
    assert.equal(AgentHelpers.policy.noIsolatedMemory, true);
    assert.equal(AgentHelpers.policy.canonicalDispatcher, 'executeAction');
    assert.equal(AgentHelpers.policy.approvalAuthoritative, true);
    assert.equal(AgentHelpers.policy.engineRegistrySize, 41);
    // descriptor lookup stays canonical
    const d = AgentHelpers.policy.descriptor('creative');
    assert.equal(d.id, 'creative');
    assert.equal(d.route, 'generate_image, build_video, generate_document');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('all 10 specialized profiles have valid canonical engines', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { HELPER_PROFILES } from './nova-agent-helpers.mjs';
    import { ENGINE_IDS } from './nova-engine-registry.mjs';
    const specialized = HELPER_PROFILES.filter(p => p.category === 'specialized');
    assert.equal(specialized.length, 10);
    for (const p of specialized) {
      assert.ok(p.tier === 'core' || p.tier === 'agent', p.id + ' tier');
      for (const e of p.engines) {
        assert.ok(ENGINE_IDS.includes(e), p.id + ' references unknown engine ' + e);
      }
      // No helper references 'sister_*' or non-existent routes
      for (const r of p.routes) {
        const valid = ['plan','agent','browser','web_fetch','search_web','search_resources','github',
          'memory','project_resume','search_skills','compile_all','app_forge','verify','git',
          'write_file','edit_file','surgical_edit','verify_syntax','audit_code','debug_run',
          'diagnose_error','parse_errors','run_command','process_manager','computer','read_window',
          'shoulder_watch','interaction','generate_image','build_video','generate_document',
          'background_run','background_jobs','project_checkpoint','project_state','self_heal',
          'debug_run','transaction','rerun_last','adversarial_swarm','auto_learn','learn_topic',
          'remote_discover','remote_connect','deep_audit','disk_status','transcribe_audio',
          'project_init','project_learn','harvest_to_skill','skill_factory','skill_registry',
          'compose_skill','evolve_skill','absorb_skill','load_skill','list_skills','evolve_tool',
          'capabilities','jarvis','reach','vault','set_model','gather_phone_source','install_repo',
          'watch_repo','repo_events','phone_debug','phone_link','phone_workshop','droid_phone',
          'speak','elevenlabs'];
        assert.ok(valid.includes(r), p.id + ' route ' + r + ' not in canonical tool list');
      }
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});
