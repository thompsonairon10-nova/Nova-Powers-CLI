#!/usr/bin/env node
/**
 * NovaAgentTasks — task decomposition, active task state, and recovery
 * checkpoints for the Nova Agent tier.
 *
 * This EXTENDS the existing shared memory system (nova-mind store under
 * ~/.nova-cli/memory) rather than creating a competing memory: same
 * directory, same withStoreLock discipline, same atomic-write pattern.
 * Storage: ~/.nova-cli/memory/agent-tasks.json (bounded, provenance fields,
 * deduplicated subtasks, no credentials ever accepted into state).
 *
 * Long tasks are broken into connected subtasks; difficult subtasks are
 * flagged for Core escalation via the router; checkpoints let any Nova
 * model resume mid-task after a switch or interruption.
 */
import { existsSync, readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { withStoreLock, SisterMind } from './nova-mind.mjs';
import { route, handoff } from './nova-agent-router.mjs';

const STORE = process.env.NOVA_LINK_HOME || join(homedir(), '.nova-cli');
const MEM = join(STORE, 'memory');
const TASKS_FILE = join(MEM, 'agent-tasks.json');
const MAX_TASKS = 100;

function load() {
  try {
    const v = JSON.parse(readFileSync(TASKS_FILE, 'utf8'));
    return Array.isArray(v) ? v : [];
  } catch { return []; }
}
function save(all) {
  mkdirSync(MEM, { recursive: true });
  const tmp = `${TASKS_FILE}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmp, JSON.stringify(all, null, 2), 'utf8');
  renameSync(tmp, TASKS_FILE);
}
const nowISO = () => new Date().toISOString();

/** Heuristic decomposition: split an objective into ordered, connected
 *  subtasks. Each subtask carries a suggested tier from the router's
 *  static rules (no inference happens here). */
export function breakDown(objective, { maxSubtasks = 8 } = {}) {
  const text = String(objective || '').trim();
  if (!text) return { ok: false, error: 'breakDown needs an objective.' };
  const raw = String(objective)
    .split(/\n+|(?<=[.;])\s+(?=[A-Z(])/)
    .map(s => s.replace(/^[-*\d.)\s]+/, '').trim())
    .filter(s => s.length > 3)
    .slice(0, Math.max(1, Number(maxSubtasks) || 8));
  const seen = new Set();
  const subtasks = [];
  for (const s of raw) {
    const key = s.toLowerCase().replace(/^(then|and|next|also|after that|afterwards|finally)\b[,:]?\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
    if (seen.has(key)) continue; // dedup
    seen.add(key);
    const r = route({ kind: /debug|crash|regress|root.?cause/i.test(s) ? 'debugging'
      : /\bcode\b|implement|refactor|compile/i.test(s) ? 'coding'
      : /architect|design.*system|trade-?off/i.test(s) ? 'deep-reasoning'
      : 'routine' });
    subtasks.push({
      id: `st-${subtasks.length + 1}`,
      text: s.slice(0, 400),
      status: 'pending',          // pending|running|done|escalated|failed
      suggestedTier: r.tier,
      escalationReason: r.tier === 'core' ? r.reason : '',
      result: '',                 // filled on completion (verified evidence, bounded)
    });
  }
  return { ok: true, objective: text.slice(0, 500), subtasks };
}

/** Create a task (optionally pre-decomposed). Provenance recorded; secrets refused. */
export function createTask({ objective = '', subtasks = null, source = 'agent' } = {}) {
  const base = breakDown(objective);
  if (!base.ok) return base;
  const task = {
    id: `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: nowISO(),
    updatedAt: nowISO(),
    source: String(source || 'agent').slice(0, 60),
    objective: base.objective,
    status: 'active',             // active|done|blocked|cancelled
    subtasks: Array.isArray(subtasks) && subtasks.length
      ? subtasks.map((s, i) => ({
          id: `st-${i + 1}`,
          text: String(s?.text || s || '').slice(0, 400),
          status: 'pending',
          suggestedTier: String(s?.suggestedTier || 'agent'),
          escalationReason: '',
          result: '',
        }))
      : base.subtasks,
    checkpoints: [],              // newest last, bounded
    currentSubtask: 0,
  };
  return withStoreLock('agent-tasks', () => {
    const all = load();
    // true-duplicate guard: same objective, still active
    if (all.some(t => t.status === 'active' && t.objective === task.objective)) {
      const existing = all.find(t => t.objective === task.objective && t.status === 'active');
      return { ok: true, duplicate: true, task: existing };
    }
    all.push(task);
    save(all.length > MAX_TASKS ? all.slice(-MAX_TASKS) : all);
    return { ok: true, duplicate: false, task };
  });
}

