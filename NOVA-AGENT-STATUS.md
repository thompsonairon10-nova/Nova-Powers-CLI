# Nova Agent (1.5B tier) — Development Status

Started: 2026-12-22, per owner directive — develop in parallel with the
running 21 Nova Core intelligence evaluations. Constraints in force:
no model downloads, no competing inference, no heavy compilation during
evals; lightweight source, fixtures and static verification only.

## Session 2 (2026-12-22) — integration gaps closed (all test-verified)

- `nova-context-manager.mjs` (gaps 1–4): universal token-aware context
  management for interactive sessions — model-aware budgets with RESERVED
  generation reserve, overflow REPORTED not silent, pinned system turns,
  injectable relevant-memory block (SisterMind remains the single memory
  source). Terminal separation: COMPLETE raw stdout/stderr preserved
  externally under `~/.nova-cli/logs/terminal/` (indexed JSONL), while the
  model receives ONE bounded TOOL_RESULT message per command with
  separated stdout/stderr sections and raw-log pointers — never one user
  message per output line. Secrets redacted in excerpts AND raw logs.
- `nova-workload-lock.mjs` (gap 6): JS twin of the Python workload lock —
  ATOMIC O_EXCL acquisition (not a read-only busy check), same lock file
  `/tmp/nova-infer.lock`, same JSON payload {pid, ppid, what, ts}, same
  stale-recovery semantics (dead owners, or alive-but-not-heavy), free-RAM
  preflight (vm_stat, physmem-bounded), release only by owner. Path is
  env-overridable (NOVA_INFER_LOCK) so tests never touch the real lock.
  Self/ancestor command lines are excluded from heavy-pattern matching.
- `nova-agent-tasks.mjs` extended (gap 7): verified task-state snapshots
  with SHA-256 content hash (handoff receiver detects drift/tampering),
  cancellation (subtask + whole task, recorded not silent), two-failure
  recovery rule in code (2 fails → escalate to Core; 4 → exact blocker
  report), false-verification gate (claims of verified/passed/done are
  REJECTED without recorded evidence).
- `nova-agent-bridge.mjs` (gap 5): single `agent` tool wired into the CLI
  dispatch (status, route, breakdown, task-*, handoff, lock-*) and to the
  phone through the EXISTING shared-brain sync (SisterMind.syncToPhone
  fire-and-forget on task-create/complete/handoff) — no pairing changes,
  no new worker, no duplicate memory.
- CLI wiring in `nova-powers.mjs` (UNCOMMITTED — file carries unrelated
  in-progress changes that are not mine): `agent` tool block after
  `memory`, import of bridge + formatToolResult, 'agent' added to the
  tools list, and `pushResult` now emits bounded structured tool receipts
  via formatToolResult instead of a blind JSON dump. Syntax-checked and
  import-verified. Owner/Sister to fold in with their pending changes.
- Regression fixtures (gap 8): context overflow, 2.5 MB terminal-output
  flooding, recursion bounds (10k-line objective), false-verification
  claims, model-switch continuity (hash mismatch refusal), lock
  atomicity/stale-recovery/foreign-release.
- Graphify refreshed (gap 10): incremental code-graph update — 13 changed
  files re-extracted, now 2584 nodes / 6134 edges / 143 communities.
  Doc/paper semantic re-extraction still pending (needs the LLM pass).

## Evaluation chain status (reported honestly)

- The machine REBOOTED at ~10:12 (external event) which killed the eval
  chain. Restarted at 10:19 via `eval/run-chain-resume.sh`: llama-exp
  server (verified flags) + `runner.py --mode A --resume` then B, then C.
  `--resume` with per-task atomic checkpoints skips completed work.
  Log: `~/NovaCore90B/logs/eval-chain-resume.log`.
- During one test iteration my bridge test momentarily wrote a claim to
  the REAL `/tmp/nova-infer.lock`; the stale test claim was verified dead
  and removed. Lock tests now use an isolated path so this cannot recur.

## Session 1 (2026-12-22)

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
