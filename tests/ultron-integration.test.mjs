import test from 'node:test';
import assert from 'node:assert/strict';
import { instantLocalReply } from '../nova-instant-local.mjs';

test('instant grammar is explicit and rejects compound or disguised requests',()=>{
  const now=()=>new Date('2026-01-15T12:03:00Z');
  assert.equal(instantLocalReply('What TIME is it?',now).kind,'time');
  assert.equal(instantLocalReply("What's the date today?",now).kind,'date');
  for(const q of ['what time is it and delete files','What time is it in Tokyo?','explain what time is it','what time is it; open browser','tell me the time in New York','set an alarm'])
    assert.equal(instantLocalReply(q,now),null);
});
test('actual Powers request entrypoint returns local answer, transcript and real stream event without any network or model',async()=>{
  const original=globalThis.fetch;
  globalThis.fetch=async()=>assert.fail('instant command called network');
  try {
    const {runSisterRequest}=await import('../nova-powers.mjs');
    let conversation;
    const tokens=[],steps=[];
    const reply=await runSisterRequest('What time is it?',{recordHistory:false,onConversation:c=>{conversation=c},onStep:s=>steps.push(s),onToken:t=>tokens.push(t)});
    assert.match(reply,/This computer:/);
    assert.deepEqual(tokens,[reply]);
    assert.deepEqual(conversation.slice(-2),[{role:'user',content:'What time is it?'},{role:'assistant',content:reply}]);
    assert(steps.some(s=>s.phase==='local'));
  } finally {globalThis.fetch=original;}
});
test('actual computer action entrypoint reports native platform limitation and requires authorization',async()=>{
  const {executeAction}=await import('../nova-powers.mjs');
  const noLlm=async()=>assert.fail('computer action unexpectedly called model');
  const result=await executeAction({tool:'computer',action:'live',operation:'semantic'},noLlm);
  assert.equal(result.ok,false);
  assert.match(result.error,/explicit approval/);
  if(process.platform!=='darwin'){
    const unsupported=await executeAction({tool:'computer',action:'live',operation:'semantic',approved:true},noLlm);
    assert.equal(unsupported.ok,false);
    assert.match(unsupported.error,/macOS/);
  }
});
