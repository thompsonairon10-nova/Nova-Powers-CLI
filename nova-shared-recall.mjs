import { join, isAbsolute } from 'node:path';
import { readdirSync, lstatSync, readFileSync, mkdirSync, writeFileSync, renameSync, unlinkSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { relevantFacts, safeMemory } from './nova-runtime-policy.mjs';

// Only an explicitly connected NovaBus mirror participates. Never scan the entire Obsidian vault.
function directory() {
  const root = process.env.NOVA_BUS_VAULT;
  if (!root || !isAbsolute(root) || !lstatSync(root).isDirectory()) throw Error('NovaBus vault not connected');
  const dir = join(root,'memories');
  mkdirSync(dir,{recursive:true,mode:0o700});
  if (!lstatSync(dir).isDirectory()) throw Error('Invalid memory directory');
  return dir;
}
export function shareMemory(value) {
  const body = typeof value === 'string' ? value.trim() : '';
  if (!body || body.length > 2000 || !safeMemory(body) || body.includes('\0')) return {ok:false,error:'Unsafe or invalid shared note'};
  try {
    const dir = directory();
    const id = 'pc-'+randomUUID();
    const tmp = join(dir,id+'.tmp');
    const note = ['---','id: '+id,'kind: memory','source: powers','standing: true','updated: '+new Date().toISOString(),'---','',body,''].join('\n');
    writeFileSync(tmp,note,{mode:0o600,flag:'wx'});
    try { renameSync(tmp,join(dir,id+'.md')); } catch(e) { unlinkSync(tmp); throw e; }
    return {ok:true,id,status:'saved locally; peer receipt unconfirmed'};
  } catch { return {ok:false,error:'NovaBus mirror unavailable'}; }
}
export function sharedFacts() {
  const facts = Object.create(null);
  try {
    for (const dir of [directory(),join(process.env.NOVA_BUS_VAULT,'.phone-inbox')]) {
      if (!lstatSync(dir).isDirectory()) continue;
      const files = readdirSync(dir,{withFileTypes:true}).filter(f=>f.isFile() && f.name.endsWith('.md'));
      for (const file of files) {
        try {
          const path = join(dir,file.name);
          const st = lstatSync(path);
          if (!st.isFile() || st.size > 32768) continue;
          const note = readFileSync(path,'utf8').replaceAll('\r\n','\n');
          const end = note.indexOf('\n---\n',4);
          if (!note.startsWith('---\n') || end < 0) continue;
          const meta = note.slice(4,end);
          const id = /^id: "?([a-zA-Z0-9_.-]{1,128})"?$/m.exec(meta)?.[1];
          if (!id || !/^kind: memory$/m.test(meta) || !/^standing: true$/m.test(meta) || /^source: "?chat-fold/m.test(meta)) continue;
          const body = note.slice(end+5).trim();
          if (body && safeMemory(body)) facts['bus:'+id] = {value:body.slice(0,2000)};
        } catch { /* A concurrent removal cannot block another note. */ }
      }
    }
  } catch { /* Disconnected or disabled. */ }
  return facts;
}

// Optional local Ollama embeddings. No model pull, redirects or remote fallback.
export async function rankMemory(facts,query,embed=localVectors) {
  const lexical = relevantFacts(facts,query);
  if (!process.env.NOVA_RECALL_MODEL || !query?.trim() || !safeMemory(query)) return lexical;
  const candidates = Object.entries(facts).filter(([key,r]) =>
    !/key|token|secret|password|credential|authorization/i.test(key) &&
    typeof r?.value === 'string' && safeMemory(key+' '+r.value)).slice(-64);
  if (!candidates.length) return lexical;
  try {
    const [q,...vectors] = await embed([query.slice(0,512),...candidates.map(([k,r])=>(k+' '+r.value).slice(0,512))]);
    if (!q?.length || vectors.length!==candidates.length) return lexical;
    const norm = a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0));
    const matches = vectors.map((v,i)=>{
      const [key,r] = candidates[i];
      const score = v.length===q.length ? v.reduce((s,x,j)=>s+x*q[j],0)/(norm(v)*norm(q)) : 0;
      return {key,text:r.value,score};
    }).filter(r=>Number.isFinite(r.score) && r.score>=0.72).sort((a,b)=>b.score-a.score);
    const rows = [...lexical.slice(0,5),...matches,...lexical.slice(5)];
    return rows.filter((r,i)=>rows.findIndex(x=>x.key===r.key)===i).slice(0,8);
  } catch { return lexical; }
}
async function localVectors(input) {
  const res = await fetch('http://127.0.0.1:11434/api/embed',{
    method:'POST',redirect:'error', signal:AbortSignal.timeout(1500),
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({model:process.env.NOVA_RECALL_MODEL,input})
  });
  if (!res.ok) throw Error('Local embedding unavailable');
  return (await res.json()).embeddings;
}
