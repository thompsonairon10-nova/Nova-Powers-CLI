import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const run=promisify(execFile);
const bundles=new Map(Object.entries({
 'calculator':'com.apple.calculator','system settings':'com.apple.systempreferences',
 'settings':'com.apple.systempreferences','system preferences':'com.apple.systempreferences',
 'browser':'com.apple.Safari','safari':'com.apple.Safari','google chrome':'com.google.Chrome',
 'chrome':'com.google.Chrome','firefox':'org.mozilla.firefox','brave browser':'com.brave.Browser',
 'microsoft edge':'com.microsoft.edgemac','notes':'com.apple.Notes','finder':'com.apple.finder',
 'mail':'com.apple.mail','calendar':'com.apple.iCal','music':'com.apple.Music',
 'photos':'com.apple.Photos','terminal':'com.apple.Terminal'
}));
export async function launchGui(act,signal,dispatch=run){
 const name=String(act.app??act.name??act.target??'').trim().replace(/\.app$/i,'');
 const bundle=bundles.get(name.toLowerCase());
 if(!bundle||[act.args,act.arguments,act.cmd,act.command,act.url].some(v=>v!=null&&(!Array.isArray(v)||v.length)))return {ok:false,error:'Specify one supported Mac GUI app without arguments.'};
 if(signal?.aborted)return {ok:false,error:'Cancelled before launch.'};
 try{await dispatch('/usr/bin/open',['-b',bundle],{timeout:8000,signal});return {ok:true,app:name,bundle,verified:false,summary:'Launch requested. Verify the foreground window.'}}
 catch{return {ok:false,app:name,error:'macOS could not open the requested app.'}}
}
