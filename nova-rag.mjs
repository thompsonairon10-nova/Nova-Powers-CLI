// Adaptive Intelligence Engine — Phase A retrieval (owner 2026-12-14).
// Hybrid RAG: BM25 exact search over chunked Obsidian vault + skills +
// shared memory + experience log, fused with SisterMind fuzzy recall
// (Reciprocal Rank Fusion). Pure JS — no downloads, no API calls.
// The index lives on this Mac only; the phone asks through the link.
// Credentials are hard-excluded: secret-bearing files are never chunked.
import { readFileSync, readdirSync, statSync, existsSync, appendFileSync, mkdirSync } from 'node:fs';
import { join, dirname, basename, relative } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { SisterMind } from './nova-mind.mjs';
import { SisterTools } from './nova-tools.mjs';

const HOME = homedir();
const CLI_DIR = dirname(fileURLToPath(import.meta.url));
const STORE = join(HOME, '.nova-cli');
const VAULT = join(HOME, 'NovaVault');
const EXPERIENCE_FILE = join(STORE, 'memory', 'experience.jsonl');

const EXCLUDE_NAMES = new Set(['.env', 'vault.json', 'config.json', 'nova-link-ledger.json', '.vault-key', 'term-token.txt']);
const EXCLUDE_DIRS = new Set(['.obsidian', '.git', 'node_modules', 'account-archives']);
const MAX_CHUNK = 1600;

function excludedFile(file) {
  const b = basename(file).toLowerCase();
  return EXCLUDE_NAMES.has(b) || b.endsWith('.env');
}

function redact(s) {
  const t = String(s || '');
  try { return SisterTools._redact(t); } catch { return t.replace(/sk-or-v1-[0-9a-f]{8,}/gi, '[redacted]').replace(/sk_[A-Za-z0-9]{8,}/g, '[redacted]'); }
}

function tokenize(text) {
  return String(text || '').toLowerCase().match(/[a-z0-9_]{2,}/g) || [];
}

function chunkMarkdown(text, source) {
  const chunks = [];
  let title = basename(source);
  let buf = '';
  const flush = () => {
    const t = buf.trim();
    if (t.length >= 40) chunks.push({ source, title, text: t });
    buf = '';
  };
  for (const line of String(text || '').split('\n')) {
    const h = line.match(/^(#{1,4})\s+(.+)/);
    if (h && buf.trim().length >= 40) { flush(); title = h[2].trim(); }
    else if (h) { title = h[2].trim(); }
    buf += line + '\n';
    if (buf.length > MAX_CHUNK) flush();
  }
  flush();
  return chunks;
}

function walkMd(dir, { recursive = true, maxFiles = 1500, cap = { n: 0 } } = {}, out = []) {
  let entries = [];
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (cap.n >= maxFiles) break;
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (recursive && !EXCLUDE_DIRS.has(e.name)) walkMd(p, { recursive, maxFiles, cap }, out);
    } else if (e.isFile() && e.name.toLowerCase().endsWith('.md') && !excludedFile(p)) {
      out.push(p); cap.n++;
    }
  }
  return out;
}

function relSource(p) {
  return relative(HOME, p);
}

