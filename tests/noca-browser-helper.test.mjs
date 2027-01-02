import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ENGINE_IDS } from '../nova-engine-registry.mjs';
import { CONTROLLER_HELPERS, DEDICATED_HELPER_IDS, helperDescriptor, helperPlan,
  selectHelpers, parseNocaBrowserQualification, engineHelperPrompt } from '../nova-agent-helpers.mjs';

test('browser joins terminal as second dedicated NOCA helper; 41 engines stay unchanged',()=>{
 assert.equal(ENGINE_IDS.length,41);
 assert.equal(CONTROLLER_HELPERS.length,3);
 assert.equal(DEDICATED_HELPER_IDS.length,44);
 const browser=helperDescriptor('controller:browser');
 assert.equal(browser.controller,'browser');
 assert.equal(browser.qualificationOnly,true);
 assert.equal(browser.resource,'noca:browser');
 assert.deepEqual(browser.operations,['status','probe']);
 assert.ok(Object.isFrozen(browser));
 assert.equal(helperDescriptor('controller:computer').controller,'computer');
});

test('browser helper fixes controller and rejects commands, URLs, host selection and policy overrides',()=>{
 for(const operation of ['status','probe']) {
  const p=helperPlan('controller:browser','',{args:{operation}});
  assert.equal(p.ok,true);assert.equal(p.resource,'noca:browser');
  assert.deepEqual(p.actions,[{tool:'interaction',action:'noca',controller:'browser',operation}]);
 }
 for(const args of [{operation:'navigate',url:'https://example.com'},{operation:'probe',cmd:'echo x'},
  {operation:'probe',controller:'terminal'},{operation:'probe',approved:true},{operation:'probe',target:'host'},
  {operation:'probe',browser:'chrome'},{operation:'probe',operationId:'x'}]) {
  assert.equal(helperPlan('controller:browser','',{args}).ok,false);
 }
 assert.equal(helperPlan('controller:browser','',{routeTool:'browser',args:{}}).ok,false);
});

test('explicit browser qualification selects dedicated helper and keeps ordinary browser route separate',()=>{
 const p=selectHelpers('NOCA browser probe');
 assert.deepEqual(p.helpers,['controller:browser']);
 assert.deepEqual(p.controllerHelpers,['controller:browser']);
 assert.deepEqual(p.actions,[{tool:'interaction',action:'noca',controller:'browser',operation:'probe'}]);
 assert.match(engineHelperPrompt('NOCA browser probe'),/NOCA BROWSER HELPER/);
 assert.equal(parseNocaBrowserQualification('NOCA browser status').actions[0].controller,'browser');
 assert.equal(parseNocaBrowserQualification('Please open https://example.com in browser'),null);
 assert.equal(helperPlan('browser_interaction','open https://example.com').actions[0].tool,'engine');
});

test('CLI routes explicit NOCA browser qualification and keeps unavailable service fail-closed',()=>{
 const dir=mkdtempSync(join(tmpdir(),'noca-browser-helper-'));
 try {
  const output=execFileSync(process.execPath,['--input-type=module','-e',`
   import assert from 'node:assert/strict';
   import {handleInput,executeAction,setApprovalMode} from './nova-powers.mjs';
   import {helperPlan} from './nova-agent-helpers.mjs';
   setApprovalMode('review');
   const probe=helperPlan('controller:browser','',{args:{operation:'probe'}}).actions[0];
   assert.equal((await executeAction(probe,undefined,true)).needsApproval,true);
   const status=helperPlan('controller:browser','',{args:{operation:'status'}}).actions[0];
   const result=await executeAction(status,undefined,true);
   assert.equal(result.state,'BLOCKED');assert.equal(result.controller,'browser');
   let logs=[]; console.log=(...args)=>logs.push(args.join(' '));
   await handleInput('/helper list');
   assert.ok(logs.some(x=>x.includes('controller:browser — NVIDIA NOCA browser controller')));
   logs=[];await handleInput('/helper show controller:browser');
   assert.ok(logs.some(x=>x.includes('qualification only: status, probe')));
   logs=[];await handleInput('NOCA browser status');
   assert.ok(logs.some(x=>x.includes('configuration invalid')));
   process.stdout.write('PASS');
  `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_NOCA_QUALIFICATION:'0',NOVA_JOB_AWAKEN:'0'}});
  assert.match(output,/PASS/);
 } finally {rmSync(dir,{recursive:true,force:true});}
});
