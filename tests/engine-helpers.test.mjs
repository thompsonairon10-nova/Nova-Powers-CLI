import test from 'node:test';
import assert from 'node:assert/strict';
import { ENGINE_IDS, ENGINE_REGISTRY, resolveEngineAction } from '../nova-engine-registry.mjs';
import { ENGINE_HELPERS, ENGINE_HELPER_IDS, HELPER_IDS, helperDescriptor, helperPlan, selectHelpers, engineHelperPrompt } from '../nova-agent-helpers.mjs';
import { parseSlashMenu } from '../nova-slash-menu.mjs';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('each of 41 canonical engines has one immutable helper, with no duplicate engines', () => {
  assert.equal(ENGINE_IDS.length, 41);
  assert.equal(HELPER_IDS.length, 15);
  assert.deepEqual(ENGINE_HELPER_IDS, ENGINE_IDS.map(id => 'engine:' + id));
  assert.equal(new Set(ENGINE_HELPER_IDS).size, ENGINE_IDS.length);
  assert.ok(Object.isFrozen(ENGINE_HELPERS));
  for (const engine of ENGINE_REGISTRY) {
    const helper = helperDescriptor('engine:' + engine.id);
    assert.ok(Object.isFrozen(helper));
    assert.deepEqual(helper.engines,[engine.id]);
    assert.deepEqual(helper.routes,engine.route.split(', ').filter(r=>r!=='engine'));
    assert.ok(Object.isFrozen(helper.routes));
  }
  assert.equal(helperDescriptor('engine:unknown'),null);
  assert.equal(helperDescriptor('planning').category,'everyday');
  assert.equal(helperDescriptor('engine:planning').category,'engine');
});

test('every engine helper compiles every allowed route through the canonical dispatcher', () => {
  for (const helper of ENGINE_HELPERS) {
    assert.equal(helperPlan(helper.id).ok,false,helper.id);
    for(const routeTool of helper.routes) {
      const plan=helperPlan(helper.id,'',{routeTool,args:{action:'status'}});
      assert.equal(plan.ok,true,helper.id+' '+routeTool+' '+plan.error);
      assert.equal(plan.actions.length,1);
      assert.deepEqual(plan.actions[0],{tool:'engine',name:helper.engine,routeTool,args:{action:'status'}});
      assert.ok(resolveEngineAction(plan.actions[0],()=>null).action);
    }
    assert.equal(helperPlan(helper.id,'',{routeTool:'invalid',args:{}}).ok,false);
    assert.equal(helperPlan(helper.id,'',{routeTool:helper.routes[0],args:{approved:true}}).ok,false);
    assert.equal(helperPlan(helper.id,'',{routeTool:helper.routes[0],args:[]}).ok,false);
  }
});

test('automatic selection exposes matching engine helper identities, without extra actions', () => {
  const plan=selectHelpers('Implement a new function and debug the failing test');
  assert.deepEqual(plan.engineHelpers,plan.engines.map(id=>'engine:'+id));
  assert.ok(plan.engineHelpers.includes('engine:codegen'));
  assert.ok(plan.engineHelpers.includes('engine:debugger'));
  assert.deepEqual(selectHelpers('hello').engineHelpers,[]);
  assert.equal(engineHelperPrompt('hello'),'');
  assert.match(engineHelperPrompt('Implement a new function'),/engine:codegen/);
  assert.deepEqual(selectHelpers('NOCA terminal probe').engineHelpers,['engine:universal_interaction']);
  assert.deepEqual(parseSlashMenu('/helper list'),{kind:'helper',rest:'list'});
});

function run(code) {
  const dir=mkdtempSync(join(tmpdir(),'engine-helper-'));
  try {
    return execFileSync(process.execPath,['--input-type=module','-e',code],{
      cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:60000,
      env:{PATH:process.env.PATH,HOME:dir,USERPROFILE:dir,NOVA_LINK_HOME:dir,NOVA_STORE:dir,NOVA_JOB_AWAKEN:'0'}
    });
  } finally { rmSync(dir,{recursive:true,force:true}); }
}

test('CLI helper list/show/run dispatches real canonical action; unknown route is blocked',()=>{
  const output=run(`
    import assert from 'node:assert/strict';
    import {handleInput} from './nova-powers.mjs';
    import {ENGINE_IDS} from './nova-engine-registry.mjs';
    let logs=[]; console.log=(...args)=>logs.push(args.join(' '));
    await handleInput('/helper list');
    for (const id of ENGINE_IDS) assert.ok(logs.some(s=>s.includes('engine:'+id+' — ')),id);
    logs=[];
    await handleInput('/helper show engine:memory');
    assert.ok(logs.some(s=>s.includes('Memory engine — memory')));
    logs=[];
    await handleInput('/helper run engine:memory memory {"action":"stats"}');
    assert.ok(logs.some(s=>s.includes('archived session(s)') && s.includes('fact(s)')),logs.join(' '));
    logs=[];
    await handleInput('/helper run memory run_command {"cmd":"echo must-not-run"}');
    assert.ok(logs.some(s=>s.includes('Choose an allowed routeTool')),logs.join(' '));
    process.stdout.write('PASS');
  `);
  assert.match(output,/PASS/);
});

test('bounded coordinator executes real independent engine helpers and blocks failed dependencies',()=>{
  const output=run(`
    import assert from 'node:assert/strict';
    import {coordinateParallel} from './nova-helper-coordination.mjs';
    const dag={
      terminal:{deps:[],helper:'engine:execution',opts:{routeTool:'run_command',args:{cmd:'echo engine-helper-test'}}},
      memory:{deps:[],helper:'engine:memory',opts:{routeTool:'memory',args:{action:'stats'}}},
      invalid:{deps:[],helper:'engine:browser',opts:{routeTool:'run_command',args:{}}},
      after:{deps:['invalid'],helper:'engine:execution',opts:{routeTool:'run_command',args:{cmd:'echo must-not-run'}}}
    };
    const results=await coordinateParallel(dag,{maxWorkers:2});
    assert.equal(results.terminal.ok,true,JSON.stringify(results.terminal));
    assert.equal(results.memory.ok,true,JSON.stringify(results.memory));
    assert.equal(results.invalid.ok,false);
    assert.equal(results.after.ok,false);
    assert.deepEqual(results.after.result.actions,[]);
    // Larger wave uses the existing pool in bounded batches, no extra workers.
    const tooMany=Object.fromEntries(Array.from({length:9},(_,i)=>['invalid'+i,{deps:[],helper:'engine:unknown',opts:{}}]));
    const all=await coordinateParallel(tooMany,{maxWorkers:4});
    assert.equal(Object.keys(all).length,9);
    assert.ok(Object.values(all).every(r=>r.ok===false));
    console.log('PASS');
  `);
  assert.match(output,/PASS/);
});
