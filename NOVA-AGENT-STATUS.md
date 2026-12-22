# Nova Agent (1.5B tier) — Development Status

Started: 2026-12-22, per owner directive — develop in parallel with the
running 21 Nova Core intelligence evaluations. Constraints in force:
no model downloads, no competing inference, no heavy compilation during
evals; lightweight source, fixtures and static verification only.

## Implemented this session (verified by tests, not claims)

- `nova-agent-router.mjs` — model routing control plane:
  - Tier registry: `agent` (1.5B class), `core` (Qwen3-Coder-Next
    IQ2_XXS, endpoint 127.0.0.1:8010), `audio` (future, refused until
    provisioned).
  - Confidence-based escalation: core kinds, `complexity: high`, or
    agent confidence < 0.6 route to Core; owner-forced tier always wins.
  - Structured handoffs (agent↔core) with task-continuity state,
    written atomically into the shared memory store under
    `withStoreLock` (same discipline as `nova-mind.mjs`), bounded to
    newest 200, provenance fields, mirrored as a memory fact.
  - Exclusive inference scheduling view: read-only peek at
    `/tmp/nova-infer.lock` (the P0 workload lock) — Core reported busy
    while evals hold it; this module never takes or breaks the lock.
- `nova-agent-tasks.mjs` — task decomposition + active task state +
  recovery checkpoints, stored in the SAME shared store
  (`~/.nova-cli/memory/agent-tasks.json`) — extends, does not compete:
  - Heuristic breakdown into ordered, deduplicated, bounded subtasks;
    each subtask gets a statically suggested tier (no inference).
  - `createTask` (true-duplicate guard), `checkpoint` (bounded to 20,
    atomic), `resumeTask` (model-switch continuity), `completeSubtask`
    (verified evidence recorded; task completion mirrored to memory),
    `escalateSubtask` (flags + agent→core handoff).
  - Provenance on every record; no credentials accepted anywhere.
- `tests/nova-agent-router.test.mjs` + `tests/nova-agent-tasks.test.mjs`
  — 11 tests, all passing; full repo suite 116/116 passing after the
  additions (`node --test tests/*.test.mjs`).

## Model selection decision (recorded; download DEFERRED)

Primary candidate: **Qwen3-1.7B (instruct) GGUF, Q4_K_M** — dense 1.5B-
class with strong native tool-calling / JSON structured output, Apache
LICENSE, llama.cpp-supported. Fallback: Qwen2.5-Coder-1.5B-Instruct
Q4_K_M if tool-calling accuracy measures better. Download is QUEUED
behind the Core eval chain — nothing fetched, nothing run.

- Target: 4-bit quant, 15–25 t/s generation (to be MEASURED on the
  i7-4980HQ after evals; no prediction will be reported as a result).
- Will run under the same exclusive workload lock; never alongside Core.

## Queued behind the Core workload lock (explicitly NOT done yet)

1. Model download + integrity verification (SHA-256 vs publisher).
2. Benchmark generation + prompt processing (llama-bench, telemetry
   wrapped, thermal state recorded).
3. Tool-calling accuracy tests against Nova Powers tools.
4. Shared-memory cross-model tests (Agent reads/writes the same store).
5. Handoff round-trips agent→core and core→agent, incl. cancellation.
6. Long-task decomposition + recovery live test.
7. Model-switch latency, RAM, swap, thermal measurement.
8. Core intelligence regression gate (T001–T007) after any agent-tier
   coexistence change.

## Blockers

- None new. Core eval chain (run2, mode A) holds the exclusive inference
  lock; all heavy Agent work is correctly queued behind it.
