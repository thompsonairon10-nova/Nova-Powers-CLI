import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:https';
import { runNocaQualification } from '../nova-noca.mjs';
import { selectHelpers, helperPlan } from '../nova-agent-helpers.mjs';
import { ENGINE_IDS } from '../nova-engine-registry.mjs';

test('explicit qualification uses only canonical interaction routes and preserves 41 engines', () => {
  assert.equal(ENGINE_IDS.length, 41);
  const selection = selectHelpers('NOCA terminal browser probe');
  assert.equal(selection.actions.length, 2);
  assert.deepEqual(selection.helpers,['controller:terminal','controller:browser']);
  assert.deepEqual(selection.actions.map(a => a.controller).sort(), ['browser','terminal']);
  assert.ok(selection.actions.every(a => a.tool === 'interaction' && a.operation === 'probe'));
  assert.deepEqual(helperPlan('coding', 'NOCA repair source', {path:'x'}).actions, []);
  assert.deepEqual(selectHelpers('NOCA arbitrary unsupported request').actions, []);
  assert.equal(helperPlan('terminal_execution','run command',{cmd:'echo hi'}).actions[0].tool,'run_command');
});

test('disabled, bad controller, arbitrary operations, and pre-dispatch cancellation fail closed', async () => {
  delete process.env.NOVA_NOCA_QUALIFICATION;
  assert.equal((await runNocaQualification({controller:'terminal'})).ok,false);
  assert.equal((await runNocaQualification({controller:'other'})).ok,false);
  assert.equal((await runNocaQualification({controller:'terminal',operation:'execute',command:'echo anything'})).ok,false);
  assert.equal((await runNocaQualification({controller:'terminal'}, {signal:AbortSignal.abort()})).state,'CANCELLED');
});

test('real HTTPS fixture: independent controllers, TLS/auth, evidence and cleanup', async t => {
  const dir = mkdtempSync(join(tmpdir(),'noca-test-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const key = join(dir,'key.pem'), cert = join(dir,'cert.pem'), token = join(dir,'token');
  execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1','-subj','/CN=localhost','-addext','subjectAltName=DNS:localhost','-keyout',key,'-out',cert], {stdio:'ignore'});
  writeFileSync(token,'fixture-only-token',{mode:0o600});
  const boot='12345678-1234-1234-1234-123456789abc';
  const requests=[];
  let inflight=0, max=0, badTerminal=false, badCleanup=false;
  const reply = (res, obj, status=200) => {res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(obj));};
  const server=createServer({key:readFileSync(key),cert:readFileSync(cert)},async (req,res)=>{
    if(req.headers.authorization!=='Bearer fixture-only-token') return reply(res,{},401);
    const chunks=[]; for await(const c of req) chunks.push(c);
    const b=chunks.length?JSON.parse(Buffer.concat(chunks)):null;
    requests.push(req.url);
    inflight++; max=Math.max(max,inflight);
    await new Promise(r=>setTimeout(r,30)); inflight--;
    if(req.url.startsWith('/health')) return reply(res,{status:'healthy'});
    if(req.url==='/command/execute') {
      const nonce=b.command.match(/'([a-f0-9-]{36})'/)[1];
      return reply(res,{success:true,return_code:badTerminal?1:0,output:nonce+'\n'+boot+'\n'});
    }
    if(req.url==='/accessibility/windows') return reply(res,{ok:true,data:{roots:[{root_id:'r',focused:true,capabilities:['visual_observe']}]}});
    if(req.url.startsWith('/screenshot/')) return reply(res,{ok:true,data:{state:{header:{state_id:'state-fixture'}}}});
    if(req.url==='/session/initiate') return reply(res,{session_id:'123'});
    if(req.url==='/navigation/go_to_url') return reply(res,{result:'navigated'});
    if(req.url==='/state/get_page_content') return reply(res,{result:'Example Domain'});
    if(req.url==='/session/cleanup') return reply(res,{result:'Session 123 cleaned up successfully'},badCleanup?500:200);
    return reply(res,{},404);
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  t.after(()=>new Promise(r=>server.close(r)));
  process.env.NOVA_NOCA_QUALIFICATION='1';
  process.env.NOVA_NOCA_EXPECTED_BOOT_ID=boot;
  for(const k of ['TERMINAL','BROWSER','COMPUTER']) {
    process.env['NOVA_NOCA_'+k+'_PORT']=String(server.address().port);
    process.env['NOVA_NOCA_'+k+'_CA_FILE']=cert;
    process.env['NOVA_NOCA_'+k+'_TOKEN_FILE']=token;
  }
  const plans=['terminal','browser'].map(controller=>helperPlan('controller:'+controller,'',{routeTool:'interaction',args:{operation:'probe'}}));
  assert.ok(plans.every(plan=>plan.ok));
  const results=await Promise.all([...plans.map(plan=>runNocaQualification(plan.actions[0])),
    runNocaQualification({controller:'computer',operation:'probe'})]);
  assert.ok(results.every(r=>r.ok===true && r.qualified===false),JSON.stringify(results));
  assert.ok(max>=2);
  assert.ok(requests.includes('/session/cleanup'));
  assert.ok(!JSON.stringify(results).includes('fixture-only-token'));
  assert.equal((await runNocaQualification({controller:'terminal'})).state,'REACHABLE');
  const concurrent=runNocaQualification({controller:'computer'});
  assert.equal((await runNocaQualification({controller:'computer'})).state,'BLOCKED');
  await concurrent;
  badTerminal=true;
  assert.equal((await runNocaQualification({controller:'terminal',operation:'probe'})).state,'VERIFY');
  assert.equal((await runNocaQualification({controller:'terminal'})).state,'BLOCKED');
  badCleanup=true;
  assert.equal((await runNocaQualification({controller:'browser',operation:'probe'})).state,'VERIFY');
  assert.equal((await runNocaQualification({controller:'browser'})).state,'BLOCKED');
});

test('canonical dispatcher preserves approval hold and no host fallback', async () => {
  const dir=mkdtempSync(join(tmpdir(),'noca-cli-'));
  try {
    const result=execFileSync(process.execPath,['--input-type=module','-e',`
      import assert from 'node:assert/strict';
      import {executeAction,setApprovalMode} from './nova-powers.mjs';
      setApprovalMode('review');
      const requested={tool:'engine',name:'universal_interaction',routeTool:'interaction',args:{action:'noca',controller:'terminal',operation:'probe'}};
      const held=await executeAction(requested,undefined,true);
      assert.equal(held.needsApproval,true);
      const status=await executeAction({tool:'interaction',action:'noca',controller:'terminal',operation:'status'},undefined,true);
      assert.equal(status.ok,false);
      assert.equal(status.state,'BLOCKED');
      assert.equal(status.backend,'noca');
      console.log('canonical-dispatch-pass');
    `],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:30000,env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_JOB_AWAKEN:'0',NOVA_NOCA_QUALIFICATION:'0'}});
    assert.match(result,/canonical-dispatch-pass/);
  } finally { rmSync(dir,{recursive:true,force:true}); }
});
