import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash, randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { desktopLease } from './nova-desktop-control.mjs';

const exec = promisify(execFile);
const helper = fileURLToPath(new URL('./nova-macos-desktop.swift', import.meta.url));
const hash = value => createHash('sha256').update(value).digest('hex');
const options = signal => ({ signal, timeout: 20000, maxBuffer: 1024 * 1024 });

async function native(args, signal, input) {
  const job = exec('/usr/bin/swift', [helper, ...args.map(String)], options(signal));
  if (input !== undefined) {
    job.child.stdin.on('error', () => {});
    job.child.stdin.end(input);
  }
  const {stdout} = await job;
  const result = JSON.parse(stdout);
  if (!result.ok) throw new Error('Desktop helper failed');
  return result;
}

async function captureSemantic(signal) { return native(['ax-info'], signal); }

async function capture(signal, thumbnail=false) {
  const dir = await mkdtemp(join(tmpdir(), 'nova-view-'));
  try {
    const path = join(dir,'frame.jpg');
    const before = await native(['live-info'],signal);
    await exec('/usr/sbin/screencapture',['-x','-D','1','-t','jpg',path],options(signal));
    await exec('/usr/bin/sips',['-Z','1280','-s','formatOptions','65',path],options(signal));
    const image = await readFile(path);
    if (!image.length || image.length > 1024*1024) throw new Error('Invalid frame');
    const after = await native(['live-info',path],signal);
    if (before.pid !== after.pid || before.width !== after.width || before.height !== after.height || pointerMoved(before.pointer, after.pointer))
      throw new Error('Desktop changed during capture');
    let jpeg;
    if (thumbnail) {
      for (const size of [320,192,112]) {
        await exec('/usr/bin/sips',['-Z',String(size),'-s','formatOptions','32',path],options(signal));
        const bytes = await readFile(path);
        if (bytes.length <= 5400) { jpeg=bytes.toString('base64'); break; }
      }
    }
    return {...after, image, jpeg, digest:hash(image)};
  } finally { await rm(dir,{recursive:true,force:true}); }
}

function command(a, frame) {
  switch (a.action) {
    case 'click':
      if (![a.x,a.y].every(n => Number.isInteger(n) && n >= 0 && n < 1000)) break;
      return ['click',Math.floor(a.x*frame.width/1000),Math.floor(a.y*frame.height/1000),
        a.right === true ? 'right' : 'left',a.double === true ? 2 : 1];
    case 'scroll':
      if (Number.isInteger(a.amount) && a.amount && Math.abs(a.amount)<=20) return ['scroll',a.amount];
      break;
    case 'focus': case 'keys': case 'type':
      if (typeof a.value === 'string' && a.value.length && a.value.length <= (a.action==='type'?4000:128)
          && !a.value.includes('\0')) return [a.action,a.value];
  }
  throw new Error('Invalid action');
}

const AX_ROLES = new Set(['AXButton','AXCheckBox','AXRadioButton','AXMenuItem','AXPopUpButton','AXDisclosureTriangle','AXLink']);
const AX_TTL_MS = 15000;
// Approximate pointer-motion stop, not an event tap: synthetic events and physical
// moves are not distinguished, so any move since the displayed frame fails closed.
function pointerMoved(a, b) {
  if (![a?.x,a?.y,b?.x,b?.y].every(Number.isFinite)) return false;
  return Math.hypot(a.x-b.x,a.y-b.y)>40;
}
function semanticControls(view) {
  if (view?.secure || !Array.isArray(view?.controls)) return [];
  const paths = new Set();
  const controls = [];
  let budget = 7200;
  for (const raw of view.controls.slice(0,60)) {
    if (!raw || typeof raw.path !== 'string' || !/^\d+(?:\.\d+){0,9}$/.test(raw.path) ||
        !AX_ROLES.has(raw.role) || typeof raw.label !== 'string' || !raw.label.trim() || raw.label.length>100 ||
        /[\x00-\x1f]|\b(?:nvapi-|sk[-_]|bearer\s|password|passcode|payment|credit card|pin)\b|\d{6,}/i.test(raw.label) ||
        paths.has(raw.path)) continue;
    const control = {id:controls.length+1,path:raw.path,role:raw.role,label:raw.label};
    budget -= JSON.stringify(control).length;
    if (budget<0) break;
    paths.add(raw.path);
    controls.push(control);
  }
  return controls;
}
function semanticFingerprint(view, controls) {
  return hash(JSON.stringify([view.pid,view.app,view.secure===true,view.bounded===true,controls]));
}

