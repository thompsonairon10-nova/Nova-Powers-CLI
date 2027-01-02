import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('Powers CLI and real engine dispatcher in a temporary profile', () => {
  const home = mkdtempSync(join(tmpdir(), 'powers-engine-'));
  try {
    const run = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import assert from 'node:assert/strict';
      import { executeAction, handleInput } from './nova-powers.mjs';
      import { ENGINE_IDS } from './nova-engine-registry.mjs';
      import { readFileSync } from 'node:fs';
      const call = (name, routeTool, args = {}) => executeAction({tool:'engine', name, routeTool, args});
      const path = 'nova-engine-registry.mjs';
      for (const name of ENGINE_IDS) {
        assert.equal((await call(name,'__unknown__')).state, 'BLOCKED', name);
      }
      assert.ok(Array.isArray((await call('scheduler','background_jobs')).jobs));
      assert.ok((await call('planning','plan',{action:'get'})).plan);
      assert.equal((await call('grandmaster','verify_syntax',{path})).ok,true);
      assert.equal((await call('codegen',null,{path,note:false})).ok,true);
      const copy = await call('cloning',null,{what:'file',target:path});
      assert.equal(copy.ok,true);
      assert.deepEqual(readFileSync(copy.file),readFileSync(path));
      const scaffold = await call('building',null,{project:'fixture',install:false,dev:false});
      assert.equal(scaffold.ok,true);
      const manifest = JSON.parse(readFileSync(process.env.NOVA_PROJECTS+'/fixture/package.json','utf8'));
      assert.ok(manifest.name);
      assert.equal((await call('firefox',null,{action:'close'})).state,'BLOCKED');
      await handleInput('engine show scheduler');
      await handleInput('engine run planning plan {"action":"get"}');
      process.exit(0);
    `], { cwd: new URL('..', import.meta.url), encoding:'utf8', timeout:30000,
      env:{ HOME:home, USERPROFILE:home, PATH:process.env.PATH, NOVA_JOB_AWAKEN:'0',
        NOVA_LINK_HOME:join(home,'.nova-cli'), NOVA_PROJECTS:join(home,'projects') } });
    assert.equal(run.status,0,run.stderr);
    assert.match(run.stdout,/Scheduler — background_run/);
    assert.match(run.stdout,/"plan":/);
  } finally { rmSync(home,{recursive:true,force:true}); }
});
