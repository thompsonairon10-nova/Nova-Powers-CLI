# NVIDIA NOCA — Phase 3 qualification checkpoint

Based on Powers main 202fae01bb2db0b824d237159e09b875a39b8a7c and
NVIDIA/NOCA 3e901c089916543881f0ca2b10014e2e4ef0be1e.
This is an opt-in qualification layer, **not a production VM execution route**.
Existing 41 engines, 15 profiles, phone connections and signing stay unchanged.

## CLI

All registered engines are accessible through the existing dispatcher:
`/engine list`, `/engine show universal_interaction`, and
`/engine run universal_interaction interaction {"action":"noca","controller":"terminal","operation":"status"}`.
The other controller names are browser and computer. Use operation probe for
the fixed diagnostic, subject to the canonical approval hold. NOCA-qualified
helper requests are explicit and never translated into generic host operations.

## Guest prerequisites (not provisioned here)

1. Repair the VirtualBox management API on the Mac using local diagnosis. Never
   delete/recreate the existing VM, change pairing, or fall back to the host.
2. Provision the independent NVIDIA controllers from the pinned upstream
   revision in a dedicated Linux guest, using its own desktop/browser shell
   and unprivileged user. Refer to upstream controllers/README.md, and each
   controller README. Disable browser security overrides, shared host mounts,
   clipboard sharing and credential forwarding. Do not install the full agent.
3. Create separate authenticated loopback tunnels. Require TLS verification
   using individual trusted guest-side certificates whose SAN includes localhost.
   Store each bearer token in a separate private 0600 local file. Never commit
   the private key, token or credentials. Verify the guest boot ID out of band.
4. Set NOVA_NOCA_QUALIFICATION=1 locally only after deployment. For each name
   TERMINAL, BROWSER and COMPUTER set NOVA_NOCA_<NAME>_PORT,
   NOVA_NOCA_<NAME>_CA_FILE and NOVA_NOCA_<NAME>_TOKEN_FILE.
   Set NOVA_NOCA_EXPECTED_BOOT_ID to the independently verified guest boot ID.
   Stop and re-qualify after service/guest restarts.

## Evidence and boundaries

Status only verifies authenticated HTTP reachability, not full functionality.
Probe terminal checks a fixed random echo challenge and expected Linux boot ID.
Browser creates a temporary session, visits example.com, verifies page text,
and checks cleanup. Computer obtains a focused root and retained observation ID;
it does not certify a visible screenshot or send input. Different controller
qualifications can overlap; same type busy calls are rejected. Unknown terminal
outcome and uncertain browser cleanup block further same-process calls.
No automatic retries or host fallback. Raw service responses and credentials
are not returned. In-memory uncertainty is lost on process restart; an operator
must reconcile before restarting or re-enabling qualification.

## Remaining before production activation

- Real Mac VM provisioning and independent live tests, including terminal
  cancellation/process-group cleanup, browser ownership and isolation,
  screenshot artifact verification and state-bound input/verification.
- Durable guest/service identity and operation reconciliation; exclusive
  inter-process resource locks, approvals for exact mutating actions, and
  specific capability/scope enforcement.
- Run full live and regression checks, refresh repository knowledge, then push
  the verified finished integration. Do not enable general VM commands or
  claim that this qualification checkpoint is the complete NOCA integration.

## Dedicated terminal helper

Use `/helper show controller:terminal` or
`/helper run controller:terminal interaction {"operation":"probe"}`.
This is a dedicated qualification-only helper. It cannot execute arbitrary
commands, change target, or bypass the existing approval flow. A live
controller deployment and verification are still prerequisites for
production terminal execution.

## Dedicated browser helper

Use `/helper show controller:browser` or
`/helper run controller:browser interaction {"operation":"probe"}`.
It only offers authenticated status and the fixed example.com navigation
qualification. Arbitrary navigation, browser selection, shell commands and
host fallback are not enabled through this qualification helper.

## Dedicated computer helper

Use `/helper show controller:computer` or
`/helper run controller:computer interaction {"operation":"probe"}`.
It checks authenticated guest readiness and a focused retained screen
observation. It does not send input, click, type or select a host display.
Live guest support and desktop permissions still require deployment verification.
