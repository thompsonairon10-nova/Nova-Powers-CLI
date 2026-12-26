import test from 'node:test';
import assert from 'node:assert/strict';
import {createDesktop} from '../nova-live-desktop.mjs';

function fixture() {
  const state={clock:0,owner:false,inputs:[],digest:'a',pid:7};
  const read=async()=>({image:Buffer.from('fixture'),width:1600,height:900,app:'Test',pid:state.pid,digest:state.digest,labels:[]});
  const call=createDesktop({supported:true,now:()=>state.clock,read,
    lease:()=>({takenOver:state.owner}),send:async(args,signal,data)=>{
      state.inputs.push(JSON.parse(data));state.digest='b';
    }});
  return {state,call,observe:()=>call({action:'observe',approved:true})};
}
test('preview, scaled click, after image and replay protection',async()=>{
  const {call,state,observe}=fixture();
  assert.equal((await call({action:'observe'})).ok,false);
  const {frame}=await observe();
  const req={action:'click',frame,x:500,y:500,approved:true};
  assert.equal((await call({...req,preview:true})).preview,true);
  assert.equal(state.inputs.length,0);
  const result=await call(req);
  assert.equal(result.changed,true);
  assert.equal(result.verified,false);
  assert.equal((await call(req)).ok,false);
  assert.deepEqual(state.inputs,[['click','800','450','left','1']]);
});
test('stale screen, owner takeover, wrong app, invalid coordinate and expiry stop input',async()=>{
  for(const change of [{digest:'c'},{owner:true},{pid:8},{clock:60001},{x:1000}]){
    const {call,state,observe}=fixture();
    const {frame}=await observe();
    Object.assign(state,change);
    assert.equal((await call({action:'click',approved:true,x:state.x??5,y:1,frame})).ok,false);
    assert.equal(state.inputs.length,0);
  }
});
test('stop cancels outstanding observation and busy rejects overlap',async()=>{
  let release;
  const call=createDesktop({supported:true,lease:()=>({}),read:()=>new Promise(r=>{release=r})});
  const pending=call({action:'observe',approved:true});
  assert.equal((await call({action:'observe',approved:true})).ok,false);
  assert.equal((await call({action:'stop'})).stopRequested,true);
  release({});
  assert.equal((await pending).error,'Stopped');
});

test('watch suppresses duplicates, rotates references and limits voice actions',async()=>{
  const {call,state}=fixture();
  const watch=frame=>call({approved:true,action:'watch',frame});
  const first=await watch();
  const second=await watch(first.frame);
  assert.equal(first.changed,true);
  assert.equal(second.changed,false);
  assert.equal(second.screenTextUntrusted,undefined);
  assert.notEqual(first.frame,second.frame);
  const quick=(frame,phrase)=>call({approved:true,action:'quick',frame,phrase});
  assert.equal((await quick(second.frame,'next tab')).dispatched,true);
  assert.equal((await quick(second.frame,'next tab')).ok,false);
  assert.equal((await quick((await watch()).frame,'delete files')).ok,false);
  const stale=await watch();
  state.pid++;
  assert.equal((await quick(stale.frame,'scroll up')).ok,false);
  const expired=await watch();
  state.clock+=16000;
  assert.equal((await quick(expired.frame,'scroll up')).ok,false);
  assert.deepEqual(state.inputs,[['keys','ctrl+tab']]);
});
test('watch leaves an outstanding planner observation usable',async()=>{
  const {call,observe}=fixture();
  const {frame}=await observe();
  await call({action:'watch',approved:true});
  assert.equal((await call({action:'scroll',approved:true,frame,amount:2})).ok,true);
});

test('preview is opt-in, fits the phone envelope and suppresses unchanged images',async()=>{
  const read=async(signal,enabled)=>({pid:4,width:1000,height:600,digest:'1',app:'Test',
    jpeg:enabled?'a'.repeat(7200):undefined,labels:Array(80).fill({text:'M'.repeat(100),x:10,y:20})});
  const call=createDesktop({read,lease:()=>({}),supported:true});
  const req={action:'watch',approved:true};
  assert.equal((await call(req)).jpeg,undefined);
  const first=await call({...req,thumbnail:true});
  assert.equal(first.jpeg.length,7200);
  assert.ok(JSON.stringify(first).length<12000);
  const next=await call({...req,thumbnail:true,frame:first.frame});
  assert.equal(next.jpeg,undefined);
});