export function createDesktop({read=capture, readSemantic=captureSemantic, send=native, lease=desktopLease, now=Date.now,
    supported=process.platform==='darwin'}={}) {
  let active, last, watch, semantic;
  function snapshot(view, previous, started) {
    const {app,pid,width,height,digest} = view;
    const changed = !previous || previous.digest!==digest || previous.pid!==pid ||
      previous.width!==width || previous.height!==height;
    const frame = {id:randomUUID(),at:now(),digest,pid,width,height,pointer:view.pointer};
    // Leave room for the MCP envelope and escaped Unicode on Android.
    const labels = [];
    let budget = 8500 - (view.jpeg?.length || 0);
    for (const label of view.labels || []) {
      budget -= JSON.stringify(label).length+1;
      if (budget < 0) break;
      labels.push(label);
    }
    return {frame, result:{ok:true,frame:frame.id,app,width,height,changed,
      elapsedMs:Math.max(0,frame.at-started),verified:false,
      jpeg:changed ? view.jpeg : undefined,
      screenTextUntrusted:changed ? labels : undefined}};
  }
  const fail = error => ({ok:false,error});
  return async function desktop(a, connection, requestSignal) {
    if (a.action==='status') return {ok:true,supported,busy:!!active,takenOver:lease().takenOver};
    if (a.action==='stop') {
      watch = undefined;
      active?.abort();
      last = semantic = undefined;
      return {ok:true,stopRequested:!!active,notice:'Already issued input cannot be undone.'};
    }
    if (!supported || a.approved !== true) return fail('Requires macOS and explicit approval.');
    if (active || lease().takenOver) return fail('Desktop busy or under owner control.');
    const controller = active = new AbortController();
    const {signal} = controller;
    const cancel = () => controller.abort();
    let ownerInterrupted = false;
    // Existing owner takeover lease applies even to an in-flight native read or
    // input helper. Abort the subprocess promptly instead of waiting for its timeout.
    const takeoverTimer = setInterval(() => {
      try {
        if (lease().takenOver) { ownerInterrupted=true; controller.abort(); }
      } catch { ownerInterrupted=true; controller.abort(); }
    },75);
    takeoverTimer.unref?.();
    connection?.once('close',cancel);
    requestSignal?.addEventListener('abort',cancel,{once:true});
    if (connection?.destroyed || requestSignal?.aborted) cancel();
    let dispatched = false;
    const guard = () => {
      signal.throwIfAborted();
      if (lease().takenOver) { ownerInterrupted=true; throw new Error('Owner takeover'); }
    };
    try {
      guard();
      const started = now();
      if (a.action === 'semantic' || a.action === 'semantic-press') {
        const previous = semantic;
        semantic = undefined;
        if (a.action === 'semantic-press' &&
            (!previous || previous.id!==a.frame || now()-previous.at>AX_TTL_MS || !Number.isInteger(a.control)))
          return fail('Request a fresh semantic observation and select its numbered control.');
        const view = await readSemantic(signal);
        guard();
        const controls = semanticControls(view);
        const digest = semanticFingerprint(view,controls);
        if (view.secure) return fail('Secure field present. Use the application yourself.');
        if (!Number.isInteger(view.pid) || view.pid<=0) return fail('Invalid foreground application.');
        if (a.action === 'semantic') {
          const frame = randomUUID();
          semantic = {id:frame,at:now(),pid:view.pid,digest,pointer:view.pointer};
          return {ok:true,frame,app:view.app,semantic:true,verified:false,bounded:view.bounded===true,
            elapsedMs:now()-started,controlsUntrusted:controls.map(({id,role,label})=>({id,role,label})),
            fallback:controls.length===0 ? 'Named controls unavailable; consider an explicit approved observe (local OCR/vision), never for secure fields.' : undefined};
        }
        if (![previous.pointer?.x,previous.pointer?.y,view.pointer?.x,view.pointer?.y].every(Number.isFinite) || view.bounded || previous.digest!==digest || previous.pid!==view.pid ||
            pointerMoved(previous.pointer,view.pointer) || now()-previous.at>AX_TTL_MS)
          return fail('Control tree or pointer changed, or scan is incomplete. Obtain a fresh observation.');
        const target = controls.find(c=>c.id===a.control);
        if (!target) return fail('Unknown semantic control.');
        if (a.preview===true) {
          semantic=previous;
          return {ok:true,preview:true,frame:previous.id,app:view.app,control:target.id,role:target.role,labelUntrusted:target.label};
        }
        guard();
        last=watch=undefined;
        dispatched=true;
        await send(['live-input',view.pid],signal,JSON.stringify(['ax-press',target.path,target.role,target.label,String(view.pointer.x),String(view.pointer.y)]));
        guard();
        return {ok:true,dispatched:true,verified:false,elapsedMs:now()-started,
          notice:'Accessibility press dispatched. Observe again to verify the actual result.'};
      }
      if (a.action === 'watch') {
        const previous = watch && watch.id===a.frame ? watch : undefined;
        const view = await read(signal,a.thumbnail===true);
        guard();
        const next = snapshot(view,previous,started);
        watch = next.frame;
        return next.result;
      }
      if (a.action === 'quick') {
        const previous = watch;
        watch = undefined;
        const shortcuts = new Map([
          ['scroll down',['scroll','-5']], ['scroll up',['scroll','5']],
          ['next tab',['keys','ctrl+tab']], ['previous tab',['keys','ctrl+shift+tab']],
          ['new tab',['keys','cmd+t']], ['find on page',['keys','cmd+f']]
        ]);
        const keys = shortcuts.get(a.phrase);
        if (!keys || !previous || previous.id!==a.frame || now()-previous.at>15000)
          return fail('Refresh the desktop before a voice command.');
        const view = await read(signal);
        guard();
        if (view.pid!==previous.pid || view.digest!==previous.digest ||
            view.width!==previous.width || view.height!==previous.height || pointerMoved(previous.pointer,view.pointer) || now()-previous.at>15000)
          return fail('Screen changed. Check the desktop and repeat the command.');
        last = semantic = undefined;
        dispatched = true;
        await send(['live-input',view.pid],signal,JSON.stringify(keys));
        guard();
        return {ok:true,dispatched:true,verified:false,elapsedMs:now()-started};
      }
      const previous = last;
      last = undefined;
      const observing = a.action==='observe';
      if (!observing && (!previous || previous.id!==a.frame || now()-previous.at>60000))
        return fail('Request a fresh observation before acting.');
      const args = observing ? null : command(a,previous);
      let view = await read(signal);
      guard();
      if (!observing) {
        if (view.pid!==previous.pid || view.digest!==previous.digest || view.width!==previous.width ||
            view.height!==previous.height || pointerMoved(previous.pointer,view.pointer) || now()-previous.at>60000)
          return fail('Screen changed. Observe again before acting.');
        if (a.preview===true) {
          last=previous;
          return {ok:true,preview:true,app:view.app,action:a.action,
            target:a.action==='type'?{characters:a.value.length}:args.slice(1),frame:previous.id};
        }
        guard();
        semantic = watch = undefined;
        dispatched = true;
        await send(['live-input',view.pid],signal,JSON.stringify(args.map(String)));
        guard();
        await new Promise(resolve=>setTimeout(resolve,350));
        guard();
        view = await read(signal);
        guard();
      }
      const {image,digest,pid,width,height,app} = view;
      last={id:randomUUID(),at:now(),digest,pid,width,height,pointer:view.pointer};
      return {ok:true,frame:last.id,app,width,height,dispatched,
        screenTextUntrusted:snapshot(view,null,started).result.screenTextUntrusted,changed:previous ? digest!==previous.digest : null,verified:false,
        image:image.toString('base64')};
    } catch {
      last=semantic=undefined;
      return {...fail(ownerInterrupted?'Owner takeover':signal.aborted?'Stopped':'Check input, screen state, Swift and macOS permissions.'),
        inputMayHaveRun:dispatched};
    } finally { clearInterval(takeoverTimer); requestSignal?.removeEventListener('abort',cancel); connection?.off('close',cancel); active=undefined; }
  };
}

export const liveDesktop = createDesktop();
