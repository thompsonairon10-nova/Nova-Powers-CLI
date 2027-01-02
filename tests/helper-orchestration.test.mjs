import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('selected engine and controller helpers coordinate explicit tasks and propagate guest failure',()=>{
 const dir=mkdtempSync(join(tmpdir(),'helper-orchestration-'));
 try {
  const out=execFileSync(process.execPath,['--input-type=module','-e',`
   import assert from 'node:assert/strict';
   import {runSelectedHelpers} from './nova-helper-coordination.mjs';
   const chat=await runSelectedHelpers('hello');
   assert.equal(chat.state,'NO_ACTIONS');
   const guest=await runSelectedHelpers('NOCA terminal status');
   assert.equal(guest.state,'PARTIAL');
   assert.deepEqual(guest.selection.helpers,['controller:terminal']);
   const result=Object.values(guest.results)[0];
   assert.equal(result.ok,false);
   assert.equal(result.result.actions[0].result.backend,'noca');
   const memory=await runSelectedHelpers('remember a simple test fact about orchestration');
   assert.ok(['DONE','NO_ACTIONS','PARTIAL'].includes(memory.state));
   assert.equal(memory.selection.helpers.includes('memory'),true);
   assert.ok(memory.ok === false || Object.values(memory.results).length>0);
   console.log('PASS');
  `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,
      env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_NOCA_QUALIFICATION:'0',NOVA_JOB_AWAKEN:'0'}});
  assert.match(out,/PASS/);
 }finally{rmSync(dir,{recursive:true,force:true});}
});


test('canonical dispatcher exposes selected helper execution with bounded inputs',()=>{
 const dir=mkdtempSync(join(tmpdir(),'helper-dispatch-'));
 try {
  const out=execFileSync(process.execPath,['--input-type=module','-e',`
   import assert from 'node:assert/strict';
   import {executeAction} from './nova-powers.mjs';
   const empty=await executeAction({tool:'run_selected_helpers',objective:''},undefined,true);
   assert.equal(empty.state,'BLOCKED');
   const invalid=await executeAction({tool:'run_selected_helpers',objective:'hello',maxHelpers:6},undefined,true);
   assert.equal(invalid.state,'BLOCKED');
   const noAction=await executeAction({tool:'run_selected_helpers',objective:'hello'},undefined,true);
   assert.equal(noAction.state,'NO_ACTIONS');
   const guest=await executeAction({tool:'run_selected_helpers',objective:'NOCA terminal status'},undefined,true);
   assert.equal(guest.state,'PARTIAL');
   assert.equal(guest.results['controller:terminal:0'].result.actions[0].result.backend,'noca');
   console.log('PASS');
  `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,
   env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_NOCA_QUALIFICATION:'0',NOVA_JOB_AWAKEN:'0'}});
  assert.match(out,/PASS/);
 } finally {rmSync(dir,{recursive:true,force:true});}
});

test('helper DAG rejects unknown handoffs and cancellation stops an active run',()=>{
 const dir=mkdtempSync(join(tmpdir(),'helper-cancel-'));
 try {
  const out=execFileSync(process.execPath,['--input-type=module','-e',`
   import assert from 'node:assert/strict';
   import {mkdirSync,writeFileSync} from 'node:fs';
   import {join} from 'node:path';
   import {coordinateParallel,cancelTask} from './nova-helper-coordination.mjs';
   import {helperPlan} from './nova-agent-helpers.mjs';
   await assert.rejects(()=>coordinateParallel({child:{deps:['missing'],helper:'engine:execution'}}),/unknown task missing/);
   const plan=helperPlan('engine:execution','',{routeTool:'run_command',args:{cmd:'echo should-not-run'}});
   assert.equal(plan.ok,true);
   const lockDir=join(process.env.NOVA_LINK_HOME,'coordination','resource-locks');
   mkdirSync(lockDir,{recursive:true});
   writeFileSync(join(lockDir,plan.resource+'.lock'),'held');
   const run=coordinateParallel({blocked:{deps:[],helper:'engine:execution',opts:{routeTool:'run_command',args:{cmd:'echo should-not-run'}}}},{runId:'cancel-test'});
   await new Promise(resolve=>setTimeout(resolve,25));
   const cancel=await cancelTask('cancel-test');
   assert.equal(cancel.state,'CANCELLED');
   const result=await run;
   assert.equal(result.state,'CANCELLED');
   assert.equal(result.runId,'cancel-test');
   console.log('PASS');
  `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,
      env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_NOCA_QUALIFICATION:'0',NOVA_JOB_AWAKEN:'0'}});
  assert.match(out,/PASS/);
 } finally {rmSync(dir,{recursive:true,force:true});}
});

test('independent verification needs a real check and failed verification blocks dependents',()=>{
 const dir=mkdtempSync(join(tmpdir(),'helper-verify-'));
 try {
  const out=execFileSync(process.execPath,['--input-type=module','-e',`
   import assert from 'node:assert/strict';
   import {coordinateParallel} from './nova-helper-coordination.mjs';
   import {helperPlan} from './nova-agent-helpers.mjs';
   const missing=helperPlan('independent_verification','verify the result');
   assert.equal(missing.ok,false);
   assert.match(missing.error,/explicit non-empty check command/);
   const noAction=await coordinateParallel({verify:{deps:[],helper:'engine:recovery',opts:{routeTool:'verify',args:{}}}});
   assert.equal(noAction.verify.ok,false);
   const results=await coordinateParallel({
     verify:{deps:[],helper:'independent_verification',opts:{cmd:'node -e "process.exit(1)"'}},
     after:{deps:['verify'],helper:'engine:execution',opts:{routeTool:'run_command',args:{cmd:'echo must-not-run'}}}
   });
   assert.equal(results.verify.ok,false,JSON.stringify(results.verify));
   assert.equal(results.after.ok,false,JSON.stringify(results.after));
   assert.equal(results.after.result.actions.length,0);
   const passing=await coordinateParallel({verify:{deps:[],helper:'independent_verification',opts:{cmd:'node --version'}}});
   assert.equal(passing.verify.ok,true,JSON.stringify(passing.verify));
   assert.equal(passing.verify.result.actions[0].result.verified,true);
   console.log('PASS');
  `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,
      env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_NOCA_QUALIFICATION:'0',NOVA_JOB_AWAKEN:'0'}});
  assert.match(out,/PASS/);
 } finally {rmSync(dir,{recursive:true,force:true});}
});
