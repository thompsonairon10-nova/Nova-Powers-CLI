// Mount only behind the paired HTTPS route. The trusted host supplies its
// existing per-peer verifier and dedicated directory, never request parameters.
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { join, isAbsolute } from 'node:path';
import { readFileSync, writeFileSync, renameSync, lstatSync, readdirSync, mkdirSync } from 'node:fs';
const sha = text => createHash('sha256').update(text).digest('hex');
const noteId = text => /^id:\s*"?([^"\n]+)"?$/m.exec(text.split('\n---\n',1)[0])?.[1];
export function exchange(request, { verifier, enabled, root }) {
  if (enabled !== true || typeof verifier !== 'string' || !/^[a-f0-9]{64}$/.test(verifier)
      || typeof request?.token !== 'string' || !/^[a-f0-9]{64}$/.test(request.token)
      || !timingSafeEqual(Buffer.from(verifier),Buffer.from(request.token))) throw Error('Unauthorized');
  if (request.protocol !== 'nova-bus/1' || request.from !== 'phone' ||
      !Array.isArray(request.notes) || request.notes.length>200 || !request.manifest ||
      typeof request.manifest !== 'object' || Array.isArray(request.manifest)) throw Error('Invalid bundle');
  if (!isAbsolute(root) || !lstatSync(root).isDirectory()) throw Error('Invalid mirror');
  const inbox = join(root,'.phone-inbox');
  const outbox = join(root,'memories');
  for (const dir of [inbox,outbox]) {
    mkdirSync(dir,{recursive:true,mode:0o700});
    if (!lstatSync(dir).isDirectory()) throw Error('Unsafe mirror');
  }
  const manifest = Object.create(null), notes = [];
  const hasInventory = Object.keys(request.manifest).length > 0;
  let bytes = 0;
  for (const file of readdirSync(outbox,{withFileTypes:true})) {
    if (!file.isFile() || !/^pc-[0-9a-f-]{36}\.md$/.test(file.name)) continue;
    const id = file.name.slice(0,-3), text = readFileSync(join(outbox,file.name),'utf8');
    if (text.length>32768 || noteId(text)!==id || !text.startsWith('---\nid: '+id+'\nkind: memory\nsource: powers\n')) continue;
    manifest[id] = sha(text);
    if (request.manifest[id] !== manifest[id] && notes.length<200 && bytes+text.length<3000000) {
      notes.push({id,path:'memories/'+file.name,text});
      bytes+=text.length;
    }
  }
  const seen = new Set();
  const pending = [];
  for (const {id,path,text} of request.notes) {
    if (typeof id!=='string' || !id || id.length>256 || seen.has(id) || typeof text!=='string' ||
        text.length>200000 || !text.startsWith('---\n') || noteId(text)!==id ||
        typeof path!=='string' || !path.endsWith('.md') || path.includes('\\') ||
        path.split('/').some(s=>!s || s==='..' || s==='.') || request.manifest[id]!==sha(text)) throw Error('Invalid note');
    seen.add(id);
    if (id.startsWith('pc-')) {
      if (manifest[id]!==sha(text)) throw Error('PC note conflict');
      continue;
    }
    // Phone owns its records. Never interpret a peer-provided path as a filesystem destination.
    pending.push([id,text]);
  }
  for (const [id,text] of pending) {
    const file = join(inbox,sha(id)+'.md');
    const tmp = file+'.'+randomUUID()+'.tmp';
    writeFileSync(tmp,text,{flag:'wx',mode:0o600});
    renameSync(tmp,file);
  }
  for (const file of readdirSync(inbox,{withFileTypes:true})) {
    if (!file.isFile() || !/^[a-f0-9]{64}\.md$/.test(file.name)) continue;
    const path=join(inbox,file.name), text=readFileSync(path,'utf8'), id=noteId(text);
    if (!id || sha(id)+'.md'!==file.name) continue;
    if (Object.hasOwn(request.manifest,id)) manifest[id]=sha(text);
    else if (hasInventory) renameSync(path,path+'.retired');
  }
  return {protocol:'nova-bus/1',from:'pc',token:verifier,manifest,notes};
}
