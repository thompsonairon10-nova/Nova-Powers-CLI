// Helper coordination layer — extends existing primitives without new orchestrator.
//
// Built on: runAgentPool (bounded parallelism), CollectiveLedger (task state,
//   independent verify, workspace locks, handoff), NovaWorkloadLock (inference
//   scheduling + CPU/RAM pressure), nova-background-checkpoint.mjs (recovery).
//
// No separate coordinator, no new tool runtime, no isolated memory.

import { runAgentPool } from './nova-agent-pool.mjs';
import { CollectiveLedger, createCollectiveLedger, redactEvidence } from './nova-collective.mjs';
import { acquire, release, preflight, freeMib } from './nova-workload-lock.mjs';
import { SisterMind } from './nova-mind.mjs';
import { resolveEngineAction } from './nova-engine-registry.mjs';
import { executeAction } from './nova-powers.mjs';
import { helperDescriptor, helperPlan, selectHelpers } from './nova-agent-helpers.mjs';
import { createTask, checkpoint as checkpointAgentTask, recordFailure, recoverTask, cancelTask as cancelAgentTask, resumeTask } from './nova-agent-tasks.mjs';
import { describeResultFailure, isExemptResult } from './nova-recovery.mjs';
import { createHash, randomUUID } from 'node:crypto';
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
const activeRuns = new Map();

function primaryActionResult(result) {
  const actions = Array.isArray(result?.result?.actions) ? result.result.actions : [];
  return actions.find(item => item?.result && (item.result.ok !== true || item.result.needsApproval === true))?.result
    || actions.find(item => item?.result)?.result || result?.result || result;
}

function recoverySnapshot(runId, dag, results, phase) {
  return {
    schema: 'nova.helper-run.v1',
    run: createHash('sha256').update(String(runId)).digest('hex').slice(0, 16),
    phase,
    tasks: Object.entries(dag).map(([id, node]) => {
      const result = results?.[id];
      const outcome = result?.ok === true ? 'executed' : result ? 'failed' : 'pending';
      const failure = result && result.ok !== true
        ? redactEvidence(describeResultFailure(primaryActionResult(result))).slice(0, 240)
        : '';
      return {
        ref: createHash('sha256').update(String(id)).digest('hex').slice(0, 12),
        helper: String(node?.helper || '').slice(0, 80),
        outcome,
        ...(failure ? { failure } : {}),
      };
    }),
  };
}

function saveRecoveryCheckpoint(taskId, runId, dag, results, phase) {
  return checkpointAgentTask(taskId, {
    note: `Helper run checkpoint: ${phase}`,
    state: recoverySnapshot(runId, dag, results, phase),
  });
}

function checkpointedResults(dag, taskIds = []) {
  const out = Object.create(null);
  for (const id of taskIds) {
    if (!Object.hasOwn(dag, id)) continue;
    out[id] = { ok: true, task: id, helper: dag[id].helper,
      result: { ok: true, task: id, skipped: true, checkpointed: true, actions: [] } };
  }
  return out;
}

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

