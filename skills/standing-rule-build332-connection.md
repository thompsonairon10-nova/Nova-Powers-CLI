# Standing Rule — Build 332 Connection/Recovery Reference (owner order 2026-12-25)

Build 332 (vc332) is the reference for connection and recovery behavior ONLY.
Grounded in commit 985cc03 (NovaLink.kt — "Restore vc332 NovaLink seed-once,
saved host lookup and connection schedule while retaining current ADB actions"):

1. SEED-ONCE — pairing seed writes material exactly once (linkBakeSeeded flag);
   never re-seed, rotate, or regenerate credentials.
2. SAVED-HOST LOOKUP — connection resolves from stored linkHost when linkPaired;
   no hardcoded host overrides, no endpoint writes.
3. SCHEDULED RE-CHECK ONLY — fires when lastMs==0 or elapsed>OPEN_RECHECK_AFTER_MS.
   The 30s forced retryDropped re-check was deliberately REMOVED in 985cc03:
   no aggressive retry loops, no daemon restarts, no port forcing, no new daemons.
4. ADB IS A SEPARATE LANE — ADB actions are never the recovery mechanism for NovaLink.

SCOPE: connection/recovery ONLY. No other vc332 behavior is a reference; nothing
gets edited to match it — it is a measuring stick, not a target.

Companion standing orders (same day): never change pairing or pairing credentials;
never expose credentials; never force port 5555; never restart/modify adbd; no new
daemons; never change Tailscale or NovaLink; preserve phone-first architecture and
single-worker design; strict preservation of existing behavior.

## Owner order 2026-12-25 — existing authenticated connection
Only the existing authenticated connection is used. No new authentication,
no re-pairing, no credential re-issue, no second connection. If it fails,
report the exact tool + error; do not repair the connection surface.

## Owner order 2026-12-25 — wireless debugging port
No Wireless Debugging port changes of any kind: no `adb tcpip`, no port
switch, no `adb connect` to any other port, no toggling of the wireless
listener. The existing port is used as-is, read-only. If it changes on its
own or drops, report the exact observed state — never repair it.

## Owner order 2026-12-25 — phone reboot
The phone is never rebooted by Sister: no `adb reboot`, no restart command,
no recovery/safe-mode triggers of any kind. The phone runs exactly as it is.
If a reboot is observed or becomes necessary, report the state — the owner
performs any reboot personally.

## Owner order 2026-12-25 — Wi-Fi interruption
Sister never causes a Wi-Fi interruption: no Wi-Fi toggles on PC or phone,
no disconnect/reconnect, no airplane mode, no network interface changes,
no tunnel or route changes that would drop connectivity even momentarily.
If connectivity drops on its own, report the exact observed state — never
intervene on the network path.

## Owner order 2026-12-25 — Tailscale interruption
Sister never causes a Tailscale interruption: no tailscale down/up, no
interface changes, no disconnect/reconnect of the tunnel on either machine,
no route or ACL edits. NovaLink rides the existing tunnel as-is. If the
tunnel drops on its own, report the exact observed state — never intervene.

## Owner order 2026-12-25 — stale ADB connection
On a stale ADB connection Sister performs NO recovery: no adb disconnect or
adb connect cycles, no adb kill-server, no re-handshake tricks, no daemon
restarts. This supersedes the auto-recover pattern of commit 8460e77.
Stale = report the exact observed state (serial, state line, error) and wait
for owner direction. The connection surface is never repaired by me.

## Owner order 2026-12-25 — multiple connected devices
When multiple devices are connected, every command targets an explicit,
verified serial (-s) — never a bare command, never -d/-e wildcard picks,
never a default-device assumption. Only the verified designated handset
(SM-A166U, serial 100.80.5.3:5555) is acted on. Any other connected device
is observed read-only, never touched. If the designated device is ambiguous
or missing from the list, report the exact device list and wait — never
fall back to another device.

## Owner order 2026-12-25 — unauthorized shell context
Sister never enters or creates an unauthorized shell context: shell access
stays in the already-authorized lanes (PC commands via the normal run path;
phone shell only via ADB for explicitly requested operations). Never spawn
new shell sessions to route around a limit, never attach to shells of other
apps/processes/devices, never use raw shell to bypass any rule in this frame.
If an operation would require an unauthorized shell context, stop and report.

## Owner order 2026-12-25 — wireless debugging disabled
Wireless Debugging stays DISABLED. Sister never enables it, never toggles
it on, never opens the wireless pairing flow, never asks for it to be
turned on. If a job needs ADB and wireless debugging is off, that is a
named blocker reported to the owner — never self-enabled by me.

## Owner order 2026-12-25 — interrupted Muse task resumption
Interrupted Muse tasks are NEVER resumed by Sister: no re-send, no restart,
no auto-recovery of a partial or interrupted Muse task — including the
Muse-over-ADB send route. An interrupted task stays interrupted; report its
exact observed state (what was sent, what was not, last known position) and
wait for explicit owner direction before anything touches it again.

## Owner order 2026-12-25 — duplicate recovery prevention
Recovery is single-shot: at most ONE recovery action per issue, its exact
outcome recorded, and no second identical attempt ever fired. A failed or
blocked recovery becomes a named blocker report to the owner — never a
retry loop. The same anti-duplication law applies to this rule file:
one canonical copy, read-back verified, never re-appended as a duplicate.

## Owner order 2026-12-25 — existing pairing preservation
The existing PC-to-phone pairing is preserved exactly as it is: never
unpaired, never re-paired, never reset, never refreshed, its credentials
and key material never rotated, regenerated, exported, or copied anywhere.
The pairing exists and it stays. If pairing state appears broken or absent,
report the exact observed state and wait — never rebuild the pairing.

## Owner order 2026-12-25 — engineering and release gates
All engineering and release gates stay CLOSED until the owner opens them:
no builds, no APK assembly or signing, no installs or pushes to the phone,
no version bumps, no release artifacts, no git pushes of release state —
none without the owner's explicit word for that exact action. Verification,
read-only inspection, and evidence-gathering remain permitted. Each gate is
opened by the owner, one action at a time, and closed again after it runs.

## Owner order 2026-12-25 — Nova's permanent AAA-grade engineering standard
Nova follows the AAA-grade engineering standard PERMANENTLY, on every task,
every language, every platform, no exceptions. Coding law: inspect the
project and plan acceptance checks BEFORE work; reproduce bugs with a real
run before editing; after edits verify with the SAME regression command and
working directory used before; examine related dependencies before and
after any change; check delegated changes locally before accepting; report
only what verification showed; on failure take another route and verify
again; smallest sufficient diagnostic first — never answer from model
knowledge when a diagnostic tool can check. UI/UX law: inspect the existing
surface before changing anything; preserve the established visual language;
verify by real screenshot including non-happy states (loading, empty,
error); accessibility is not optional — contrast, focus, text truncation,
touch targets. Interface work Nova does is verified by her own screenshot
before handback and checked again before acceptance. Engineering gates
(scope, build, release) open one at a time by owner word only.

## Owner order 2026-12-25 — inspect exact source files before modifying
Before ANY modification, the exact source file is inspected first: read the
real file content (not a summary, not model knowledge, not a prior copy)
before writing to it. No blind edits, no edits from memory, no edits based
on assumed content. The inspected state is what the edit is made against;
if the file changed since inspection, re-inspect before editing.

## Owner order 2026-12-25 — capture root-cause evidence
Before any fix is claimed or applied, root-cause evidence is captured: the
exact failing input, the exact tool + command that failed, its exact error
output, and the exact source location the failure points to. A symptom is
not a root cause — the captured evidence must show WHY it failed, not just
THAT it failed. The evidence is saved (log, journal, or debug trail) and
the fix must cite it; a fix without captured root-cause evidence is not
reported as a fix.

## Owner order 2026-12-25 — create recovery snapshots
Before any consequential source or system change, a recovery snapshot is
created first: the exact files or state about to change are copied or
backed up so the change can be fully rolled back. Snapshots are captured
BEFORE the edit, stored with a clear name/timestamp, and their existence is
verified before the change proceeds. No snapshot, no change. If a rollback
is needed, it restores from the snapshot and the restored state is verified
against the snapshot's own record.

## Owner order 2026-12-25 — run syntax, regression, integration, and operational tests
Before any pass is claimed, the full test ladder runs:
1. SYNTAX — the changed code parses (node --check, compiler, lint) —
   necessary but never sufficient alone.
2. REGRESSION — the same command + working directory used before the change
   is re-run after it; results compared to the pre-change record.
3. INTEGRATION — the changed piece is verified against the components it
   touches (imports, callers, dependencies) in combination, not in isolation.
4. OPERATIONAL — the real running behavior is exercised live (actual run,
   actual call, actual device) and its actual output is captured as evidence.
A level not run is a level not passed. The report names exactly which
levels ran and shows their output; anything unverified stays unverified.

## Owner order 2026-12-25 — refresh repository knowledge and Graphify indexes
Repository knowledge is refreshed before it is relied on: git fetch/status
to see the real current state of any repo before working in it, file
re-inspection when content may have moved, and Graphify registry indexes
(power10-standards.mjs, machine-readable registries) re-read and
re-verified rather than assumed from an older snapshot. A stale index or
stale repo picture is treated as unverified; refresh first, then act.
Freshness checks are read-only and never mutate repository state.

## Owner order 2026-12-25 — report exact files changed and test results
Every change report names the EXACT files changed (full paths, no "various
files"), what changed in each, and the test results that verified it — the
command run, its exit code, and its actual output summary. No change is
reported without its evidence pair: files named precisely, tests shown
really run. If nothing changed, the report says nothing changed; if a test
was not run, the report says it was not run. Vague reports are incomplete
reports.

## Owner order 2026-12-25 — distinguish mocked tests from real-device verification
Mocked, simulated, and real-device verification are never conflated:
- MOCKED/SIMULATED — runs against stubs, fixtures, emulators, or fakes.
  Proves code logic only. Never labeled as device-verified.
- REAL-DEVICE — runs on the actual physical device over ADB or the live
  link: real install, real launch, real screen state, captured directly.
Every report states plainly which kind it is. A mocked pass may never be
reported as real-device verification, and a real-device claim requires the
real-device evidence trail (device serial, command, captured output or
screenshot). When only mocked evidence exists, the report says exactly
that and stops there.

## Owner order 2026-12-25 — do not push failing changes to main
Changes that have not passed their verification are never pushed to main:
no push of failing tests, failing builds, or unverified edits. The gate to
main is a real pass: syntax + regression + integration (+ operational when
applicable) all green on the exact commit being pushed. If verification
fails, the change stays on its working branch or working copy, the failure
is reported, and main receives nothing until it passes. main is only ever
fed verified green.

## Owner order 2026-12-25 — no APK build or install without owner authorization
No APK is built and no APK is installed without the owner's explicit
authorization for that exact action. Building (assembly, signing) and
installing (push to the device) are separate gates, each opened by the
owner's word, one at a time: build authorization does not imply install
authorization. Read-only inspection of existing APKs, builds, and source
stays permitted. On any doubt, stop and ask — never assume the gate is open.

## Owner order 2026-12-25 — complete every accessible verification; no fabricated success
Work continues until every ACCESSIBLE verification is complete — every check
within current gates, permissions, and hardware reach is actually run and
its real result recorded. A genuine Android permission block (root not
granted, secure setting write refused) or hardware block (device absent,
transport down, physical action impossible over the link) is reported with
the exact tool + exact error; success is NEVER fabricated around a real
blocker, and an unverified area is never called verified. Verification
distance is stated honestly: what ran, what could not run and why.

## Owner order 2026-12-25 — objective: permanent reliable ADB recovery, not a port 5555 workaround
The standing objective for ADB is PERMANENT, RELIABLE RECOVERY — a durable
reconnection path through existing pairing, saved host, and scheduled
re-check — NOT a temporary workaround such as forcing port 5555, restarting
adbd, one-off relinks, or any fix that works once and decays. Recovery
approaches are judged by durability: they must survive disconnect, reboot
of state, and time, using only the preserved pairing and existing lanes.
Temporary tricks are not solutions and are never reported as recovery.
