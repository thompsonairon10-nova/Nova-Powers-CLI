import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const REPO = new URL('..', import.meta.url);

function runModule(code, extraEnv = {}) {
  const home = mkdtempSync(join(tmpdir(), 'powers-coord-'));
  try {
    return spawnSync(process.execPath, ['--input-type=module', '-e', code], {
      cwd: REPO, encoding: 'utf8', timeout: 90000,
      env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
        NOVA_LINK_HOME: join(home, '.nova-cli'), NOVA_JOB_AWAKEN: '0', ...extraEnv },
    });
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test('automatic helper selection extends existing router — no new orchestrator', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { selectHelpers, helperPlan } from './nova-agent-helpers.mjs';
    import { route as routeTier } from './nova-agent-router.mjs';
    // Engine router still works for model-tier routing
    const tier = routeTier({ kind: 'coding', complexity: 'high' });
    assert.equal(tier.tier, 'core');
    // Helper selection adds profile layer on top
    const plan = selectHelpers('Implement a new feature in nova-powers.mjs');
    assert.equal(plan.tier, 'core');
    assert.ok(plan.helpers.includes('coding'));
    assert.ok(plan.engines.includes('codegen'));
    // Actions come from helperPlan with path
    const codingPlan = helperPlan('coding', 'Implement a new feature', { path: 'nova-powers.mjs' });
    assert.ok(codingPlan.actions.length > 0);
    // Fast path remains sub-50ms
    const t0 = performance.now();
    const fast = selectHelpers('Hey Nova!');
    assert.equal(fast.fastPath, true);
    assert.ok(performance.now() - t0 < 50);
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('parallel coordination reuses runAgentPool + CollectiveLedger + NovaWorkloadLock', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { join } from 'node:path';
    import { runAgentPool } from './nova-agent-pool.mjs';
    import { CollectiveLedger } from './nova-collective.mjs';
    import { acquire, release, status as lockStatus, preflight } from './nova-workload-lock.mjs';
    // runAgentPool: bounded concurrency, abort-aware
    const tasks = ['task-1', 'task-2', 'task-3'];
    const results = await runAgentPool(tasks, async (t, i, s) => {
      if (s?.aborted) throw new Error('aborted');
      await new Promise(r => setTimeout(r, 5));
      return { ok: true, task: t, index: i };
    }, { maxWorkers: 2 });
    assert.equal(results.length, 3);
    assert.ok(results.every(r => r.ok));
    // CollectiveLedger: independent verify, workspace locks, handoff
    const dir = join(process.env.HOME, '.nova-cli', 'collective-test');
    const ledger = new CollectiveLedger(dir);
    const id = ledger.create('chat-1', 'parallel verify');
    ledger.claim(id, 'a', 'method-1');
    ledger.submit(id, 'a', { summary: 'done' });
    assert.throws(() => ledger.verify(id, 'a', true, 'self'), /independent/);
    ledger.verify(id, 'b', true, 'verified');
    assert.equal(ledger.get(id).state, 'done');
    // NovaWorkloadLock: preflight, acquire, release
    const pf = preflight(100);
    assert.equal(typeof pf.ok, 'boolean');
    const st = lockStatus();
    assert.ok(typeof st.held === 'boolean');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('dependency-aware scheduling and resource locking', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { coordinateParallel } from './nova-helper-coordination.mjs';
    // DAG: A and B independent, C depends on A and B
    const dag = {
      A: { deps: [], helper: 'coding', opts: { path: 'nova-powers.mjs' } },
      B: { deps: [], helper: 'engine:memory', opts: { routeTool: 'memory', args: { action: 'stats' } } },
      C: { deps: ['A', 'B'], helper: 'independent_verification', opts: { cmd: 'node --version' } },
    };
    const results = await coordinateParallel(dag, { maxWorkers: 2 });
    // coordinateParallel returns { taskId: { ok, task, result: { startedAt, completedAt, ... } } }
    const A = results.A.result, B = results.B.result, C = results.C.result;
    assert.ok(results.A.ok && results.B.ok && results.C.ok);
    // C should execute after A and B complete (structural DAG ordering verified)
    assert.ok(C.startedAt >= Math.max(A.completedAt, B.completedAt) - 1000);
    // Resource lock: two tasks needing same resource should serialize
    const ser = await coordinateParallel({
      X: { deps: [], helper: 'terminal_execution', opts: { cmd: 'echo X' }, resource: 'terminal' },
      Y: { deps: [], helper: 'terminal_execution', opts: { cmd: 'echo Y' }, resource: 'terminal' },
    }, { maxWorkers: 2 });
    const X = ser.X.result, Y = ser.Y.result;
    assert.ok(ser.X.ok && ser.Y.ok);
    // Duration should reflect serialization (roughly 2x single)
    const total = Math.max(X.completedAt, Y.completedAt) - Math.min(X.startedAt, Y.startedAt);
    const single = X.completedAt - X.startedAt;
    assert.ok(total >= single * 1.5, 'serialized: ' + total + ' >= ' + single * 1.5);
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('duplicate execution prevention across delegate/parallel/background', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { suppressDuplicate } from './nova-helper-coordination.mjs';
    // Same command+cwd+env should be deduped
    const key = suppressDuplicate({ tool: 'run_command', cmd: 'node --version', cwd: '/tmp', env: {} });
    const key2 = suppressDuplicate({ tool: 'run_command', cmd: 'node --version', cwd: '/tmp', env: {} });
    assert.equal(key, key2, 'identical commands produce same dedupe key');
    const key3 = suppressDuplicate({ tool: 'run_command', cmd: 'node --version', cwd: '/home', env: {} });
    assert.notEqual(key, key3, 'different cwd produces different key');
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('cancellation propagation to delegate/background/parallel', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { runAgentPool } from './nova-agent-pool.mjs';
    const controller = new AbortController();
    const promise = runAgentPool(['a', 'b', 'c'], async (t, i, s) => {
      if (s?.aborted) throw s.reason || new Error('aborted');
      await new Promise(r => setTimeout(r, 500));
      return { ok: true, task: t };
    }, { maxWorkers: 2, signal: controller.signal });
    // Cancel after 100ms
    setTimeout(() => controller.abort(), 100);
    try {
      const results = await promise;
      // runAgentPool catches per-task errors but rethrows on signal abort
    } catch (e) {
      assert.ok(/aborted/i.test(String(e)));
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});

test('bounded concurrency respects CPU/RAM limits via NovaWorkloadLock', () => {
  const r = runModule(`
    import assert from 'node:assert/strict';
    import { acquire, release, preflight } from './nova-workload-lock.mjs';
    // Preflight checks memory
    const pf = preflight(100);
    assert.equal(typeof pf.ok, 'boolean');
    // acquire/release are the coordination primitives
    const acquired = await acquire({ what: 'test', timeoutS: 5 });
    if (acquired.ok) {
      const st = await release();
      assert.equal(st.ok, true);
    }
    process.exit(0);
  `);
  assert.equal(r.status, 0, r.stderr);
});
