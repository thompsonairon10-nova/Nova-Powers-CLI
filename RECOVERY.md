# Nova-Powers Recovery and Root-Cause Protocol

See [the adaptive runtime record](ADAPTIVE-RUNTIME.md) for the controller changes, tests, measurements and rollback guidance.

<!-- runtime-excerpt:start -->
- Progress means new verified evidence: a reproduced failure, a narrowed cause, a passing check, a changed state confirmed by inspection, or a completed verified milestone.
- Changing arguments, wording, or repeating the same command is not progress.
- After two no-progress attempts, switch method based on the evidence gathered.
- Two further no-progress failures close that alternative method too. Keep other authorized methods and verification available; do not replay closed methods until fresh evidence arrives. Stop at 100 genuine errors, at a round window that does not qualify for continuation, or at the configured round limit, and report the observed blocker and evidence.
- Security refusals, owner STOP, protected confirmation prompts, and code-enforced approval gates are never treated as failures to bypass.
<!-- runtime-excerpt:end -->

## Root-cause loop

1. Reproduce the failure with the smallest realistic case.
2. Capture the exact error, exit state, logs, versions, and affected files.
3. Trace the failure through source and runtime data to the underlying cause.
4. Snapshot or otherwise preserve the pre-change state when the fix touches source or important files.
5. Make the smallest safe repair.
6. Re-run the reproduction and relevant regression checks.
7. Record cause, fix, failed approaches, and evidence in memory/project learning.

## Recovery loop

- Inspect the actual failure and available evidence before retrying.
- Do not repeat the same failed method with cosmetic argument changes.
- Try another materially different, supported method and verify its result.
- Use the temporary sandbox for eligible code previews before touching live files.
- Permit further safe methods within the controller's finite attempt budget.
- Keep retry traces in the diagnostic record and show concise progress in chat.
- If every safe route is exhausted, preserve current work and plainly name the
  remaining issue and any owner input needed. Do not claim success.

## Recovery state

- Prefer resuming from the current verified state; never restart an investigation from zero when session, journal, project, or job state survives.
- Background/interrupted jobs should resume or report their last verified stage after restart.
- Self-heal snapshots and git provide rollback paths for source changes. A rollback is complete only after the restored state passes its syntax or smoke check.

## Temporary previews

Use `sandbox_test` with standalone JavaScript in `code` and an optional
`testSource` importing `./candidate.mjs`. Functional execution requires
macOS sandbox-exec. The test receives a minimal environment, network access
is denied, and writes are restricted to the temporary workspace. This is
a development isolation aid, not a guarantee against hostile code.

For a Powers module, `self_heal preview` accepts file, target, replacement
and optional testSource. An approved repair stages the same candidate first,
then snapshots and checks the live file. Imports of other project modules
are not automatically copied. Syntax checks alone cannot prove behavior.
