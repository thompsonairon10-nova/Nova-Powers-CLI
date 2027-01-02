import test from 'node:test';
import assert from 'node:assert/strict';
import { selectEnginePlan } from '../nova-engine-registry.mjs';

const cases = [
  ['research the latest Electron packaging guide', 'learning'],
  ['create an app from a full stack template', 'building'],
  ['diagnose the phone crash log and ANR', 'debugger'],
  ['edit this file and run a syntax check', 'codegen'],
  ['clone this repository into a safe copy', 'cloning'],
  ['reverse this binary and inspect its strings', 'reverse_engineering'],
  ['automate this website through the DOM', 'universal_interaction'],
  ['control the native UI through accessibility', 'native_ui_harness'],
  ['decompile this APK and inspect the manifest', 'reverse_engineering'],
  ['run a surgical code audit', 'grandmaster'],
  ['give me a JARVIS weather brief', 'gods_eye'],
  ['keep an ambient monitor on the job', 'ambient_daemon'],
  ['improve yourself with a verified repair', 'recursive_evolution'],
  ['run an adversarial red-team review', 'adversarial_swarm'],
  ['sync the shared brain memory', 'shared_consciousness'],
  ['adapt the RAG context from the project knowledge', 'adaptive_rag'],
  ['build the CLI artifact with the right toolchain', 'cli_build'],
  ['create a reusable skill for this capability gap', 'autonomous_skill_factory'],
  ['use Chromium for this page', 'chromium'],
  ['use Firefox for this page', 'firefox'],
  ['use WebKit for this page', 'webkit'],
  ['open this page in Chrome', 'chrome'],
  ['open this page in Edge', 'edge'],
  ['open this page in Brave', 'brave'],
  ['use System Firefox for this page', 'system_firefox'],
  ['show me the live traffic cameras and flights around this city', 'argos_atlas'],
  ['set a geofence for this public webcam and watch ship traffic', 'argos_atlas'],
];

test('natural-language objectives select every requested desktop capability', () => {
  for (const [objective, expected] of cases) {
    const plan = selectEnginePlan(objective);
    assert.equal(plan.engines.includes(expected), true, `${expected} was not selected for: ${objective}`);
  }
});

test('selection stays metadata-only and keeps one registry route', () => {
  const plan = selectEnginePlan('inspect this APK, use the browser, and recover after a failed build');
  assert.equal(plan.registrySize, 41);
  assert.equal(new Set(plan.tools).size, plan.tools.length);
  assert.equal(plan.engines.includes('recovery'), true);
});
