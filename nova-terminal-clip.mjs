// Computer CLI Powers terminal-chat clips.
// A folder, zip, or large paragraph becomes a short clip card.
// Full clip text stays on this Mac so Powers can still read it.
import { execFileSync } from 'node:child_process';
import {
  existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { basename, isAbsolute, join, resolve } from 'node:path';

export const PARAGRAPH_CHARS = 400;
export const PARAGRAPH_LINES = 6;
const PREVIEW_CHARS = 120;
const LIST_CAP = 40;
const KEEP = 40;
const sensitive = /(?:secret|password|passwd|credential|authorization|bearer|api.?key|access.?token|private.?key|-----BEGIN|sk-[\w-]+|gh[pousr]_[\w]+|\.env\b|\.jks\b|\.p12\b|\.pem\b)/i;
const protectedName = /(?:secret|password|credential|\.env\b|\.jks\b|\.p12\b|\.pem\b|\.key\b|keychain|keystore)/i;

function storeDir(store = process.env.NOVA_STORE || join(homedir(), '.nova-cli')) {
  return join(store, 'terminal-clips');
}

function clipPath(id, store) {
  return join(storeDir(store), `${id}.json`);
}

function newId() {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function safePreview(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (sensitive.test(clean)) return 'protected text';
  return clean.length > PREVIEW_CHARS ? `${clean.slice(0, PREVIEW_CHARS - 1)}…` : clean;
}

export function unquotePath(raw) {
  let text = String(raw || '').trim();
  if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) {
    text = text.slice(1, -1);
  }
  if (text.startsWith('file://')) {
    try { text = decodeURIComponent(new URL(text).pathname); } catch { /* keep the raw path */ }
  }
  return text.replace(/\\ /g, ' ').replace(/\\([()&])/g, '$1');
}

function looksLikePath(text) {
  const value = unquotePath(text);
  if (!value || value.includes('\n')) return false;
  if (value.startsWith('/') || value.startsWith('~/') || value === '~' || value.startsWith('./') || value.startsWith('../')) return true;
  if (/\.zip$/i.test(value) && !/\s/.test(value)) return true;
  return value.includes('/') && !value.includes('://');
}

function resolvePath(text, cwd) {
  const value = unquotePath(text);
  if (value === '~') return homedir();
  if (value.startsWith('~/')) return join(homedir(), value.slice(2));
  return isAbsolute(value) ? value : resolve(cwd || process.cwd(), value);
}

function listFolder(dir) {
  const names = readdirSync(dir).filter(name => !protectedName.test(name)).sort();
  return {
    count: names.length,
    names: names.slice(0, LIST_CAP),
    hidden: Math.max(0, names.length - LIST_CAP),
  };
}

function listZip(file) {
  try {
    const out = execFileSync('unzip', ['-Z1', file], { encoding: 'utf8', timeout: 8000, maxBuffer: 2_000_000 });
    const names = out.split('\n').map(line => line.trim()).filter(name => name && !protectedName.test(name));
    return {
      count: names.length,
      names: names.slice(0, LIST_CAP),
      hidden: Math.max(0, names.length - LIST_CAP),
    };
  } catch {
    return { count: 0, names: [], hidden: 0, error: 'zip listing unavailable' };
  }
}

function writeClip(clip, store) {
  const dir = storeDir(store);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  writeFileSync(clipPath(clip.id, store), JSON.stringify(clip, null, 2) + '\n', { mode: 0o600 });
  const ranked = readdirSync(dir).filter(name => name.endsWith('.json')).map(name => {
    try { return { name, mtime: statSync(join(dir, name)).mtimeMs }; } catch { return { name, mtime: 0 }; }
  }).sort((a, b) => a.mtime - b.mtime);
  for (const item of ranked.slice(0, Math.max(0, ranked.length - KEEP))) {
    try { unlinkSync(join(dir, item.name)); } catch { /* ignore */ }
  }
  return clip;
}

export function readClip(id, store) {
  const clean = String(id || '').trim();
  if (!/^c[a-z0-9]+$/i.test(clean)) return null;
  const file = clipPath(clean, store);
  if (!existsSync(file)) return null;
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; }
}

export function listClips(store) {
  const dir = storeDir(store);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(name => name.endsWith('.json')).map(name => {
    try { return JSON.parse(readFileSync(join(dir, name), 'utf8')); } catch { return null; }
  }).filter(Boolean).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}

