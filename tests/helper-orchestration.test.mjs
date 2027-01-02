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
