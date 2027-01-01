import test from 'node:test';
import assert from 'node:assert/strict';
import { relevantFacts } from '../nova-runtime-policy.mjs';
test('paraphrases with no common words',()=>{
  for (const [text,q] of [['automobile repair','fix car'],['compilation failure','build error'],['handset microphone','phone mic']])
    assert.equal(relevantFacts({item:{value:text}},q).length,1);
});
test('unrelated and credential records excluded',()=>{
  assert.deepEqual(relevantFacts({other:{value:'holiday'},token:{value:'car'},misc:{value:'car password: example'}},'car'),[]);
});
import { rankMemory, shareMemory, sharedFacts } from '../nova-shared-recall.mjs';
import { exchange } from '../nova-bus-peer.mjs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes, createHash } from 'node:crypto';

test('local vectors rescue unrelated wording; unavailable model falls back',async()=>{
  process.env.NOVA_RECALL_MODEL='test';
  try {
    const facts={a:{value:'automobile repair'},b:{value:'dancing'}};
    const hits=await rankMemory(facts,'mechanic',async()=>[[1,0],[1,0],[0,1]]);
    assert.deepEqual(hits.map(h=>h.key),['a']);
    assert.equal((await rankMemory(facts,'fix car',async()=>{throw Error()}))[0].key,'a');
  } finally { delete process.env.NOVA_RECALL_MODEL; }
});

test('two-way note exchange, switch, authentication, corruption and replay',()=>{
  const root=mkdtempSync(join(tmpdir(),'nova-recall-'));
  const verifier=randomBytes(32).toString('hex');
  const peer={root,verifier,enabled:true};
  process.env.NOVA_BUS_VAULT=root;
  try {
    const pc=shareMemory('automobile repair');
    assert.ok(pc.ok);
    assert.ok(!shareMemory('password: test').ok);
    const text='---\nid: "mobile1"\nkind: memory\nstanding: true\n---\n\nhandset microphone';
    const phone={id:'mobile1',path:'memories/mobile1.md',text};
    const req={protocol:'nova-bus/1',from:'phone',token:verifier,notes:[phone],manifest:{mobile1:createHash('sha256').update(text).digest('hex')}};
    assert.throws(()=>exchange(req,{...peer,enabled:false}));
    assert.throws(()=>exchange({...req,token:'invalid'},peer));
    assert.throws(()=>exchange({...req,notes:[{...phone,text:text+'!'}]},peer));
    assert.throws(()=>exchange({...req,notes:[{...phone,path:'../x.md'}]},peer));
    const answer=exchange(req,peer);
    assert.equal(answer.notes[0].id,pc.id);
    assert.equal(relevantFacts(sharedFacts(),'phone mic')[0].key,'bus:mobile1');
    assert.equal(exchange({...req,notes:[],manifest:answer.manifest},peer).notes.length,0);
    assert.equal(Object.keys(sharedFacts()).length,2);
    delete process.env.NOVA_BUS_VAULT;
    assert.equal(Object.keys(sharedFacts()).length,0);
  } finally {delete process.env.NOVA_BUS_VAULT;rmSync(root,{recursive:true,force:true});}
});
