import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ENGINE_IDS } from '../nova-engine-registry.mjs';
import { ENGINE_HELPER_IDS, CONTROLLER_HELPERS, DEDICATED_HELPER_IDS,
  HELPER_IDS, helperDescriptor, helperPlan, selectHelpers, engineHelperPrompt,
  parseNocaTerminalQualification } from '../nova-agent-helpers.mjs';

test('terminal is the only new dedicated controller helper; canonical engines unchanged', () => {
  assert.equal(ENGINE_IDS.length,41);
  assert.equal(ENGINE_HELPER_IDS.length,41);
  assert.equal(HELPER_IDS.length,15);
  assert.equal(DEDICATED_HELPER_IDS.length,44);
  assert.equal(CONTROLLER_HELPERS.length,3);
  const helper=helperDescriptor('controller:terminal');
  assert.equal(helper.qualificationOnly,true);
  assert.deepEqual(helper.engines,['universal_interaction']);
  assert.deepEqual(helper.operations,['status','probe']);
  assert.equal(helperDescriptor('controller:browser').controller,'browser');
  assert.equal(helperDescriptor('controller:computer').controller,'computer');
  assert.ok(Object.isFrozen(helper));
  assert.ok(Object.isFrozen(helper.operations));
});

test('terminal helper fixes the canonical controller and rejects all escape routes', () => {
  for (const operation of ['status','probe']) {
    const plan=helperPlan('controller:terminal','',{routeTool:'interaction',args:{operation}});
    assert.equal(plan.ok,true);
    assert.equal(plan.resource,'noca:terminal');
    assert.deepEqual(plan.actions,[{tool:'interaction',action:'noca',controller:'terminal',operation}]);
  }
  for(const args of [{operation:'execute'},{operation:'probe',cmd:'echo forbidden'},{operation:'probe',approved:true},
    {operation:'probe',controller:'browser'},{operation:'probe',url:'https://example.com'},{operation:'probe',target:'host'},[],null,
    {operation:{value:'probe'}}]) {
    const plan=helperPlan('controller:terminal','',{routeTool:'interaction',args});
    assert.equal(plan.ok,false);
    assert.deepEqual(plan.actions,[]);
  }
  assert.equal(helperPlan('controller:terminal','',{routeTool:'run_command',args:{}}).ok,false);
  assert.equal(helperPlan('controller:terminal','',{cmd:'echo forbidden'}).ok,false);
});

test('explicit NOCA terminal qualification selects the dedicated helper, never host execution', () => {
  const plan=selectHelpers('NOCA terminal probe');
  assert.deepEqual(plan.helpers,['controller:terminal']);
  assert.deepEqual(plan.controllerHelpers,['controller:terminal']);
  assert.deepEqual(plan.actions,[{tool:'interaction',action:'noca',controller:'terminal',operation:'probe'}]);
  assert.deepEqual(helperPlan('terminal_execution','NOCA terminal probe').actions,plan.actions);
  assert.match(engineHelperPrompt('NOCA terminal probe'),/qualification-only/);
  assert.match(engineHelperPrompt('NOCA terminal probe'),/Never use host run_command/);
  assert.equal(parseNocaTerminalQualification('What is NOCA terminal?'),null);
  assert.equal(parseNocaTerminalQualification('NOCA terminal execute echo hi'),null);
  assert.equal(parseNocaTerminalQualification('qualify the NOCA terminal controller').actions[0].operation,'probe');
  assert.equal(parseNocaTerminalQualification('NOCA terminal status').actions[0].operation,'status');
  assert.equal(helperPlan('terminal_execution','run command',{cmd:'echo allowed'}).actions[0].tool,'run_command');
});

test('actual CLI and coordinator use terminal qualification; approval and unavailable guest fail closed', () => {
  const dir=mkdtempSync(join(tmpdir(),'noca-terminal-helper-'));
  try {
    const output=execFileSync(process.execPath,['--input-type=module','-e',`
      import assert from 'node:assert/strict';
      import {handleInput,executeAction,setApprovalMode} from './nova-powers.mjs';
      import {helperPlan} from './nova-agent-helpers.mjs';
      import {coordinateParallel} from './nova-helper-coordination.mjs';
      setApprovalMode('review');
      const status=helperPlan('controller:terminal','',{args:{operation:'status'}}).actions[0];
      const probe=helperPlan('controller:terminal','',{args:{operation:'probe'}}).actions[0];
      const hold=await executeAction(probe,undefined,true);
      assert.equal(hold.needsApproval,true);
      const blocked=await executeAction(status,undefined,true);
      assert.equal(blocked.state,'BLOCKED');
      assert.equal(blocked.backend,'noca');
      assert.equal(blocked.controller,'terminal');
      let logs=[]; console.log=(...args)=>logs.push(args.join(' '));
      await handleInput('/helper list');
      assert.ok(logs.some(s=>s.includes('controller:terminal — NVIDIA NOCA terminal controller')));
      logs=[];
      await handleInput('/helper show controller:terminal');
      assert.ok(logs.some(s=>s.includes('qualification only: status, probe')));
      logs=[];
      await handleInput('/helper run controller:terminal interaction {"operation":"execute"}');
      assert.ok(logs.some(s=>s.includes('Live guest command execution is disabled')));
      logs=[];
      await handleInput('NOCA terminal status');
      assert.ok(logs.some(s=>s.includes('controller configuration invalid')),logs.join(' '));
      const results=await coordinateParallel({
        guest:{deps:[],helper:'controller:terminal',opts:{routeTool:'interaction',args:{operation:'status'}}},
        host:{deps:[],helper:'engine:execution',opts:{routeTool:'run_command',args:{cmd:'echo host-fixture'}}}
      },{maxWorkers:2});
      assert.equal(results.guest.ok,false);
      assert.equal(results.guest.result.actions[0].result.backend,'noca');
      assert.equal(results.host.ok,true);
      process.stdout.write('PASS');
    `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:60000,
      env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_JOB_AWAKEN:'0',NOVA_NOCA_QUALIFICATION:'0'}});
    assert.match(output,/PASS/);
  } finally {rmSync(dir,{recursive:true,force:true});}
});
