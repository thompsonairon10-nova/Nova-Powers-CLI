import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ENGINE_IDS } from '../nova-engine-registry.mjs';
import { CONTROLLER_HELPERS, DEDICATED_HELPER_IDS, helperDescriptor, helperPlan,
  selectHelpers, parseNocaComputerQualification, engineHelperPrompt } from '../nova-agent-helpers.mjs';

test('computer becomes third dedicated NOCA helper; all engine identities remain',()=>{
 assert.equal(ENGINE_IDS.length,41);
 assert.equal(CONTROLLER_HELPERS.length,3);
 assert.equal(DEDICATED_HELPER_IDS.length,44);
 const c=helperDescriptor('controller:computer');
 assert.equal(c.controller,'computer');
 assert.equal(c.qualificationOnly,true);
 assert.equal(c.resource,'noca:computer');
 assert.deepEqual(c.operations,['status','probe']);
 assert.ok(Object.isFrozen(c));
 assert.equal(helperDescriptor('controller:browser').controller,'browser');
 assert.equal(helperDescriptor('controller:terminal').controller,'terminal');
});

test('computer helper pins the computer route and rejects mutations/target overrides',()=>{
 for(const operation of ['status','probe']) {
  const p=helperPlan('controller:computer','',{args:{operation}});
  assert.equal(p.ok,true); assert.equal(p.resource,'noca:computer');
  assert.deepEqual(p.actions,[{tool:'interaction',action:'noca',controller:'computer',operation}]);
 }
 for(const args of [{operation:'click',x:5,y:5},{operation:'probe',cmd:'echo x'},
  {operation:'probe',controller:'terminal'},{operation:'probe',approved:true},
  {operation:'probe',target:'host'},{operation:'probe',keys:'enter'},{operation:'probe',script:'x'}])
  assert.equal(helperPlan('controller:computer','',{args}).ok,false);
 assert.equal(helperPlan('controller:computer','',{routeTool:'computer',args:{}}).ok,false);
});

test('explicit computer qualification selects its helper and leaves ordinary desktop control separate',()=>{
 const p=selectHelpers('NOCA computer probe');
 assert.deepEqual(p.helpers,['controller:computer']);
 assert.deepEqual(p.controllerHelpers,['controller:computer']);
 assert.deepEqual(p.actions,[{tool:'interaction',action:'noca',controller:'computer',operation:'probe'}]);
 assert.match(engineHelperPrompt('NOCA computer probe'),/NOCA COMPUTER HELPER/);
 assert.equal(parseNocaComputerQualification('NOCA computer status').actions[0].controller,'computer');
 assert.equal(parseNocaComputerQualification('click the computer screen'),null);
 assert.equal(helperPlan('computer_interaction','click the desktop').actions[0].tool,'computer');
});

test('CLI uses approval gates; unverified computer service stays blocked',()=>{
 const dir=mkdtempSync(join(tmpdir(),'noca-computer-helper-'));
 try {
  const output=execFileSync(process.execPath,['--input-type=module','-e',`
   import assert from 'node:assert/strict';
   import {handleInput,executeAction,setApprovalMode} from './nova-powers.mjs';
   import {helperPlan} from './nova-agent-helpers.mjs';
   setApprovalMode('review');
   const probe=helperPlan('controller:computer','',{args:{operation:'probe'}}).actions[0];
   assert.equal((await executeAction(probe,undefined,true)).needsApproval,true);
   const status=helperPlan('controller:computer','',{args:{operation:'status'}}).actions[0];
   const r=await executeAction(status,undefined,true);
   assert.equal(r.state,'BLOCKED');assert.equal(r.controller,'computer');
   let logs=[];console.log=(...x)=>logs.push(x.join(' '));
   await handleInput('/helper list');
   assert.ok(logs.some(x=>x.includes('controller:computer — NVIDIA NOCA computer controller')));
   logs=[];await handleInput('/helper show controller:computer');
   assert.ok(logs.some(x=>x.includes('qualification only: status, probe')));
   logs=[];await handleInput('NOCA computer status');
   assert.ok(logs.some(x=>x.includes('configuration invalid')));
   process.stdout.write('PASS');
  `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_NOCA_QUALIFICATION:'0',NOVA_JOB_AWAKEN:'0'}});
  assert.match(output,/PASS/);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
