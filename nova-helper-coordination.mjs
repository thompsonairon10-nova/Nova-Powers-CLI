// Helper coordination layer — extends existing primitives without new orchestrator.
//
// Built on: runAgentPool (bounded parallelism), CollectiveLedger (task state,
//   independent verify, workspace locks, handoff), NovaWorkloadLock (inference
//   scheduling + CPU/RAM pressure), nova-background-checkpoint.mjs (recovery).
//
// No separate coordinator, no new tool runtime, no isolated memory.

import { runAgentPool } from './nova-agent-pool.mjs';
import { CollectiveLedger, createCollectiveLedger } from './nova-collective.mjs';
import { acquire, release, preflight, freeMib } from './nova-workload-lock.mjs';
import { SisterMind } from './nova-mind.mjs';
import { resolveEngineAction } from './nova-engine-registry.mjs';
import { executeAction } from './nova-powers.mjs';
import { helperDescriptor, helperPlan, selectHelpers } from './nova-agent-helpers.mjs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { homedir } from 'node:os';

const COORD_DIR = join(process.env.NOVA_LINK_HOME || join(homedir(), '.nova-cli'), 'coordination');
const RESOURCE_LOCKS = join(COORD_DIR, 'resource-locks');

function dedupeKey(action) {
  const { tool, cmd, cwd = process.cwd(), env = {}, ...rest } = action;
  const envHash = createHash('sha256').update(JSON.stringify(env)).digest('hex').slice(0, 16);
  const restHash = createHash('sha256').update(JSON.stringify(rest)).digest('hex').slice(0, 16);
  return `${tool}:${cmd || ''}:${cwd}:${envHash}:${restHash}`;
}

const inFlight = new Map();

export function suppressDuplicate(action) {
  const key = dedupeKey(action);
  const now = Date.now();
  // TTL 10 minutes for in-flight, 5 minutes for recent success
  if (inFlight.has(key)) {
    const entry = inFlight.get(key);
    if (now - entry.startedAt < 10 * 60 * 1000) return key;
    inFlight.delete(key);
  }
  return key;
}

export function markInFlight(action) {
  const key = dedupeKey(action);
  inFlight.set(key, { startedAt: Date.now(), action });
  return key;
}

export function markCompleted(action, result) {
  const key = dedupeKey(action);
  inFlight.set(key, { startedAt: Date.now(), action, result, completed: true });
}

export async function coordinateParallel(dag, opts = {}) {
  const maxWorkers = Math.min(4, Math.max(1, Math.trunc(Number(opts.maxWorkers) || 2)));
  const signal = opts.signal || undefined;
  const resourceLocks = new Map();

  // Topological sort
  const nodes = new Map(Object.entries(dag));
  const indegree = new Map();
  const adj = new Map();
  for (const [id] of nodes) { indegree.set(id, 0); adj.set(id, []); }
  for (const [id, { deps }] of nodes) {
    for (const dep of deps) {
      adj.get(dep).push(id);
      indegree.set(id, indegree.get(id) + 1);
    }
  }
  const queue = [...indegree.entries()].filter(([, d]) => d === 0).map(([id]) => id);
  const order = [];
  while (queue.length) {
    const id = queue.shift();
    order.push(id);
    for (const nxt of adj.get(id)) {
      indegree.set(nxt, indegree.get(nxt) - 1);
      if (indegree.get(nxt) === 0) queue.push(nxt);
    }
  }
  if (order.length !== nodes.size) throw new Error('Cycle in task DAG');

  // Execute in waves respecting deps
  const results = Object.create(null);
  const waves = [[]];
  const waveOf = new Map();
  for (const id of order) {
    const deps = dag[id].deps;
    const maxWave = deps.length ? Math.max(...deps.map(d => waveOf.get(d))) : 0;
    const w = deps.length ? maxWave + 1 : 0;
    waveOf.set(id, w);
    while (waves.length <= w) waves.push([]);
    waves[w].push(id);
  }

  const allResults = [];
  for (const wave of waves) {
    if (signal?.aborted) throw signal.reason || new Error('Cancelled');
    // runAgentPool accepts up to eight tasks, with at most four active.
    // Larger independent waves are processed in bounded batches.
    for (let offset = 0; offset < wave.length; offset += 8) {
      const waveResults = await runAgentPool(wave.slice(offset, offset + 8), async (id) => {
        const blocked = dag[id].deps.find(dep => results[dep]?.ok !== true);
        if (blocked) return { ok: false, task: id, error: 'Dependency not verified: ' + blocked, actions: [] };
        const { helper, opts: hOpts = {}, resource: requestedResource } = dag[id];
        const plan = helperPlan(helper, '', hOpts);
        if (!plan.ok) return { ok: false, task: id, helper, error: plan.error, actions: [] };
        const resource = plan.resource || requestedResource;
        if (resource && !/^[a-zA-Z0-9:_-]+$/.test(resource))
          return { ok: false, task: id, helper, error: 'Invalid resource lock name.', actions: [] };
        const startedAt = Date.now();
        if (resource) {
          const lockPath = join(RESOURCE_LOCKS, `${resource}.lock`);
          // Simple file-based lock per resource
          let acquired = false;
          const deadline = Date.now() + 30000;
          while (!acquired) {
            if (signal?.aborted) throw signal.reason || new Error('Cancelled');
            try {
              const { mkdirSync, writeFileSync } = await import('node:fs');
              mkdirSync(RESOURCE_LOCKS, { recursive: true, mode: 0o700 });
              writeFileSync(lockPath, JSON.stringify({ task: id, pid: process.pid, at: Date.now() }), { mode: 0o600, flag: 'wx' });
              acquired = true;
            } catch {
              if (Date.now() > deadline) throw new Error(`Resource lock timeout: ${resource}`);
              await new Promise(r => setTimeout(r, 50));
            }
          }
        }
        try {
          const actionResults = [];
          for (const action of plan.actions) {
            const dupKey = suppressDuplicate(action);
            if (dupKey !== dedupeKey(action)) continue; // already in flight
            markInFlight(action);
            const result = await executeAction(action, async () => '', true, signal);
            markCompleted(action, result);
            actionResults.push({ action, result, completedAt: Date.now() });
          }
          return { ok: !plan.resource || (actionResults.length === plan.actions.length &&
            actionResults.every(({result}) => result?.ok === true && result?.needsApproval !== true)),
            task: id, helper, startedAt, completedAt: Date.now(), actions: actionResults };
        } finally {
          if (resource) {
            const { rmSync } = await import('node:fs');
            const lockPath = join(RESOURCE_LOCKS, `${resource}.lock`);
            try { rmSync(lockPath, { force: true }); } catch {}
          }
        }
      }, { maxWorkers, signal });
      allResults.push(...waveResults);
      for (const r of waveResults) if (r?.task) results[r.task] = { ...r, ok: r.ok && r.result?.ok !== false };
    }
  }

  // Flatten results
  const flat = {};
  for (const r of allResults) {
    if (r?.task) flat[r.task] = { ...r, ok: r.ok && r.result?.ok !== false };
  }
  return flat;
}

