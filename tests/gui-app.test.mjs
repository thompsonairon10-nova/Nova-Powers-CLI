import test from 'node:test';
import assert from 'node:assert/strict';
import {launchGui} from '../nova-gui-app.mjs';
test('known GUI app dispatches fixed bundle once with no shell; receipt is not visibility proof',async()=>{
 const calls=[];const r=await launchGui({app:'Calculator'},undefined,async(...a)=>calls.push(a));
 assert.equal(r.verified,false);assert.equal(calls.length,1);
 assert.deepEqual(calls[0].slice(0,2),['/usr/bin/open',['-b','com.apple.calculator']]);
});
test('unrecognized apps, arguments, compound text, and cancelled requests never dispatch',async()=>{
 const calls=[];const send=async(...v)=>calls.push(v);
 for(const a of [{app:'Other'},{app:'Calculator',args:['x']},{app:'Safari; echo test'},{app:'Notes',command:'extra'}])assert.equal((await launchGui(a,undefined,send)).ok,false);
 assert.equal((await launchGui({app:'Notes'},AbortSignal.abort(),send)).ok,false);assert.equal(calls.length,0);
});