async function coordinateParallelInner(dag, opts = {}) {
  if (!dag || typeof dag !== 'object' || Array.isArray(dag))
    throw new TypeError('Task DAG must be an object keyed by task ID.');
  const entries = Object.entries(dag);
  if (entries.length > 128) throw new Error('Task DAG exceeds the 128 task limit.');
  for (const [id, node] of entries) {
    if (!id || !node || typeof node !== 'object' || Array.isArray(node))
      throw new Error(`Invalid task node: ${id || '(empty ID)'}`);
    if (!Array.isArray(node.deps) || node.deps.some(dep => typeof dep !== 'string' || !dep.trim()))
      throw new Error(`Task ${id} must provide a deps array of task IDs.`);
    if (new Set(node.deps).size !== node.deps.length)
      throw new Error(`Task ${id} contains duplicate dependencies.`);
    for (const dep of node.deps) {
      if (dep === id) throw new Error(`Task ${id} cannot depend on itself.`);
      if (!Object.hasOwn(dag, dep)) throw new Error(`Task ${id} depends on unknown task ${dep}.`);
    }
  }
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
  const completedTaskIds = new Set(Array.isArray(opts.completedTaskIds) ? opts.completedTaskIds : []);
  const results = Object.create(null);
  const allResults = [];
  for (const id of completedTaskIds) {
    if (!Object.hasOwn(dag, id)) continue;
    const prior = { ok: true, task: id, helper: dag[id].helper, dependencies: [...dag[id].deps],
      result: { ok: true, task: id, skipped: true, checkpointed: true, actions: [] } };
    results[id] = prior;
    allResults.push(prior);
  }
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

  for (const wave of waves) {
    if (signal?.aborted) throw signal.reason || new Error('Cancelled');
    // Checkpointed successful tasks are represented in results, never replayed.
    const pendingWave = wave.filter(id => !completedTaskIds.has(id));
    // runAgentPool accepts up to eight tasks, with at most four active.
    // Larger independent waves are processed in bounded batches.
    for (let offset = 0; offset < pendingWave.length; offset += 8) {
      const waveResults = await runAgentPool(pendingWave.slice(offset, offset + 8), async (id) => {
        const blocked = dag[id].deps.find(dep => results[dep]?.ok !== true);
        if (blocked) return { ok: false, task: id, error: 'Dependency not verified: ' + blocked, actions: [] };
        const { helper, opts: hOpts = {}, resource: requestedResource } = dag[id];
        const plan = helperPlan(helper, '', hOpts);
        if (!plan.ok) return { ok: false, task: id, helper, error: plan.error, actions: [] };
        if (!Array.isArray(plan.actions) || plan.actions.length === 0)
          return { ok: false, task: id, helper, error: 'No concrete action was planned; this task cannot satisfy a dependency.', actions: [] };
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
          return { ok: actionResults.length === plan.actions.length &&
            actionResults.every(({result}) => result?.ok === true && result?.needsApproval !== true),
            task: id, helper, dependencies: [...dag[id].deps], startedAt, completedAt: Date.now(), actions: actionResults };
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
      if (opts.recoveryTaskId) saveRecoveryCheckpoint(opts.recoveryTaskId, opts.recoveryRunId || '', dag, results, 'running');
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
/** Cancellable run wrapper. A caller may cancel by runId while work is active. */
export async function coordinateParallel(dag, opts = {}) {
  const runId = String(opts.runId || opts.taskId || '').trim();
  if (!runId) return coordinateParallelInner(dag, opts);
  if (activeRuns.has(runId)) throw new Error('A helper run with this runId is already active.');
  const controller = new AbortController();
  const external = opts.signal;
  const abort = () => controller.abort(external?.reason || new Error('Cancelled'));
  if (external?.aborted) abort();
  else external?.addEventListener('abort', abort, { once: true });
  activeRuns.set(runId, controller);
  try {
    return await coordinateParallelInner(dag, { ...opts, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      if (opts.recoveryTaskId) {
        try { cancelAgentTask(opts.recoveryTaskId, { reason: controller.signal.reason?.message || 'helper run cancelled' }); } catch {}
      }
      return { ok: false, state: 'CANCELLED', runId, error: String(controller.signal.reason?.message || error?.message || 'Cancelled') };
    }
    throw error;
  } finally {
    activeRuns.delete(runId);
    external?.removeEventListener('abort', abort);
  }
}

export async function runSelectedHelpers(input = '', opts = {}) {
  const selection = selectHelpers(input, opts);
  if (!selection.helpers.length || selection.fastPath) {
    return { ok: true, state: 'NO_ACTIONS', selection, results: {} };
  }
  const helperOpts = { ...opts };
  delete helperOpts.recoveryTaskId;
  delete helperOpts.recoveryHash;
  const dag = Object.create(null);
  for (const helper of selection.helpers) {
    const profile = helperDescriptor(helper);
    if (!profile) return { ok: false, state: 'BLOCKED', error: 'Unknown selected helper: ' + helper, selection, results: {} };
    const plan = helperPlan(helper, input, profile.category === 'controller' ? {} : helperOpts);
    if (!plan?.ok) return { ok: false, state: 'BLOCKED', error: plan?.error || 'Helper plan failed.', selection, results: {} };
    for (let i = 0; i < plan.actions.length; i++) {
      const id = helper + ':' + i;
      dag[id] = { deps: [], helper, opts: profile.category === 'engine'
        ? { routeTool: plan.actions[i].routeTool, args: plan.actions[i].args }
        : profile.category === 'controller' ? {} : helperOpts };
    }
  }
  if (!Object.keys(dag).length)
    return { ok: true, state: 'NO_ACTIONS', selection, results: {} };
  const ids = Object.keys(dag);
  const dagFingerprint = createHash('sha256').update(JSON.stringify(ids.map(id => ({ id, helper: dag[id].helper, opts: dag[id].opts }))))
    .digest('hex').slice(0, 24);
  let recoveryTask, completedTaskIds = [];
  if (opts.recoveryTaskId) {
    const recoveryHash = String(opts.recoveryHash || '').trim();
    if (!recoveryHash) return { ok: false, state: 'BLOCKED', selection, results: {},
      error: 'Resume requires the current task-state hash from /agent task-state.' };
    let resumed;
    try { resumed = resumeTask(String(opts.recoveryTaskId), { expectHash: recoveryHash }); }
    catch (error) { return { ok: false, state: 'BLOCKED', selection, results: {},
      error: redactEvidence(error?.message || error).slice(0, 240) }; }
    if (!resumed?.ok || resumed.task?.source !== 'helper-coordination'
        || resumed.task?.objective !== `Helper coordination ${dagFingerprint}`)
      return { ok: false, state: 'BLOCKED', selection, results: {},
        error: resumed?.error || 'Recovery checkpoint does not match this helper plan.' };
    const last = resumed.task.checkpoints?.at(-1)?.state;
    if (!last || last.schema !== 'nova.helper-run.v1' || last.phase !== 'recovery_needed'
        || !Array.isArray(last.tasks) || last.tasks.length !== ids.length)
      return { ok: false, state: 'BLOCKED', selection, results: {},
        error: 'This checkpoint is not safely resumable. Inspect it and verify its outcome before continuing.' };
    const byRef = new Map(last.tasks.map(item => [item.ref, item]));
    for (const id of ids) {
      const saved = byRef.get(createHash('sha256').update(id).digest('hex').slice(0, 12));
      const subtask = resumed.task.subtasks?.[ids.indexOf(id)];
      if (!saved || saved.helper !== dag[id].helper || subtask?.status === 'escalated' || (subtask?.failures || 0) >= 4)
        return { ok: false, state: 'BLOCKED', selection, results: {},
          error: 'Checkpoint task identity or recovery policy changed; owner review is required.' };
      if (saved.outcome === 'executed') completedTaskIds.push(id);
    }
    if (completedTaskIds.length === ids.length)
      return { ok: false, state: 'BLOCKED', selection, results: {},
        error: 'All tasks were already executed. Run an explicit verification check instead of resuming.' };
    recoveryTask = { ok: true, task: resumed.task };
  } else {
    try {
      recoveryTask = createTask({
        objective: `Helper coordination ${dagFingerprint}`,
        source: 'helper-coordination',
        subtasks: ids.map((id, index) => ({
          id: `st-${index + 1}`,
          text: `helper ${dag[id].helper} task ${createHash('sha256').update(id).digest('hex').slice(0, 12)}`,
        })),
      });
      if (!recoveryTask?.ok || !recoveryTask.task?.id) throw new Error(recoveryTask?.error || 'could not create recovery task');
      saveRecoveryCheckpoint(recoveryTask.task.id, recoveryTask.task.id, dag, {}, 'queued');
    } catch (error) {
      return { ok: false, state: 'BLOCKED', selection, results: {},
        error: 'Recovery checkpoint could not be saved; no helper actions were started: ' + redactEvidence(error?.message || error).slice(0, 220) };
    }
  }
  const runId = String(opts.runId || opts.taskId || `helper-${randomUUID()}`).trim();
  let results;
  try {
    results = await coordinateParallel(dag, { ...opts, runId, recoveryTaskId: recoveryTask.task.id,
      recoveryRunId: runId, completedTaskIds });
  } catch (error) {
    try { saveRecoveryCheckpoint(recoveryTask.task.id, runId, dag, checkpointedResults(dag, completedTaskIds), 'interrupted'); } catch {}
    return { ok: false, state: 'BLOCKED', selection, results: {}, recoveryTaskId: recoveryTask.task.id,
      recovery: { action: 'inspect_checkpoint', automaticRetry: false },
      error: 'Helper run stopped with uncertain task outcomes; inspect its checkpoint before resuming: '
        + redactEvidence(error?.message || error).slice(0, 220) };
  }
  if (results?.state === 'CANCELLED')
    return { ok: false, state: 'CANCELLED', selection, results: {}, recoveryTaskId: recoveryTask.task.id,
      recovery: { action: 'inspect_checkpoint', automaticRetry: false } };
  const succeeded = Object.values(results).every(item => item.ok === true);
  const recoveryActions = [];
  if (!succeeded) {
    for (const id of ids) {
      const item = results[id];
      if (!item || item.ok === true) continue;
      const failure = primaryActionResult(item);
      if (isExemptResult(failure)) continue;
      const subtaskId = `st-${ids.indexOf(id) + 1}`;
      try {
        const note = redactEvidence(describeResultFailure(failure)).slice(0, 300);
        recordFailure(recoveryTask.task.id, subtaskId, { note });
        const decision = recoverTask(recoveryTask.task.id, subtaskId);
        recoveryActions.push({ task: createHash('sha256').update(id).digest('hex').slice(0, 12),
          action: decision.action, automaticRetry: false, ...(decision.blocker ? { blocker: decision.blocker } : {}) });
      } catch (error) {
        recoveryActions.push({ task: createHash('sha256').update(id).digest('hex').slice(0, 12),
          action: 'owner_review', automaticRetry: false, error: redactEvidence(error?.message || error).slice(0, 220) });
      }
    }
  }
  try { saveRecoveryCheckpoint(recoveryTask.task.id, runId, dag, results, succeeded ? 'awaiting_verification' : 'recovery_needed'); } catch {}
  return { ok: succeeded, state: succeeded ? 'DONE' : 'PARTIAL', selection, results,
    recoveryTaskId: recoveryTask.task.id,
    recovery: { action: succeeded ? 'awaiting_verification' : 'inspect_or_escalate', automaticRetry: false, tasks: recoveryActions } };
}

export async function cancelTask(taskId) {
  const runId = String(taskId || '').trim();
  const controller = activeRuns.get(runId);
  if (!controller) return { ok: false, state: 'NOT_FOUND', error: 'No active helper run with that ID.' };
  controller.abort(new Error('Cancelled: ' + runId));
  return { ok: true, state: 'CANCELLED', runId };
}

export function cancelAll() {
  const runIds = [...activeRuns.keys()];
  for (const id of runIds) activeRuns.get(id)?.abort(new Error('Cancel all helper runs'));
  return { ok: true, state: 'CANCELLING', count: runIds.length };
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