function buildCorpus() {
  const chunks = [];
  const files = [];
  const addFile = (p) => {
    files.push(p);
    let text = '';
    try { text = readFileSync(p, 'utf8'); } catch { return; }
    if (!text.trim()) return;
    for (const c of chunkMarkdown(text, relSource(p))) chunks.push(c);
  };
  for (const f of walkMd(join(VAULT, 'Nova'))) addFile(f);
  for (const f of walkMd(join(VAULT, 'Powers'))) addFile(f);
  for (const f of walkMd(join(VAULT, 'repos'))) addFile(f);
  for (const f of walkMd(VAULT, { recursive: false })) addFile(f);
  for (const f of walkMd(join(HOME, 'skills'), { recursive: false })) addFile(f);
  for (const f of walkMd(join(STORE, 'memory', 'notes'))) addFile(f);
  const soul = join(CLI_DIR, 'SOUL.md');
  if (existsSync(soul)) addFile(soul);
  // Semantic memory: one chunk per fact.
  try {
    const facts = JSON.parse(readFileSync(join(STORE, 'memory', 'facts.json'), 'utf8'));
    for (const [k, v] of Object.entries(facts)) {
      const val = v && typeof v.value === 'string' ? v.value : JSON.stringify(v?.value ?? v ?? '');
      const tags = v?.tags ? ' ' + v.tags.join(' ') : '';
      chunks.push({ source: '.nova-cli/memory/facts.json', title: k, text: `${k}: ${val}${tags}` });
    }
  } catch {}
  // Experience memory: one chunk per record (successes + failures).
  try {
    for (const line of readFileSync(EXPERIENCE_FILE, 'utf8').split('\n').filter(Boolean)) {
      try {
        const r = JSON.parse(line);
        chunks.push({
          source: '.nova-cli/memory/experience.jsonl',
          title: `${r.outcome || 'experience'} · ${String(r.task || '').slice(0, 80)}`,
          text: `outcome=${r.outcome || ''} task=${r.task || ''} method=${r.method || ''} evidence=${r.evidence || ''} lesson=${r.lesson || ''}`,
        });
      } catch {}
    }
  } catch {}
  // BM25 index.
  const df = new Map();
  let total = 0;
  for (const c of chunks) {
    c.tokens = tokenize(c.text + ' ' + c.title);
    c.dl = c.tokens.length;
    total += c.dl;
    for (const t of new Set(c.tokens)) df.set(t, (df.get(t) || 0) + 1);
  }
  return { chunks, df, avgdl: chunks.length ? total / chunks.length : 0, files: files.length };
}

function corpusSig() {
  let sig = '';
  const dirs = [join(VAULT, 'Nova'), join(VAULT, 'Powers'), join(VAULT, 'repos'), VAULT, join(HOME, 'skills'), join(STORE, 'memory', 'notes')];
  let count = 0, sizeSum = 0, mtMax = 0;
  const statWalk = (dir, recursive) => {
    let entries = [];
    try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      const p = join(dir, e.name);
      if (e.isDirectory()) { if (recursive && !EXCLUDE_DIRS.has(e.name)) statWalk(p, recursive); }
      else if (e.name.toLowerCase().endsWith('.md')) {
        count++;
        try { const st = statSync(p); sizeSum += st.size; mtMax = Math.max(mtMax, Math.floor(st.mtimeMs)); } catch {}
      }
    }
  };
  for (const d of dirs) statWalk(d, true);
  for (const extra of [join(CLI_DIR, 'SOUL.md'), join(STORE, 'memory', 'facts.json'), EXPERIENCE_FILE]) {
    try { const st = statSync(extra); count++; sizeSum += st.size; mtMax = Math.max(mtMax, Math.floor(st.mtimeMs)); } catch {}
  }
  sig = `${count}:${sizeSum}:${mtMax}`;
  return sig;
}

let CACHE = null;
function ensureCorpus() {
  const sig = corpusSig();
  if (!CACHE || CACHE.sig !== sig) CACHE = { sig, ...buildCorpus() };
  return CACHE;
}

function bm25Rank(query, corpus, topN) {
  const q = [...new Set(tokenize(query))];
  const { chunks, df, avgdl } = corpus;
  const N = chunks.length;
  if (!N || !q.length) return [];
  const k1 = 1.5, b = 0.75;
  const scored = [];
  for (let i = 0; i < N; i++) {
    const c = chunks[i];
    let score = 0;
    for (const t of q) {
      const freq = c.tokens ? c.tokens.filter((x) => x === t).length : 0;
      if (!freq) continue;
      const idf = Math.log(1 + (N - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));
      const denom = freq + k1 * (1 - b + b * (avgdl ? c.dl / avgdl : 1));
      score += idf * (freq * (k1 + 1)) / denom;
    }
    if (score > 0) scored.push({ i, score });
  }
  scored.sort((a, z) => z.score - a.score);
  return scored.slice(0, topN);
}

