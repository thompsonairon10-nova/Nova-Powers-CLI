import test from 'node:test';
import assert from 'node:assert/strict';
import { PowersEngines, resolveWorkflow } from '../nova-engines.mjs';

test('ordinary commands share Powers workflows', async () => {
  for (const id of ['building', 'debugging', 'coding', 'cloning', 'reverse']) {
    assert.equal(resolveWorkflow('sister_' + id), undefined);
  }
  for (const [key, names] of Object.entries({
    learning: ['learn', 'research'],
    building: ['build'],
    coding: ['code', 'codegen'],
    debugging: ['debug', 'debugger'],
    cloning: ['clone'],
    reverse: ['re', 'reverse_engineering'],
  })) {
    assert.equal(typeof PowersEngines[key], 'function');
    for (const name of [key, ...names]) assert.equal(resolveWorkflow(name), PowersEngines[key]);
  }
  assert.equal((await PowersEngines.run('constructor')).ok, false);
  for (const name of ['building', 'codegen', 'reverse_engineering']) {
    const result = await PowersEngines.run(name);
    assert.equal(result.ok, false);
    assert.doesNotMatch(result.error, /Unknown engine/);
  }
});