function semanticFixture() {
  const state={clock:0,owner:false,pid:7,controlLabel:'Calculate',pointer:{x:100,y:100},secure:false,bounded:false,inputs:[],reads:0};
  const readSemantic=async()=>{state.reads++;return {pid:state.pid,app:'Calculator',pointer:{...state.pointer},
    secure:state.secure,bounded:state.bounded,controls:[
      {path:'1.3',role:'AXButton',label:state.controlLabel},
      {path:'1.4',role:'AXTextField',label:'hidden value'},
      {path:'1.5',role:'AXButton',label:'card 123456789'},
    ]}};
  const call=createDesktop({supported:true,readSemantic,now:()=>state.clock,
    lease:()=>({takenOver:state.owner}),send:async(args,signal,data)=>state.inputs.push({args,data:JSON.parse(data)}),
    read:async()=>assert.fail('semantic operation captured a screenshot')});
  const inspect=()=>call({action:'semantic',approved:true});
  const press=(frame,extra={})=>call({action:'semantic-press',approved:true,frame,control:1,...extra});
  return {state,call,inspect,press};
}
test('semantic observation does not capture a screenshot or include sensitive/nonactionable fields',async()=>{
  const {call,inspect,press,state}=semanticFixture();
  assert.equal((await call({action:'semantic'})).ok,false);
  const view=await inspect();
  assert.deepEqual(view.controlsUntrusted,[{id:1,role:'AXButton',label:'Calculate'}]);
  assert.equal(view.verified,false);
  assert.equal(view.image,undefined);
  assert.equal((await press(view.frame,{preview:true})).preview,true);
  assert.equal(state.inputs.length,0);
  const result=await press(view.frame);
  assert.equal(result.dispatched,true);
  assert.equal(result.verified,false);
  assert.deepEqual(state.inputs,[{args:['live-input',7],data:['ax-press','1.3','AXButton','Calculate','100','100']}]);
  assert.equal((await press(view.frame)).ok,false);
});
test('semantic press fails closed on changed controls, pointer move, expiry, secure field, incomplete scan',async()=>{
  for(const change of [{controlLabel:'Changed'},{pointer:{x:145,y:100}},{clock:16001},{secure:true},{bounded:true},{pid:8},{owner:true}]){
    const {state,inspect,press}=semanticFixture();
    const {frame}=await inspect();
    Object.assign(state,change);
    assert.equal((await press(frame)).ok,false);
    assert.equal(state.inputs.length,0);
  }
});
test('secure semantic window is withheld; unnamed control calls for explicit fallback',async()=>{
  const {state,inspect}=semanticFixture();
  state.secure=true;
  assert.equal((await inspect()).ok,false);
  state.secure=false;
  state.controlLabel='';
  const view=await inspect();
  assert.equal(view.controlsUntrusted.length,0);
  assert.match(view.fallback,/explicit approved observe/);
});
test('owner takeover aborts an in-flight native helper, not merely the next command',async()=>{
  let owner=false;
  const call=createDesktop({supported:true,lease:()=>({takenOver:owner}),
    readSemantic:signal=>new Promise((resolve,reject)=>{signal.addEventListener('abort',()=>reject(signal.reason),{once:true});})});
  const keepAlive=setTimeout(()=>{},1000);
  try {
    const pending=call({action:'semantic',approved:true});
    owner=true;
    const result=await pending;
    assert.equal(result.error,'Owner takeover');
  } finally {clearTimeout(keepAlive);}
});
test('pointer movement invalidates the normal screenshot action before the click',async()=>{
  let pointer={x:10,y:10};
  const read=async()=>({image:Buffer.from('fixture'),width:1600,height:900,app:'Test',pid:7,digest:'same',pointer:{...pointer},labels:[]});
  const call=createDesktop({supported:true,read,lease:()=>({}),send:async()=>assert.fail('input was dispatched')});
  const {frame}=await call({action:'observe',approved:true});
  pointer={x:80,y:10};
  assert.equal((await call({action:'click',frame,x:500,y:500,approved:true})).ok,false);
});
test('task cancellation propagates to an in-flight native operation',async()=>{
  const controller=new AbortController();
  const call=createDesktop({supported:true,lease:()=>({takenOver:false}),
    readSemantic:signal=>new Promise((resolve,reject)=>signal.addEventListener('abort',()=>reject(signal.reason),{once:true}))});
  const pending=call({action:'semantic',approved:true},undefined,controller.signal);
  controller.abort();
  assert.equal((await pending).error,'Stopped');
});
