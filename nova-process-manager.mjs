import { spawn, spawnSync } from 'node:child_process';
import { appendFileSync, chmodSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

const LOGS = join(homedir(), '.nova-cli', 'process-logs');
const active = new Map();
const MAX_LOG = 8 * 1024 * 1024;
const safeText = value => String(value ?? '').replace(/(Bearer\s+)[A-Za-z0-9._\-~+/=]+/gi, '$1[redacted]')
  .replace(/(sk-[A-Za-z0-9]{8,})/g, '[redacted-key]')
  .replace(/((?:api[_-]?key|token|secret|password)\s*[:=]\s*)([^\s"'`]+)/gi, '$1[redacted]');

function logLine(record, stream, chunk) {
  const text = safeText(chunk.toString('utf8'));
  let row = `[${new Date().toISOString()}] ${stream} ${text}`;
  if (Buffer.byteLength(row) > MAX_LOG) row = `[older output truncated]\n${row.slice(-Math.floor(MAX_LOG / 2))}`;
  try {
    mkdirSync(LOGS, { recursive:true, mode:0o700 });
    try { chmodSync(LOGS, 0o700); } catch {}
    const size = existsSync(record.logPath) ? statSync(record.logPath).size : 0;
    if (size + Buffer.byteLength(row) > MAX_LOG) writeFileSync(record.logPath, '[older output truncated]\n', { encoding:'utf8', mode:0o600 });
    appendFileSync(record.logPath, row, { encoding:'utf8', mode:0o600 });
    try { chmodSync(record.logPath, 0o600); } catch {}
  } catch {}
  record.tail = (record.tail + row).slice(-24000);
  if (/EADDRINUSE|address already in use|only one usage of each socket address/i.test(text)) record.portConflict = true;
}

export const NovaProcesses = {
  start({ name = '', command = '', args = [], cwd = process.cwd(), env = {} } = {}) {
    const exe = String(command || '').trim();
    const label = String(name || exe).trim().slice(0, 100);
    if (!exe || !label) return { ok:false, error:'Provide a process name and executable.' };
    if (!Array.isArray(args) || args.length > 100 || args.some(v => String(v).length > 2000)) return { ok:false, error:'Process arguments are invalid or too long.' };
    const id = randomUUID();
    mkdirSync(LOGS, { recursive:true, mode:0o700 });
    try { chmodSync(LOGS, 0o700); } catch {}
    const logPath = join(LOGS, `${id}.log`);
    const safeEnv = { ...process.env };
    if (env && typeof env === 'object' && !Array.isArray(env)) for (const [key, value] of Object.entries(env)) {
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) && value !== null) safeEnv[key] = String(value);
    }
    const record = { id, name:label, command:exe, args:args.map(String), cwd:resolve(cwd), logPath, tail:'', status:'starting', startedAt:new Date().toISOString(), exitCode:null, portConflict:false, child:null };
    try {
      const child = spawn(exe, record.args, { cwd:record.cwd, env:safeEnv, shell:false, windowsHide:true, detached:process.platform !== 'win32', stdio:['ignore','pipe','pipe'] });
      record.child = child;
      child.stdout?.on('data', chunk => logLine(record,'stdout',chunk));
      child.stderr?.on('data', chunk => logLine(record,'stderr',chunk));
      child.once('spawn', () => { if (record.status === 'starting') record.status='running'; });
      child.once('error', error => { record.status='failed'; record.error=safeText(error.message || String(error)); });
      child.once('exit', (code, signal) => { record.exitCode=code; record.signal=signal || null; record.status=record.status==='stopping'?'stopped':(code===0?'exited':'failed'); record.endedAt=new Date().toISOString(); record.child=null; });
      active.set(id, record);
      return this.status(id);
    } catch (error) { return { ok:false, error:safeText(error?.message || String(error)) }; }
  },
  stop(id, { force = false } = {}) {
    const record=active.get(String(id||''));
    if (!record) return { ok:false, error:'No managed process has that id.' };
    if (!record.child || record.child.exitCode !== null) return this.status(record.id);
    record.status='stopping';
    try {
      if (process.platform === 'win32') {
        const result = spawnSync('taskkill', ['/PID', String(record.child.pid), '/T', ...(force ? ['/F'] : [])], { windowsHide:true, timeout:5000, encoding:'utf8' });
        if (result.error || (result.status !== 0 && !/not found|no running instance/i.test(`${result.stdout}\n${result.stderr}`))) throw result.error || new Error(result.stderr || 'taskkill failed');
      } else process.kill(-record.child.pid, force ? 'SIGKILL' : 'SIGTERM');
    }
    catch(error) { record.status='running'; return { ok:false, error:safeText(error?.message || String(error)) }; }
    if (!force) { const child=record.child; const timer=setTimeout(()=>{ if(record.child===child&&child.exitCode===null)try{ if(process.platform==='win32') spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,timeout:5000}); else process.kill(-child.pid,'SIGKILL'); }catch{} },5000); timer.unref?.(); }
    return { ok:true, id:record.id, name:record.name, status:'stopping' };
  },
  status(id = '') {
    const rows=id?[active.get(String(id))].filter(Boolean):[...active.values()];
    return { ok:true, processes:rows.map(r=>({ id:r.id,name:r.name,command:r.command,args:r.args,cwd:r.cwd,status:r.status,startedAt:r.startedAt,endedAt:r.endedAt||null,exitCode:r.exitCode,portConflict:r.portConflict,error:r.error||null,logPath:r.logPath })) };
  },
  logs(id, { maxChars = 12000 } = {}) {
    const record=active.get(String(id||''));
    if (!record) return { ok:false, error:'No managed process has that id.' };
    let output=record.tail;
    try { output=readFileSync(record.logPath,'utf8').slice(-Math.max(1000,Math.min(40000,Number(maxChars)||12000))); } catch {}
    return { ok:true,id:record.id,name:record.name,status:record.status,portConflict:record.portConflict,logPath:record.logPath,output:safeText(output) };
  },
};