export function classifyTerminalClip(input, { cwd = process.cwd() } = {}) {
  const text = String(input || '').replace(/\r\n/g, '\n').trim();
  if (!text) return null;
  // Absolute Mac paths start with /. Check a live folder or zip before slash commands.
  if (looksLikePath(text)) {
    const path = resolvePath(text, cwd);
    try {
      const st = statSync(path);
      if (st.isDirectory()) {
        const listing = listFolder(path);
        return {
          kind: 'folder',
          name: basename(path) || path,
          path,
          bytes: 0,
          count: listing.count,
          names: listing.names,
          hidden: listing.hidden,
          body: [`Folder: ${path}`, `Items: ${listing.count}`, ...listing.names.map(name => `- ${name}`), listing.hidden ? `… ${listing.hidden} more` : ''].filter(Boolean).join('\n'),
        };
      }
      if (st.isFile() && /\.zip$/i.test(path)) {
        const listing = listZip(path);
        return {
          kind: 'zip',
          name: basename(path),
          path,
          bytes: st.size,
          count: listing.count,
          names: listing.names,
          hidden: listing.hidden,
          body: [`Zip: ${path}`, `Size: ${st.size} bytes`, `Entries: ${listing.count}`, ...listing.names.map(name => `- ${name}`), listing.hidden ? `… ${listing.hidden} more` : '', listing.error || ''].filter(Boolean).join('\n'),
        };
      }
    } catch { /* not a live folder or zip */ }
  }
  if (text.startsWith('/')) return null;
  const lines = text.split('\n');
  if (text.length >= PARAGRAPH_CHARS || lines.length >= PARAGRAPH_LINES) {
    return {
      kind: 'paragraph',
      name: 'paragraph',
      path: '',
      bytes: Buffer.byteLength(text),
      count: lines.length,
      names: [],
      hidden: 0,
      preview: safePreview(text),
      body: sensitive.test(text) ? '' : text,
      protected: sensitive.test(text),
    };
  }
  return null;
}

export function saveTerminalClip(draft, store) {
  if (!draft) return null;
  const clip = {
    id: newId(),
    createdAt: new Date().toISOString(),
    ...draft,
  };
  if (clip.protected) clip.body = '';
  return writeClip(clip, store);
}

export function clipCard(clip) {
  if (!clip) return '';
  const bits = [clip.kind === 'paragraph' ? 'Folded paragraph' : `Clip · ${clip.kind}`];
  if (clip.kind === 'folder') bits.push(clip.name, `${clip.count} items`);
  else if (clip.kind === 'zip') bits.push(clip.name, `${clip.bytes} bytes`, `${clip.count} entries`);
  else bits.push(`${clip.count} lines`, `${clip.bytes} chars`);
  bits.push(`/clip open ${clip.id}`);
  const preview = clip.kind === 'paragraph' ? clip.preview : (clip.names || []).slice(0, 3).join(', ');
  return preview ? `📎 ${bits.join(' · ')}\n${preview}` : `📎 ${bits.join(' · ')}`;
}

export function clipPrompt(clip, original) {
  if (!clip) return String(original || '');
  if (clip.kind === 'paragraph') {
    const body = clip.protected ? String(original || '') : (clip.body || String(original || ''));
    return `Terminal clip ${clip.id} (paragraph, ${clip.count} lines). Read the paragraph below and do what it asks.\n\n${body}`;
  }
  return `Terminal clip ${clip.id} (${clip.kind}): ${clip.path}\n${clip.body}\n\nUse this ${clip.kind} clip. Do not dump the whole ${clip.kind} back into the terminal chat.`;
}

export function shouldFoldParagraph(text) {
  const value = String(text || '').replace(/\r\n/g, '\n').trim();
  if (!value || value.startsWith('/')) return false;
  return value.length >= PARAGRAPH_CHARS || value.split('\n').length >= PARAGRAPH_LINES;
}

export function clipAnswer(reply, store) {
  const text = String(reply || '');
  if (!shouldFoldParagraph(text)) return { clipped: false, text, clip: null };
  const lines = text.replace(/\r\n/g, '\n').trim().split('\n');
  const draft = {
    kind: 'paragraph',
    name: 'Powers reply',
    path: '',
    bytes: Buffer.byteLength(text),
    count: lines.length,
    names: [],
    hidden: 0,
    preview: safePreview(text),
    body: sensitive.test(text) ? '' : text,
    protected: sensitive.test(text),
  };
  const clip = saveTerminalClip(draft, store);
  return { clipped: true, text: clipCard(clip), clip };
}

export function formatClipOpen(clip) {
  if (!clip) return 'No clip with that id.';
  if (clip.protected) return `Clip ${clip.id} holds protected text and stays closed.`;
  return [`Clip ${clip.id} · ${clip.kind}`, clip.body || clip.preview || ''].filter(Boolean).join('\n');
}

export function handleClipCommand(rest, store) {
  const parts = String(rest || '').trim().split(/\s+/).filter(Boolean);
  const action = (parts[0] || 'list').toLowerCase();
  if (action === 'list' || action === '') {
    const clips = listClips(store).slice(0, 12);
    if (!clips.length) return 'No terminal clips yet.';
    return clips.map(clip => clipCard(clip).split('\n')[0]).join('\n');
  }
  if (action === 'open') return formatClipOpen(readClip(parts[1], store));
  return 'Use /clip list or /clip open <id>.';
}