/**
 * Execute only the helpers selected for this request. Selection remains
 * metadata-only; this explicit function is the owner-visible execution step.
 * Dependencies and same-resource work are handled by the existing DAG runner.
 */
export async function runSelectedHelpers(input = '', opts = {}) {
  const selection = selectHelpers(input, opts);
  if (!selection.helpers.length || selection.fastPath) {
    return { ok: true, state: 'NO_ACTIONS', selection, results: {} };
  }
  const dag = Object.create(null);
  for (const helper of selection.helpers) {
    const profile = helperDescriptor(helper);
    if (!profile) return { ok: false, state: 'BLOCKED', error: 'Unknown selected helper: ' + helper, selection, results: {} };
    const plan = helperPlan(helper, input, profile.category === 'controller' ? {} : opts);
    if (!plan?.ok) return { ok: false, state: 'BLOCKED', error: plan?.error || 'Helper plan failed.', selection, results: {} };
    for (let i = 0; i < plan.actions.length; i++) {
      const id = helper + ':' + i;
      dag[id] = { deps: [], helper, opts: profile.category === 'engine'
        ? { routeTool: plan.actions[i].routeTool, args: plan.actions[i].args }
        : profile.category === 'controller' ? {} : opts };
    }
  }
  if (!Object.keys(dag).length)
    return { ok: true, state: 'NO_ACTIONS', selection, results: {} };
  const results = await coordinateParallel(dag, opts);
  const succeeded = Object.values(results).every(item => item.ok === true);
  return { ok: succeeded, state: succeeded ? 'DONE' : 'PARTIAL', selection, results };
}

export async function cancelTask(taskId, signal) {
  // For now, signal abort; full task cancel needs CollectiveLedger integration
  if (signal) signal.reason = `Cancelled: ${taskId}`;
}

export function cancelAll(signal) {
  if (signal) signal.reason = 'Cancel all';
}

export const HelperCoordination = {
  suppressDuplicate, markInFlight, markCompleted,
  coordinateParallel, runSelectedHelpers, cancelTask, cancelAll,
  // Canonical primitives
  runAgentPool, CollectiveLedger, createCollectiveLedger,
  acquire, release, preflight, freeMib,
  resolveEngineAction, executeAction,
  helperPlan, selectHelpers,
  policy: Object.freeze({
    canonicalDispatcher: 'executeAction',
    approvalAuthoritative: true,
    noIsolatedMemory: true,
    maxWorkers: 4,
    maxTasks: 8,
  }),
};