function snippetFor(text, query) {
  const flat = String(text || '').replace(/\s+/g, ' ').trim();
  const terms = tokenize(query);
  const low = flat.toLowerCase();
  let at = -1;
  for (const t of terms) { const i = low.indexOf(t); if (i >= 0 && (at === -1 || i < at)) at = i; }
  if (at === -1) return redact(flat.slice(0, 300));
  const a = Math.max(0, at - 110), z = Math.min(flat.length, at + 220);
  return redact((a > 0 ? '…' : '') + flat.slice(a, z) + (z < flat.length ? '…' : ''));
}

/** Append a verified/unverified experience record (Execute→Verify→Learn). */
export function logExperience(rec = {}) {
  const row = {
    ts: new Date().toISOString(),
    source: String(rec.source || 'pc'),
    task: String(rec.task || '').slice(0, 300),
    outcome: ['verified', 'failed', 'blocked', 'unverified'].includes(rec.outcome) ? rec.outcome : 'unverified',
    method: String(rec.method || '').slice(0, 200),
    evidence: String(rec.evidence || '').slice(0, 600),
    lesson: String(rec.lesson || '').slice(0, 400),
  };
  try {
    mkdirSync(dirname(EXPERIENCE_FILE), { recursive: true });
    appendFileSync(EXPERIENCE_FILE, JSON.stringify(row) + '\n', 'utf8');
  } catch (e) { return { ok: false, error: String(e?.message || e).slice(0, 200) }; }
  CACHE = null; // experience is corpus — next search rebuilds
  return { ok: true, output: `Experience logged (${row.outcome}).` };
}

/** Hybrid search: BM25 exact + SisterMind fuzzy recall, RRF-fused. */
export function searchHybrid(query, { limit = 8 } = {}) {
  const q = String(query || '').trim();
  if (!q) return { ok: false, error: 'search needs a query.', hits: [] };
  const corpus = ensureCorpus();
  const fused = new Map();
  const addHit = (key, hit, rank, weight) => {
    const cur = fused.get(key);
    const score = weight / (60 + rank + 1);
    if (cur) cur.score += score;
    else fused.set(key, { ...hit, score });
  };
  bm25Rank(q, corpus, 30).forEach((r, rank) => {
    const c = corpus.chunks[r.i];
    addHit(`${c.source}::${c.title}`, { source: c.source, title: c.title, snippet: snippetFor(c.text, q) }, rank, 1.0);
  });
  try {
    const rec = SisterMind.search(q, { limit: 20 });
    if (rec && rec.ok) {
      (rec.hits || []).forEach((h, rank) => {
        const title = h.kind === 'fact' ? h.key : (h.title || h.id || h.kind);
        const snippet = h.kind === 'fact'
          ? String(typeof h.value === 'string' ? h.value : JSON.stringify(h.value || '')).slice(0, 300)
          : h.kind === 'session' ? `session ${h.startedISO || ''} · ${((h.topics || []).join(', '))}`
          : `${h.url || ''} ${h.id || ''}`.trim();
        addHit(`recall:${h.kind}::${title}`, { source: `memory·${h.kind}`, title: String(title), snippet: redact(snippet) }, rank, 0.8);
      });
    }
  } catch {}
  const hits = [...fused.values()]
    .sort((a, z) => z.score - a.score)
    .slice(0, Math.max(1, Number(limit) || 8))
    .map((h) => ({ source: h.source, title: h.title, snippet: h.snippet, score: Number(h.score.toFixed(4)) }));
  return { ok: true, count: hits.length, hits };
}

export function hybridText(query, opts = {}) {
  const r = searchHybrid(query, opts);
  if (!r.ok) return r;
  if (!r.hits.length) return { ok: true, output: `No matching knowledge for "${query}".` };
  return { ok: true, output: r.hits.map((h) => `- [${h.source}] ${h.title}: ${h.snippet}`).join('\n') };
}

export function ragStats() {
  const c = ensureCorpus();
  return { chunks: c.chunks.length, files: c.files };
}