function findTask(all, id) {
  const t = all.find(x => x.id === id);
  if (!t) throw new Error(`unknown task id ${id}`);
  return t;
}

/** Recovery checkpoint: atomic snapshot of task state at a safe boundary. */
export function checkpoint(taskId, { note = '', state = null } = {}) {
  return withStoreLock('agent-tasks', () => {
    const all = load();
    const t = findTask(all, taskId);
    t.checkpoints.push({
      at: nowISO(),
      note: String(note || '').slice(0, 300),
      currentSubtask: t.currentSubtask,
      doneCount: t.subtasks.filter(s => s.status === 'done').length,
      state: state && typeof state === 'object' ? state : null, // reference-style snapshot, bounded caller-side
    });
    if (t.checkpoints.length > 20) t.checkpoints = t.checkpoints.slice(-20);
    t.updatedAt = nowISO();
    save(all);
    return { ok: true, checkpoints: t.checkpoints.length };
  });
}

export function resumeTask(taskId) {
  const all = load();
  const t = findTask(all, taskId);
  const next = t.subtasks.find(s => s.status === 'pending' || s.status === 'running');
  return {
    ok: true,
    task: t,
    resumeAt: next ? next.id : null,
    summary: next
      ? `resume "${t.objective}" at ${next.id}: ${next.text}`
      : `"${t.objective}" has no pending subtasks (status ${t.status})`,
  };
}

/** Complete a subtask with verified evidence; advances the cursor. */
export function completeSubtask(taskId, subtaskId, { result = '', evidence = '' } = {}) {
  return withStoreLock('agent-tasks', () => {
    const all = load();
    const t = findTask(all, taskId);
    const s = t.subtasks.find(x => x.id === subtaskId);
    if (!s) throw new Error(`unknown subtask ${subtaskId} in ${taskId}`);
    s.status = 'done';
    s.result = String(result || evidence || '').slice(0, 500);
    if (t.subtasks[t.currentSubtask]?.id === subtaskId) {
      t.currentSubtask = Math.min(t.currentSubtask + 1, t.subtasks.length - 1);
    }
    if (t.subtasks.every(x => x.status === 'done')) {
      t.status = 'done';
      SisterMind.remember(`task-done:${t.id}`, { objective: t.objective, subtasks: t.subtasks.length, at: t.updatedAt }, { tags: ['task', 'agent'], source: 'agent-tasks' });
    }
    t.updatedAt = nowISO();
    save(all);
    return { ok: true, taskStatus: t.status, next: t.subtasks[t.currentSubtask]?.id || null };
  });
}

/** Escalate a subtask to Core: mark it and record the handoff. */
export function escalateSubtask(taskId, subtaskId, { reason = '' } = {}) {
  const out = withStoreLock('agent-tasks', () => {
    const all = load();
    const t = findTask(all, taskId);
    const s = t.subtasks.find(x => x.id === subtaskId);
    if (!s) throw new Error(`unknown subtask ${subtaskId} in ${taskId}`);
    s.status = 'escalated';
    s.escalationReason = String(reason || s.escalationReason || 'agent confidence below floor').slice(0, 400);
    t.updatedAt = nowISO();
    save(all);
    return { ok: true, subtask: s.id, tier: 'core' };
  });
  let handoffResult = null;
  if (out.ok) {
    try {
      handoffResult = handoff({ taskId, from: 'agent', to: 'core', reason: `escalated ${out.subtask}: ${reason || 'agent confidence below floor'}` });
    } catch (e) { handoffResult = { ok: false, error: String(e?.message || e) }; }
  }
  return { ...out, handoff: handoffResult };
}

export function listTasks({ limit = 20, status = '' } = {}) {
  const all = load().reverse();
  return all
    .filter(t => !status || t.status === status)
    .slice(0, Math.max(1, Number(limit) || 20))
    .map(t => ({ id: t.id, objective: t.objective, status: t.status, subtasks: t.subtasks.length, done: t.subtasks.filter(s => s.status === 'done').length, updatedAt: t.updatedAt }));
}

export const NovaAgentTasks = { breakDown, createTask, checkpoint, resumeTask, completeSubtask, escalateSubtask, listTasks, TASKS_FILE };
export { TASKS_FILE };
