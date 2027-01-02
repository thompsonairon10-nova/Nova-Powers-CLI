# Universal Agent Helpers — Phase 2

Nova remains the single personality and primary intelligence. Helpers are
specialized **execution profiles** behind Nova: they never introduce new
engines, a competing orchestrator, or an isolated memory store. Every helper
action goes through the canonical `resolveEngineAction` → `executeAction`
dispatcher in `nova-powers.mjs`, which owns approval holds, protected-path
fences, redaction, journaling, and recovery gates.

## Step 2A — Architecture audit (baseline `e84dfc6`)

| Subsystem | Existing reusable capability | Gap for Phase 2 |
| --- | --- | --- |
| `nova-engine-registry.mjs` | 41 frozen engine descriptors, `selectEnginePlan`, `engineRegistryPrompt`, `resolveEngineAction` (allow-listed `routeTool`, policy-key rejection, explicit browser backend) | Metadata only; no intent→helper profile layer |
| `nova-engines.mjs` | Six direct workflows (`learning`, `building`, `debugging`, `coding`, `cloning`, `reverse`) + `resolveWorkflow`, `PowersEngines.run` | Workflows bypass `executeAction` if called directly — helpers must not call them directly |
| `nova-agent-router.mjs` | `TIERS` (`agent`, `core`, `audio`), `route`, `handoff`, `availability`, `inferLockStatus` | Model-tier router only; not consulted by `handleInput`/`runSisterRequestInner` for helper selection |
| `nova-agent-pool.mjs` | `runAgentPool` (1–8 tasks, ≤4 workers, abort-aware) | Flat array only; no dependency DAG, resource lock, or dedupe |
| `nova-collective.mjs` | `CollectiveLedger` (`create`/`claim`/`observe`/`submit`/`verify`/`stop`/`handoff`/`reconcile`), workspace locks, sha256 artifact fingerprints, independent-reviewer check, redacted event log | Not integrated with helper scheduling or cancellation |
| `nova-workload-lock.mjs` + `nova-runtime-policy.mjs` | Atomic `/tmp/nova-infer.lock`, `preflight`, `freeMib`, `executionLane`, `runtimeBudget`, CPU/RAM pressure caps | Lock is exposed manually via `agent` tool only; not enforced by parallel dispatch |
| `nova-mind.mjs`, `nova-rag.mjs`, `nova-document-index.mjs`, `nova-skill-registry.mjs`, `nova-shared-recall.mjs` | Single shared store (`NOVA_LINK_HOME`), hybrid experience/RAG search, indexed docs, skill shelf and registry, shared recall | Several independent stores with different env roots; helpers must read shared context only, never create per-helper DBs |
| `nova-agent-tasks.mjs`, `nova-background-checkpoint.mjs`, `nova-tools.mjs` | Task checkpoints, background checkpoints, project workspaces (`project_init`/`checkpoint`/`learn`/`resume`), `run_command` dedupe + redacted run logs | Cross-mechanism dedupe and profile-scoped cancellation missing |
| `nova-recovery.mjs`, `nova-self-heal.mjs`, `nova-transaction.mjs`, `nova-verification-evidence.mjs` | Two-failure method closure, self-heal snapshots/rollback, transaction snapshot/restore, bounded verification evidence | No automatic independent post-task verifier or helper-level recovery policy |
| Approval fences | `approvalHold`/`upgradeHold`, `setApprovalMode`, `nova-approval.mjs` exact-action approvals, `protectedMcpPath`, `resolveEngineAction` policy-key rejection | `SYSTEM_PROMPT` contains contradictory "NEVER ask permission" wording next to "show the approval card"; code-enforced gates are authoritative (`AUTHORITY.md`) |

### Decision
Add two focused modules and extend the existing router/dispatcher:
1. `nova-agent-helpers.mjs` — 15 declarative helper profiles (5 everyday, 10
   specialized), intent selection, shared read-only context assembly, and
   canonical action-plan compilation. No new tool runtime.
2. `nova-helper-coordination.mjs` — dependency-aware parallel scheduler built
   on `runAgentPool`, `CollectiveLedger`, `NovaWorkloadLock`, resource locks,
   duplicate suppression, cancellation propagation, independent verification,
   and recovery routing.
3. Extend `nova-agent-router.mjs` as the single coordination facade and wire
   automatic selection into `nova-powers.mjs` without changing the 41-engine
   registry.

### Rollback
Baseline tag `phase2-baseline-e84dfc6` (commit `e84dfc630717e4e611ac359bace9ac78488e3f92`).
Restore specific files from that tag and re-run `node --test --test-concurrency=1 tests/*.test.mjs`,
`node smoke-test.mjs`, and `node --check nova-powers.mjs`.

## One independently addressable helper per canonical engine

