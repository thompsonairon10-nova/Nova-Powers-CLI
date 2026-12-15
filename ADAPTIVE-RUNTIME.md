# Adaptive runtime engineering record

## Scope and architecture

Nova owns the phone task and its verification. Powers supplies computer
execution through the existing tools and controller. Existing reach and
pairing code remains in place. No additional worker or connection service
was introduced in this change.

## Capability inventory

| Responsibility | Existing implementation | Status in this pass |
| --- | --- | --- |
| Controller and tool execution | `nova-powers.mjs`, `nova-tools.mjs` | Local smoke checks pass; live task execution untested |
| Recovery | `nova-recovery.mjs`, controller | Updated and unit-tested offline |
| Snapshots and rollback | `nova-transaction.mjs`, `nova-self-heal.mjs` | Temporary-file restore and tamper refusal previously verified |
| Scheduling and workers | `nova-agent-pool.mjs`, `nova-supervisor.mjs` | Implemented, live lifecycle untested |
| Model routing | `callLLM` in `nova-powers.mjs` | Implemented, provider latency and routing untested |
| Memory and retrieval | `nova-mind.mjs`, `nova-rag.mjs` | Implemented, retrieval quality untested |
| Reach and assistant integrations | `nova-phone-bridge.mjs`, assistant adapters | Implemented, live connections untested |
| Resource governance | Existing worker and process helpers | Partial; unified thermal/battery policy unverified |
| Adaptive fast/work/deep routing | Existing conversation and task routes | Partial; full lane policy remains unverified |
| Durable cross-device reconciliation | Existing link and project state | Partial; interruption and duplicate-delivery tests outstanding |

## Recovery change

The previous tracker keyed failures by exact arguments and cleared a
signature on any successful result. The controller also had a separate
same-error retry loop. Failures now accumulate for the request, with a
method switch after two failures. Changing command arguments or error
text does not reset the count. Explicit successful verification clears the
streak. Approval holds remain exempt. The controller holds repeated
methods and stops after the alternative fails twice.

Method grouping is deliberately conservative. Shell commands share one
method and file inspection tools share another. Verification remains
available during recovery. Task state is retained in the current
conversation; this tracker is not a durable cross-process journal.

## Verification and measurements

Run `node --test tests/recovery.test.mjs`, `node --check nova-powers.mjs`,
and the offline smoke suite. The five recovery tests and 21 smoke checks
passed in this environment. Smoke checks were run with networking
disabled and a temporary home directory.

The recovery microbenchmark, `node tests/recovery-benchmark.mjs aa78d5d`,
measured 100,000 tracker pairs over seven alternating samples. Median
baseline 311.93 ms, updated 253.31 ms. The process RSS at the end was
49.9 MiB. Results vary by hardware and runtime.

A separate five-process offline import profile measured median process
elapsed 205.89 ms, module import 74.25 ms, cached import 0.06 ms and
RSS 54.1 MiB. This is a local module-load measurement, not a model response
or phone startup measurement. No before/after claim is made for it.

## Recovery and rollback

Review the commit diff before reverting. Revert the specific recovery
commit with `git revert <commit>` on a clean branch, or restore only the
affected files from the recorded baseline after preserving local edits.
Re-run the recovery tests and syntax checks. Existing unrelated working
changes must be retained.

## Outstanding verification

Live model latency, phone rendering, battery, thermal behavior, network
interruptions, connection resumption, long-running memory growth and
device ANRs were not tested. No connection settings, pairing, credentials,
signed releases or installed applications were changed. The full
adaptive runtime directive remains partially implemented.

## Change inventory

Starting Powers commit `aa78d5d648a6d8431fd7fa733eb9cdfb04e026b8`.

- `nova-recovery.mjs` — request-scoped failure tracking and method gates.
- `nova-powers.mjs` — integrate the gate, bound parallel reads to two,
  and avoid marking failed verification as successful.
- `acceptance-test.mjs` — exercise a distinct alternative method.
- `tests/recovery.test.mjs` — five focused regression cases.
- `tests/recovery-benchmark.mjs` — offline baseline comparison.
- `README.md`, `RECOVERY.md`, `ADAPTIVE-RUNTIME.md` — documentation.
