# Nova-Powers Capability Map

This document maps the 15-engine target architecture to the modules and surfaces that exist in this repository. Status labels are intentionally honest: a named module is not, by itself, proof that every acceptance behavior is formalized.

Status key: **Implemented** = live route exists and has been exercised; **Partial** = useful route exists but policy/automation/acceptance coverage is incomplete; **Planned** = architecture target not yet formalized in code.

| Engine | Powers implementation | Status |
|---|---|---|
| Universal Execution | `run_command`, computer exec, process manager, debugger, ADB/phone debug, SSH/Tailscale reach, Node/Python through commands | Implemented |
| Deep Source Intelligence | file read/grep/glob, engines, `deep_audit`, project initialization/maps | Partial — project-map completeness varies |
| Root Cause Debugger | `debug_run`, `verify`, `debug_note`, last-run trail, debugger sessions | Implemented |
| Runtime Intelligence | process manager, computer process/service views, doctor, daemon health endpoints, UI status | Implemented |
| Capability Discovery | local tool lists, skills search, `remote_discover`, service/device probes, MCP status | Implemented |
| Skill Acquisition | `absorb_skill`, `auto_learn`, web/GitHub research, `harvest_session_skill` | Implemented |
| Tool Forge | `evolve_tool`, evolved-tool registry, app forge | Implemented |
| Multi-Agent Orchestration | `delegate`, `delegate_parallel`, `background_run`, `adversarial_swarm`, agent pool, MCP tasks | Partial — external-assistant acceptance remains |
| Model Routing | provider/model selection and session levels | Partial — formal task routing policy remains |
| Persistent Learning | SisterMind, shared memory, journal, skills, project learning, Obsidian records | Implemented |
| Recovery Engine | background-job resume, session recap, self-heal snapshots/rollback | Partial — formal two-failure counter remains |
| Independent Verification | verify/debug tools, syntax checks, delegated adversarial review | Partial — mandatory separate-reviewer gate remains |
| Transaction Engine | git state, self-heal snapshots, syntax rollback | Partial — universal pre/post-change discipline remains |
| Project Continuity | session archive/recap, project workspace/checkpoints, interrupted-job resume | Implemented |
| Creative Engineering | app forge, document/media generators, browser/computer automation, UI builders | Implemented |

## Surfaces

- **Terminal CLI:** `nova-powers.mjs` — interactive Sister controller.
- **MCP:** `nova-powers-mcp.mjs` on the resident daemon; tool contract for phone/other clients.
- **Web UI:** `nova-powers-ui/` plus the separate Nova UI service.
- **Phone:** identity, voice, interface, memory access, phone controls, connection management, and owner authority remain lightweight; heavy execution stays on the PC.
- **Browser:** Sister's persistent Chromium profile lives outside git at `~/.nova-cli/browser-profile`.
- **Voice:** ElevenLabs-backed speech and live voice helpers; secrets remain local/server-side.

## Architecture rule

Nova lives on the phone as the owner-facing identity and control surface. One primary PC worker discovers and coordinates capabilities, executes work, verifies results, and records learning. External assistants may be delegated bounded work but never become the accountable owner of the project.