Every canonical engine has a generated immutable helper profile with ID
`engine:<engine_id>`. The 41 engine helpers are separate from the existing
15 intent groups: groups classify requests, while engine helpers expose a
single engine's allowed routes through the canonical dispatcher. A future
registry entry automatically acquires a matching helper; there is no second
engine registry, model instance, personality, or memory store.

- `/helper list` lists all engine helpers.
- `/helper show engine:memory` lists the selected engine's supported routes.
- `/helper run engine:memory memory {"action":"stats"}` runs that backend.
- `/helper run execution run_command {"cmd":"echo hello"}` selects the
  execution helper; ordinary approval and execution rules still apply.
- For programmatic coordination, use `helperPlan('engine:execution', '',
  {routeTool:'run_command',args:{cmd:'echo hello'}})`; pass the helper ID and
  those options to the existing `coordinateParallel` DAG. Resource locks
  are derived from the selected route, failed prerequisites cannot start
  dependents, and waves are batched at eight tasks with at most four active.
- Intent selection exposes `engineHelpers` corresponding to its selected
  engines. It does not blindly start every candidate backend.

The dedicated NOCA controllers are still qualification-only until live guest
deployment. Browser backends that are not installed remain unavailable.
Registration and dispatch routing are not proof that a backend is live.

## Dedicated NOCA terminal controller helper

The first independent controller profile is `controller:terminal`. There
are now 42 dedicated helpers (41 engine helpers and one controller helper).
The controller helper is not a new engine: it uses the existing Universal
Interaction Engine and its NOCA qualification adapter. It does not depend
on browser or computer services.

- `/helper show controller:terminal`
- `/helper run controller:terminal interaction {"operation":"status"}`
- `/helper run controller:terminal interaction {"operation":"probe"}`
- Explicit conversational commands `NOCA terminal status` and
  `NOCA terminal probe` route to the same helper and approval gate.
- Existing coordination can schedule it by its helper ID; its dedicated
  resource lock is `noca:terminal`. Disabled or unverified guest results
  remain failures, not host command fallbacks.

Qualification is not general terminal execution. Only status and fixed
probe are allowed until the Mac guest is deployed, isolated, and verified.
Arbitrary commands, destination overrides, and approval flags are rejected
by this helper. Browser and computer controller helpers are documented below
and follow the same qualification-only boundary.

The second dedicated NOCA controller helper is `controller:browser`.
It has an independent NOCA browser resource lock and fixed status/probe
operations. `/helper run controller:browser interaction {"operation":"probe"}`
uses the authenticated qualification adapter and approval hold. Ordinary
browser requests continue through the existing browser helper and backends.

The third dedicated NOCA controller helper is `controller:computer`.
It uses an independent `noca:computer` lock and only exposes authenticated
status and fixed observation qualification. It does not permit desktop input
or host desktop fallback. All 44 dedicated helpers (41 engine helpers and
three NOCA controller helpers) remain independently addressable.

## Explicit helper execution

`selectHelpers` classifies and plans; it does not imply that execution
occurred. Call `runSelectedHelpers(input, opts)` to execute only its selected
helper profiles through `coordinateParallel` and `executeAction`. It
returns the selection plus per-helper results and reports `NO_ACTIONS`,
`DONE`, or `PARTIAL`. A disabled NOCA controller therefore appears as a
failed helper result instead of being redirected to a host engine.

### Independent verification requires an explicit check

The `independent_verification` profile will not infer a verification command
from a request such as “verify the result.” Supply a concrete, owner-authorized
check (`opts.cmd`) so the canonical `verify` tool can return structured evidence.
In a coordination DAG, a task with no concrete actions is a failure and cannot
release its dependents. A failed or approval-held check likewise leaves its
dependents blocked. For example, use an explicit `node --test ...` or project
build/check command after the work task, then inspect the verifier's structured
`verified` result before treating the workflow as complete.


### Recovery and checkpoints

`runSelectedHelpers` records a durable Nova agent task for each concrete helper DAG.
Checkpoints retain only hashed task references, helper IDs, outcomes, and redacted
failure summaries. They do not persist command arguments or tool output. Non-approval
failures use the existing two-failure recovery policy and return a `recoveryTaskId`
for the existing `/agent task-list`, `/agent task-state`, and `/agent task-resume`
controls. A second no-progress failure may escalate through the existing agent-to-core
handoff. Cancellation is recorded and work is never automatically retried. Successful
execution remains awaiting an explicit verification receipt.

To resume after reviewing a failed checkpoint, list tasks, read its current state
hash, then call `run_selected_helpers` with the same objective, `recoveryTaskId`,
and `recoveryHash`. The hash must still match and the saved plan fingerprint must
be identical. Successfully executed tasks are carried forward without replay;
failed and blocked tasks are eligible for an explicit owner-invoked continuation.
Cancelled, interrupted, stale, escalated, or already-executed checkpoints are
refused for automatic continuation and require inspection or an explicit check.
