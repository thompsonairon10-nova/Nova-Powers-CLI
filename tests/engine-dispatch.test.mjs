import test from 'node:test';
import assert from 'node:assert/strict';
import { ENGINE_REGISTRY, resolveEngineAction, selectEnginePlan } from '../nova-engine-registry.mjs';
import { resolveWorkflow } from '../nova-engines.mjs';
const route = (name, extra = {}) => resolveEngineAction({ tool: 'engine', name, ...extra }, resolveWorkflow);

test('all 41 IDs accept their declared tools and reject unrelated operations', () => {
  assert.equal(ENGINE_REGISTRY.length, 41);
  for (const { id, route: tools } of ENGINE_REGISTRY) {
    assert.equal(route(id, {routeTool:'constructor'}).error.state, 'BLOCKED');
    for (const t of tools.split(', ')) {
      if (t === 'engine') continue;
      const result = route(id, { routeTool:t, url:'https://example.invalid/' });
      assert.equal(result.action?.tool, t, id);
      assert.equal(resolveEngineAction(result.action, resolveWorkflow).action, result.action);
    }
  }
});
test('no implicit tool choice or nested authority', () => {
  assert.equal(route('deployment').error.state,'BLOCKED');
  assert.equal(route('unregistered').error.state,'BLOCKED');
  assert.equal(route('execution',{routeTool:'run_command',args:{approved:true}}).error.state,'BLOCKED');
  assert.equal(route('execution',{routeTool:'run_command',target:'vm',args:{target:'host'}}).error.state,'BLOCKED');
  const result=route('execution',{routeTool:'verify',approved:true,target:'vm'});
  assert.equal(result.action.target,'vm');
  assert.equal(result.action.approved, undefined);
  assert.equal(route('coding').action.tool,'engine');
  assert.equal(route('api',{routeTool:'remote'}).error.state,'BLOCKED');
});
test('browser backend remains explicit', () => {
  for (const id of ['chromium','firefox','webkit','chrome','edge','brave','system_firefox']) {
    assert.equal(route(id,{action:'screenshot'}).action.browser,id.replace('_','-'));
  }
  assert.equal(route('chrome',{browser:'edge',action:'open'}).error.state,'BLOCKED');
  const plan=selectEnginePlan('use system firefox');
  assert.ok(plan.engines.includes('system_firefox'));
  assert.ok(!plan.engines.includes('firefox'));
});

test('named browser routes cannot invoke the phone or override the backend', () => {
  for (const name of ['browser', 'firefox', 'argos_atlas']) {
    assert.equal(route(name, {routeTool:'open_browser', url:'about:blank'}).error.state, 'BLOCKED');
  }
  assert.equal(route('chrome', {action:'engine', value:'firefox'}).error.state,'BLOCKED');
  assert.equal(route('chrome', {url:{browser:'edge'}}).error.state,'BLOCKED');
});
