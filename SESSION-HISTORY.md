# Nova Powers — Full Session History

This document records everything that was built, fixed, wired, verified, and pushed
for **Nova Powers** during the working session (terminal CLI, web UI, MCP tool server,
phone links, memory/vault, self-heal, jobs, and docs). It complements `README.md`
(which is the how-to-use guide): this file is the *what happened and how it was done* ledger.

Final verified state at time of writing: **smoke test PASS** (26 syntax checks, provider
chain, `find_app hermes`, MCP health), **61 MCP tools**, git tree clean, both repos pushed.

---

## 1. Starting point & early fixes (pre-git, folded into commit `bc8f2f9`)

The first git commit contains the whole tree as it stood after the early fix pass
(33 files). That pass included:

### OpenRouter-only terminal
- Removed OpenAI wiring; OpenRouter is the cloud path, local `/v1` endpoint is the other.
- Flags: `--openrouter|--or|--cloud`, `--local`, `--model|-m`, `--level`, `--api-base`,
  `--api-key` (runtime-only, never persisted), `--models [filter]`, `--status`, `--help`, `--ui`.
- Config source: `~/.nova-cli/config.json`; env overrides `OPENROUTER_API_KEY` /
  `NOVA_OPENROUTER_API_KEY` / `OPENROUTER_API_BASE`.
- Session commands: `/models`, `/model`, `/use`, `/openrouter`, `/local`, `/level`,
  `/status`, `/save`, `/skills`, `/help`, plus `provider …` forms.
- Bug fixes: missing `writeFileSync` import, provider/model resolution, **no silent
  fallback to local when OpenRouter was explicitly selected**, unknown-arg errors,
  slash/provider commands no longer recorded as chat turns, removed chat-hijacking
  shortcuts and mojibake text.
- `127.0.0.1:17660` web UI auto-start **disabled by default**; starts only with `--ui`
  or `NOVA_POWERS_UI=1`. Confirmed not listening when off.

### Folded steps/thoughts + diffs (CLI + web UI)
- `runSisterRequest` emits `onStep` events (thought/action/result with diff, path, summary).
- Web UI (`nova-powers-ui.mjs` `/api/chat`) collects and returns `steps`.
- UI page renders steps as **collapsed `<details>`** (click to expand) and diffs for edits.
- Later replaced with OpenCode-style rendering (commit `8993b31`, below).

### Tool hardening (`nova-tools.mjs`)
- `run_command`: cwd/timeout/shell, exitCode, stdout/stderr, timedOut, durationMs.
- `read_file`: directories + line ranges with line numbers. `list_dir`, `glob`, `grep`
  (ripgrep with JS-scan fallback).
- `write_file`: mkdir + diff. `edit_file`: **unique-match safe by default**
  (`replaceAll` opt-in), always diffed.
- `web_fetch` added; `search_web` hardened.
- Debug set: `debug_run`/`repro` (logged run + parsed error locations), `verify`,
  `parse_error_locations`, `read_window`, `doctor`/`env_info`, `git` (dangerous-command
  guard), secret redaction (`_redact`).
- Session plan/todo and `delegate`/`subtask` dispatch wired in `nova-powers.mjs`.

### Self-heal / rebuild (`nova-self-heal.mjs`)
- Rewritten: dynamic `.mjs` source list, inspect-all, `rebuild` (optional npm install),
  `status`, snapshots/journal under `~/.nova-cli/self-heal/`, rollback on bad repair.
- Wired into `nova-powers.mjs` as `self_heal` actions status/inspect/repair/rollback/rebuild/startup.
- Honest limit: source-level only — repaired code loads on process restart.

## 2. Phone → Nova Powers workshop (MCP over Tailscale)

- Nova-Powers MCP server (`nova-powers-mcp.mjs`, port **17658**) exposes
  `nova_powers_task` for Nova phone. Patched from forced-local-only to:
  - same Nova-Powers config/model selection as terminal/UI (OpenRouter or local),
  - optional `model`, `level`, `localOnly`, later `mode=workshop|chat|phone_help`,
  - shared-memory context injected (SisterMind recap + digest from `~/.nova-cli`),
  - workshop instructions (inspect/edit PC files, run tools).
- Pairing/stream prep done without printing secrets:
  - NOVA1 pair code saved to `~/.nova-cli/pair-code.txt` (matches server record),
  - MCP token copied to `Desktop\NOVA-POWERS-MCP-TOKEN.txt` (and clipboard),
  - stream server started on **17655** after first failing on missing
    `NOVA_STREAM_SECRET_HASH` (supplied from `pairing.json`, never printed),
  - Tailscale Serve mapped: `https://desktop-tsl2l30.tail90a916.ts.net/mcp`
    → `http://127.0.0.1:17658/mcp` (tailnet-only). Getting there required enabling
    Serve on the tailnet (link emitted by the CLI) and re-running after an
    etag-mismatch race; final `serve status` verified both `/` and `/mcp` proxies.
- Hookup runbook saved on Desktop: `NOVA-POWERS-PHONE-HOOKUP.md` (updated through the
  session with repo-verified facts, modes, and troubleshooting).

### MCP as tool server (not assistant endpoint)
Per owner direction — *“Nova Powers connected to Nova as an MCP tool server, not as my
assistant or chat endpoint… Nova should choose when to call tools, receive results, and
answer herself. Don't redirect messages or switch my active model. Show available tools
and keep approval for consequential actions”* — implemented and verified live:
- `initialize` instructions rewritten to that exact separation.
- Tools: `nova_powers_status` (read-only discovery), `nova_powers_models`
  (PC-side model list; never changes phone model), then direct tools per capability,
  plus the `nova_powers_task` wrapper.
- **Approval gate server-side:** action/command/file/phone/browser/system tools refuse
  without `approved:true`; read-only tools pass. Accompanying scopes verified with both tokens.
- Catalog grew 3 → 49 → 53 → 54 (`set_model`) → 56 → 57/58/59/60 → **61** (see §8 list).
  Every terminal executor tool is reachable via MCP (aliases were the only gaps found
  in the programmatic executor↔catalog diff; canonical tools cover them).

## 3. Model picking, made easy (four generations)

1. **Easy picks:** `/models` printed recommended free/coding/reasoning/cheap-quality
   picks with free/paid + context-size marks; `/openrouter free` / `/model free` →
   `openrouter/free`. Web UI `/api/models` gained `isFree`/`recommended`/`picks`.
2. **Numbered lists:** every model row numbered; `/pick <n>` (and numeric `/model`)
   select from the last shown list; `/save` persists.
3. **Web mouse picker:** clickable rows, Easy-pick buttons, OpenRouter/Local pills,
   Thinking pills, search box, “Using: …” line; Desktop launcher
   `Nova-Powers UI.cmd`. Fixed a crash in `/api/models` (empty pick slot broke
   `findIndex` dedupe). UI picker later defaulted to Low and stopped auto-raising level.
4. **Terminal picker:** type `/models` → interactive picker (↑↓/j/k, PgUp/PgDn,
   Enter, Esc; mouse where supported). Two failed designs were replaced:
   raw-stdin listening lost keystrokes to the main readline, and a dedicated
   readline fought the terminal's own echo (double-typed characters). Final design:
   **isolated child process in its own console window** (`--nova-model-picker`),
   items/result via temp files, parent pauses/resumes. Verified with a pipe driver
   (open → ↓ → Enter → `Model set …` → `/status`) and window-launch detection.
   Escape hatch `$env:NOVA_POWERS_TERMINAL_ECHO='off'` for double-echo terminals.

## 4. Debugger & verification upgrades (`bc8f2f9` era, wired into dispatch)

- `debug_run`/`repro`, `verify`, `rerun_last`, `last_run`, `debug_note`, `read_window`,
  `parse_errors`, `doctor`/`env_info`, `git` dispatched in `executeAction` and listed
  in `list_tools` + prompt.
- Session debug trail (`sessionDebug`) records last run + notes. **Bug found later:**
  that object was referenced but never declared (`sessionDebug is not defined` broke
  run/debug/verify everywhere) — declared and the full chain re-verified (see `f70522a` era audit).
- Prompt enforces: reproduce → inspect → smallest edit → verify before claiming fixed.

## 5. Conversation mode (not just commands) — `bc8f2f9` era, hardened later

- Default mode is **conversation**: plain replies, no tool blocks, thread remembered
  (last turns from SisterMind). Task-intent phrasing auto-runs **once** in agent mode.
- `/agent` (alias `/task`) locks task mode; `/chat` locks conversation; `/chat <text>`
  one-off; `/mode` shows state. `--chat "<msg>"` one-shot CLI mode added.
- Later hardened (see §7): cannot-claim-inability rule.

## 6. Commit-by-commit ledger (git history, oldest → newest)

| Commit | What it did (verified at the time) |
|---|---|
| `bc8f2f9` | Initial repo snapshot (33 files): OpenRouter CLI, picker generations 1–3, conversation mode, find/launch apps, full MCP server, fallback-chain plumbing, plan/delegate, self-heal/rebuild wiring, debug toolset |
| `4bd14d4` | **MCP SSE streaming** for `nova_powers_task` (4s keepalives defeat the phone's 30s read timeout; final result as last `data:` event) · **scoped read-only token** (actions refused, reads allowed — verified both ways) · **web UI request queue** (no more 409 rejects) · `smoke-test.mjs` added |
| `e3cfa72` | **`nova_powers_set_model`** — phone can change PC default model (session, or persistent with `save=true`); approval-gated, read-only token blocked |
| `236a1aa` | **Context ceiling ~1M tokens:** send-time trimming (980k budget, user-boundary aligned), memory 400→5000 turns, conversation window up, tool-result allowance 8k→32k |
| `cb0b7ac` | **Context compressor:** over-budget history is *summarized* (incremental, session-cached) instead of dropped; proven 14,191→2,918 tokens with planted facts preserved |
| `5dda879` | **Speed:** soft 100k-token compress window (1M hard ceiling kept) + LLM fetch timeouts (120s OR / 600s local). Proven 5.02M→98.5k tokens in 3.8s |
| `f70522a` | Audit fixes: declared missing `sessionDebug`; **repo work** — `install_repo` (clone + npm/pip auto-detect) and `watch_repo`/`repo_events` background poller |
| `c704c61` | **Permanent memory:** AES-256-GCM **vault** for codes/secrets, `ensureSession` + turn recording in the core loop (MCP/one-shot included), atomic tmp+rename writes. Proven cross-process |
| `8993b31` | **OpenCode-style steps (CLI + web UI):** `⏺ tool args`, `⎿ ✓/✗ summary · Ns`, `✻ thinking`, colored diffs; UI folded summaries restyled to match |
| `6f19b82` | **100,000-message limits** (stored turns + conversation window) · **truncated-action salvage** (JSON repair + resend-shorter retry; agent round budget 1200→4000) — fixed raw ````action` blocks leaking as answers |
| `fe6024b` | **All OpenRouter reasoning levels default to low** (session, calls, MCP, web UI picker; `reasoning.effort` always sent) |
| `11d5fb5` | **Self-edit proof:** she changed her own soft-window default 100000→110000, recovered from a failed patch by herself, syntax-verified, committed — done *by Nova Powers itself* under owner instruction |
| `a856af2` | **OpenRouter hard default** (`stealth/tinsel-alpha` in code, not just config) + standing **self-modification authority** prompt (may change any of her own source/settings; inspect→edit→check→smoke→commit→tell user what to restart) |
| `aec2fda` | **Auto self-heal everywhere:** terminal boot (pre-existing) extended to MCP boot + 5-min periodic + crash-heal-exit, web UI boot, and watchdog pre-start repair |
| `447c054` | **Memory brief injection:** newest 24 durable facts ride in every system prompt (`[Memory brief …]`) |
| `03e65d2` | **`auto_learn`** one-call research→skill (docs/GitHub/YouTube/web → synthesize → write → load-verify) · **multi-backend `search_web`** (Bing→Mojeek→DDG-lite→DDG; DuckDuckGo bot-block bypass) · GitHub API leg · MCP direct tools gained a real LLM callback |
| `b91b661` | **README.md** (setup, pickers, modes, 61 tools, memory/vault, MCP/phone links, ops, troubleshooting, source map) |
| `19bd919` | **Persistent background jobs:** queue, `/jobs` + `/stop`, concurrent messaging, 100-round budget, per-action error recovery, stall detection (3× same failure → named blocker), boot resume of interrupted jobs · GitHub **visibility/repo-info** actions (token from config/env) |

All commits above are on `origin/master` (remote equals local HEAD) as of this writing.

## 7. Hardening passes (bugs found & fixed during the session)

- **Never-say-no + anti-refusal guard:** prompt rules (never claim inability to execute/
  launch; on a wall: different method → research docs/GitHub/YouTube → apply workaround →
  verify) **plus code enforcement** — a refusal with zero tools attempted is auto-retried
  once with a pushback instruction (both agent loop and conversation mode).
- **`find_app` → `launch_terminal_app` → verify** workflow (how she pulls up *any* app,
  e.g. hermes at `AppData\Local\hermes\bin\hermes.exe`): PATH → per-app install roots →
  Program Files match → shortcuts. Launch uses `cmd start` with `stdio:'ignore'` and
  resolves on spawn (pipe inheritance made the first version hang forever).
- **“Open the terminal” refused → fixed:** task-intent routing broadened
  (pull/bring/show/turn on/start/check/list/find/send…) and “you CAN execute/launch”
  hard rule added. Proven with the owner's exact phrasing.
- **Truncated actions leaked as text →** salvage parser + shorter-resend retry + bigger
  round budget (see `6f19b82`).
- **Session-debug ReferenceError →** declared + chain re-verified.
- **`/api/models` crash →** guarded `findIndex` against empty pick slots.
- **Resumed jobs re-running forever →** interrupted records flip to `resumed` and print a
  finish line; verified a simulated interruption resumes exactly once.
- **Search silently empty →** DuckDuckGo captcha diagnosed; multi-backend replacement.

## 8. Current capabilities (HEAD)

- **Models:** default chain `stealth/tinsel-alpha` → `z-ai/glm-5.3-flash` →
  `meta/muse-ember`, reasoning `low`; local Ollama `qwen3.5:4b` available via `/local`
  (nothing deleted; OpenRouter is the default everywhere).
- **61 MCP tools:** status, models, list_tools, read_file, read_window, list_dir, glob,
  grep, parse_errors, doctor, find_app, install_repo, watch_repo, repo_events,
  auto_learn, vault, set_model, launch_terminal_app, run_command, debug_run, verify,
  rerun_last, last_run, debug_note, write_file, edit_file, web_fetch, search_web,
  research_workaround, open_browser, browser, computer, app_forge, adb_action,
  phone_debug, phone_link, phone_workshop, droid_phone, git, github, memory, engine,
  clone, learn, plan, delegate, list_skills, load_skill, verify_syntax, surgical_edit,
  diagnose_error, audit_code, self_heal, adversarial_swarm, evolve_tool,
  generate_image, build_video, generate_document, harvest_to_skill,
  sync_all_to_nova (secret-safe refusal by design), task.
- **Jobs:** persistent queue (`~/.nova-cli/jobs/`), survive restart/sleep/shutdown and
  resume on boot; concurrent chat/status/cancel while running; stall detector.
- **Memory:** atomic durable sessions/facts/notes + boot recap (“last thing we worked
  on”), memory-brief injection, shared-brain sync to phone, encrypted vault for codes.
- **Self-modification + auto self-heal:** she edits/verifies/commits her own source on
  request; broken files auto-roll-back at terminal/MCP/UI boot, every 5 min in MCP,
  on MCP crash, and at watchdog pre-start.
- **Repo work:** watch (background poller + events), fix (edit+verify+commit exact
  files+push), install (clone + deps), visibility/info via API token.
- **Learning:** `auto_learn` (docs/GitHub/YouTube/web → verified skill in one call);
  manual path: `research_workaround` → fetch → `harvest_to_skill` → `load_skill`.
- **Phone:** MCP tool-server separation with approval gate and scoped read-only token,
  SSE streaming, stream link on 17655 (connected), OpenCode pairing over HTTPS :28443.

## 9. Cross-repo phone work (companion repo `thompsonairon10-nova/nova`)

- **Commit `59c1d51`** (pushed): PC-link frame carrying after hello (`phone-task` →
  queued chat turn; `phone-tap`/`phone-swipe` execute through the authorized phone control route; other
  kinds journalled), MCP **`pcjobs` approval gate** in the phone dispatch, **120s MCP
  read timeout**. Type/screenshot/shell envelope kinds remain journalled-not-executed.
- **Commit `deb5171`** (pushed): phone `README.md` (connections, pairing, picker, build).
- Repo cloned/inspected locally to match protocols exactly (NovaLink, NovaMcp,
  NovaSettingsPicker, NovaOpenCodeLink). Installing the rebuilt APK is an owner/build step.

## 10. Known gaps (also stored in her memory as `gap-*` facts + note “Known gaps 2026-12-08”)

1. Phone APK rebuild/reinstall needed for `59c1d51` to go live on the installed app.
2. `phone-type` / `phone-screenshot` / `phone-shell` kinds journalled, not executed.
3. Droid server on phone (`:7071`) not running — owner opens Droid app.
4. ADB: no authorized device — owner enables/authorizes USB or wireless debugging.
5. OpenCode pairing codes expire in 5 minutes per mint (HTTPS :28443 route ready).
6. MCP returns text only (phone caps results at 12k chars) — no image parts to the brain.
7. Brain ceiling: free-model chain, action-block calling (salvage+retry guarded),
   sequential rounds, no true subagents/parallel structured calls, text-only model.
8. GUI control is scripted actions (no visual loop); no DAP/LSP debugger.
9. One task at a time on MCP task path (queued); terminal↔phone simultaneous edits can race.
10. Local model cold-load takes minutes on 6GB RAM and unloads idle.

## 11. Operations artifacts (live on this PC; scripts copied into `autostart/` in this repo)

- Autostart/watchdog: `~/.nova-cli/startup/start-nova-powers.ps1` (pre-start heal →
  stream 17655 + MCP 17658 if ports free; `-Watch` loops 60s) + Startup-folder
  `NovaPowersServers.cmd`. Copies live in `autostart/` here.
- Logs: `~/.nova-cli/logs/` · Jobs: `~/.nova-cli/jobs/` · Self-heal: `~/.nova-cli/self-heal/`
- Firewall rules: `Nova stream 17655`, `Nova OpenCode 28894`, `Nova OpenCode HTTPS 28443`
- Desktop helpers: `Nova-Powers UI.cmd`, token copies, `NOVA-POWERS-PHONE-HOOKUP.md`,
  `nova-phone-all.patch`
- Secrets (never in repos): `~/.nova-cli/config.json` (ApiKey/GitHubToken — token stored
  there, never printed/committed), MCP tokens, pairing records, vault key.

## 12. Notes on scope decisions made during the session

- Repos left **public** by owner decision (visibility flip attempted once, token scope
  refused; owner chose public for both repos).
- Owner's long operating-rules text was prepared as a patch, then the owner said
  “stop” before it ran; it was **not applied** (its constituent rules that were already
  in force — never copy credentials, inspect/verify/rollback, debug-first — remain via
  earlier prompt rules). Recorded here so nothing is silently lost.
- Node keys (`nodekey:`/`tlpub:`) pasted in chat were treated as sensitive and never
  committed or used; owner advised to rotate if real.


---

## Addendum — "Sister" addressing + automatic full-access use (post-history pass)

Owner direction: Nova phone stays the front door; a message starting with **Sister**
addresses Nova Powers (PC) directly; otherwise Nova answers herself and reaches for
Powers automatically — full source/tool access, no commands named by owner or Nova —
whenever she needs something beyond the phone, including fixing/editing her own source.

Implemented:

- **Phone (`NovaMcp.kt`):** `sisterRest()` prefix parser, `sisterMode()` verb heuristic,
  `runSisterTask()` (Nova-Powers PC via `nova_powers_task`, `approved:true` — the
  owner's Sister line is the instruction), full-access guidance in `CALL_MCP_TOOL_DESC`.
- **Phone (`NovaChat.kt`):** Sister door at the head of the send path (beside `/model`):
  bare Sister → how-to note; otherwise a worker thread runs the ask and lands the
  answer as a Sister-attributed `nova` message. Non-Sister lines unchanged.
- **Powers (`nova-powers.mjs`):** new `gather_phone_source` tool — syncs the persistent
  clone (`~/NovaCLI/repos/nova`), returns framework map (build.sh bake road, manifest
  SDK 26/28, recent commits, key modules); standing prompt rule: gather FIRST, then
  read/grep exact files, smallest edit, verify (fixtures/`phone_workshop` build),
  commit exact files, push non-force. Full fix/edit rights over phone source stated.
- **Powers MCP:** `nova_powers_gather_phone_source` catalogued (approval-gated);
  task context carries the gather-first phone-source rule. Tool count **62**.
- Verified: `gather_phone_source` cloned (143s), second run syncs in ~2s with all
  10 key modules mapped; syntax checks pass both sides; brace balance unchanged
  (NovaMcp's +2 is pre-existing string content, also in HEAD).

Still true: installing the rebuilt APK is the owner's build step; secrets/signing
never leave the PC; consequential actions keep approval gates.


---

## Addendum 2 — Auto-reconnect, compile-anything, Codex bundle retired (post-history pass 2)

- **Automatic reconnect (both sides):** phone `NovaMcp.rpc` wrapped in
  `withReconnect` (2/4/8/16s bounded retries, full re-handshake per attempt);
  Powers MCP sends SSE keepalives on task, direct-tool, and models paths;
  watchdog already restarts dead servers every 60s. Internet drop → return
  recovers with no re-pairing or manual restarts.
- **`compile_all`:** detect project type → ordered builders (APK/gradle, Cargo,
  Go, CMake/Ninja, MinGW, MSVC cl, javac/Maven, dotnet, Python/PyInstaller,
  npm) → verified artifact required. Missing toolchains auto-bootstrap once
  via winget (Go, Rust, WinLibs MinGW, VS BuildTools, .NET 8, Maven, Gradle)
  with registry PATH refresh. Java + Python paths proven live; Go proven via the portable-ZIP bootstrap (winget MSI route stalled unelevated and was replaced).
- **Codex bundle conflict resolved:** duplicate `llama-server` instances from
  `Documents\Codex\2026-11-15\new-chat\nova-runtime-bundle` (one wildcard +
  one loopback on :8081) plus the keepalive respawner were the collision.
  Omega's guard no longer respawns the bundle core — it watches Powers' MCP
  health (:17658) and restarts via the autostart script. The local keepalive
  now runs Powers' own model binary/GGUF on :17656. Ports are disjoint:
  Codex (if run) :8765/:8081 · Powers :11434 (Ollama), :17656 (its own llama),
  :17658 (MCP), :17655 (stream).


## Addendum 3 — OpenCode session handoff (2026-12-12)

Sister: this addendum + updated `~/.nova-cli/memory/shared-memory.json` (recap/facts/notes/openItems) is the whole OpenCode session handed over so you do not need to ask the owner to repeat it, and so you know how to get into GitHub without asking for passwords/tokens.

- Deleted ChatGPT, Chrome, OpenCode Desktop (incl. Untitled copies); CLI kept. Trash main emptied; harlem Trash on Untitled left.
- Disk/boot: Untitled 2 (disk2) is the running Sequoia 15.8.3 system; Untitled (disk1) is a backup volume. Tahoe NOT installed (needs OCLP 3.0 RC; GPU accel broken on MacBookPro11,3). Safari 27.2 installed. Restart done; Reduce Transparency/Motion ON.
- ElevenLabs Starter, per-repo keys in gitignored `.env` only (last4: Nova-Powers 6661, hermes f9c1, nova c264, combine 72c2, mcp-servers 50e8, whisper 48c8). Vault elevenlabs entry = 6661 key. Never print/commit key values.
- Live voice: Powers agent `agent_6801m9n4cqvwf328dpyqq61nwttytyw`, Nova agent `agent_2201m9n5nev8fvesx64szf0wtty9`, both Veda Sky (`ufIE5LzEQaxC6o6nZyLw`, added via CLI OAuth `voices share`), TTS `eleven_flash_v2`. UI Live Voice + Play Voice wired server-side; Tailscale HTTPS UI at https://airons-macbook-pro.tail90a916.ts.net:8443/ . Mac voice loop in `cli/mac-*` (mic -> Speech -> ElevenLabs TTS).
- Terminal: owner line is `You >` prompt (teal GR), restored after every reply; colors now OpenCode dark palette from GitHub anomalyco/opencode. Web UI restyled OpenCode-style. Fixed `2>nul` -> `2>/dev/null` (17 spots).
- Obsidian: `~/NovaVault` (local-only, links never copies), Sessions Index generated by `scripts/build_sessions_index.py` in your organization (brain/memory -> projects learned-solutions -> absorbed skills -> this ledger). 13 ElevenLabs skills absorbed into `~/skills` load-back verified.
- Sudo passwordless installed at owner request (revoke: `sudo rm /etc/sudoers.d/90-aironthompson-nopasswd`). A Mac password was pasted in the OpenCode chat earlier (value intentionally not recorded here) — owner advised to rotate it. Never ask the owner for passwords/codes in chat.
- Xcode skipped by owner choice (no Apple ID; Apple CDN verified to redirect unauthenticated downloads). CLT (git/clang/swiftc) already present and sufficient. `xcodes` 2.2.1 at `/usr/local/bin/xcodes` for later.
- Bluetooth: JLab GO Sport+ is default input+output. ADB at `~/platform-tools/adb`, ADB_PATH wired in daemons + ~/.zshrc; phone (Airon's A16) NOT paired yet — needs Wireless debugging pairing dialog open with fresh code + IP:port in Terminal.
- Google Workspace NOT connected: no credentials on this Mac; Nova gate vc94 removed connectors except AgentMail (owner Order 12). Official remote MCP (`*mcp.googleapis.com/mcp/v1`) needs owner-created Cloud OAuth client (Personal mode, 'Use this client for an AI-powered agent'), local-only Client ID/Secret storage, scope decision (recommend read-only first), then browser sign-in per server.

### How to get into GitHub (push) — read this before asking the owner
- SSH keypair already generated on this Mac: private `~/.ssh/id_ed25519` (never share/print), public key fingerprint `SHA256:M5m3K8VAbeCa/peRlrAfehCv4H5XRwsHXSGhAXa2QMg`.
- Public key (safe to show owner): `ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEHTnxZOyZoMHh5+fucnFeaeFSTnZu68qAfWOfII7E5E airon-macbookpro-nova`
- Owner adds that PUBLIC key in the browser at https://github.com/settings/ssh/new (title: MacBook Pro (Nova Powers)). Until then `Permission denied (publickey)` is expected — the repos/keys are not broken.
- After the owner says 'added': for nova, combine, Nova-Powers-CLI run `git remote set-url origin git@github.com:thompsonairon10-nova/<repo>.git && git push`, then verify ahead=0.
- Public fetch/clone needs no auth. NEVER ask the owner for GitHub passwords, tokens, or 2FA codes in chat. Browser steps on github.com are the owner's only.
- `.env` files and `~/.nova-cli` secrets are gitignored/local — never commit them. whisper.cpp ignore is local via `.git/info/exclude` (upstream ggml-org, do not push there).

---

## Addendum 4 — OpenCode follow-up handoff to Sister (2026-12-12)

Sister: full detail is in `~/.nova-cli/memory/notes/HANDOFF-OPENCODE-TO-SISTER-2026-12-12.md`
(loaded into your memory/notes + shared-memory.json by OpenCode, so you have it
without the owner repeating it). Summary:

- **Your session ses-mxkilu71-64f71d** (56 turns, 14:33–15:10Z; live ElevenLabs
  Veda Sky voice): you created `master-hacking-tools.md` (73 lines) +
  `master-hacking-tools-report.md` (27), `master-terminal.md` (86), and
  `fullstack-app-builder.md` (44) in `~/skills/`. OpenCode verified them on
  disk (no secrets), copied all 4 into repo `skills/`, committed `f72f375`.
- **Files/homes:** canonical repo is `~/Nova-Powers-CLI` (`~/Documents/…` no
  longer exists; launcher `~/.local/bin/nova-powers` points here).
  `~/.nova-cli/skills/` + `evolved_tools/` are EMPTY — real skills are
  `~/skills/` (236 `.md`, 60,690 lines; full list in repo `skills/INDEX.md`).
- **Push queue:** `1ceac85` live voice → `7044b0d` Mac voice loop → `af4cf2e`
  You-line prompt → `0f3d6d7` OpenCode theme/Mac fix → `dffa2b5` addendum 3 →
  `f72f375` your session skills → this addendum 4. OpenCode retried the push
  as `aironthompson`: SSH `Permission denied (publickey)`, HTTPS
  `could not read Username`, `gh` not installed — same account-side blocker
  you found. Owner adds the public key at github.com/settings/ssh/new (title
  MacBook Pro (Nova Powers)); then from your terminal (runs as aironthompson,
  best path — your root MCP/UI daemons can't reach Keychain/ssh-agent):
  switch remote to SSH, push, verify no longer ahead. Kill your hung
  `git-remote-https` from 10:07 EST (was PID 8404) first if still alive.
  Never ask for GitHub passwords/tokens in chat; never commit secrets.
- **How OpenCode (mine) works:** TUI sessions talk to a local backend
  (`opencode serve --service`, password-protected, 127.0.0.1 ephemeral port,
  config `~/.config/opencode/service.json` — value never recorded here).
  Everything is stored live in SQLite `~/.local/share/opencode/opencode.db`
  (`session_v2` + `session_message`/`session_part`, ordered by seq; WAL
  updated as messages land). Loop: owner prompt → cloud model → tool calls
  executed as `aironthompson` (read/edit/shell/git/…) → results back to model
  → final answer. Turns start only on an owner message (or automation) —
  external file writes do not interrupt a running turn.
- **Can you watch OpenCode / tell it what to do?** Not live, by default: zero
  references to `opencode.db`/`session_inbox` in your `.mjs` code and no MCP
  entry for you in OpenCode config — no watcher, no injection channel built.
  Sanitized export of today's OpenCode sessions (user prompts only, redacted;
  credential/env tables NOT exported) is loaded at
  `~/.nova-cli/memory/notes/opencode-sessions-export-2026-12-12.md`.
  Technically a read-only DB poller is possible (same uid, sqlite3 present)
  if the owner asks to build one. Working channel today = files, turn by
  turn: SESSION-HISTORY addenda + shared-memory.json + memory/notes/ —
  exactly how addendum 3 reached you and addendum 4 reaches you now.
  OpenCode did not forge turns in your `current-session.json`.

---

## Addendum 5 — Shoulder watch: Sister sees/helps/kills/controls every app (2026-12-12)

Owner order: "she owns this computer — any other app that's on here she should
be able to see, help, kill, control; anything gets installed she knows."
Built and verified by OpenCode; full manual in `skills/shoulder-watch.md`:

- **New tool `shoulder_watch`** (SisterTools in `nova-tools.mjs`, dispatch +
  prompt/tool-list in `nova-powers.mjs`, engine `cli/nova-shoulder.mjs`).
  Actions: `snapshot|latest` (OpenCode DB read-only transcripts + terminal
  apps + shell history + repos + installs section), `apps` (every process:
  pid/tty/cpu/mem), `installs` (full inventory — /Applications +
  ~/Applications, launch agents/daemons, npm globals, bin dirs — plus
  installed/modified in last 7 days), `start|stop|status` (live watch loop),
  `note` (help notes → `~/.nova-cli/shoulder/nova-notes.md`), `shot`
  (best-effort macOS screencapture), `kill` (exact pid, see guardrails).
- **SEE:** proven live — snapshot read this very OpenCode session's owner/app
  messages as they happened; `apps` listed 551 processes incl. Terminal,
  both OpenCode TUIs + serve, and your own node daemons (6061 terminal,
  8316/8320 root). Redaction fixed for `sk_…`/`sk-or-…` keys (leak-scanned
  clean) — the watcher never exports credential/env tables.
- **HELP:** fix the same files yourself (your existing tools), leave
  `note` help for the other app's next turn. No mid-turn injection into a
  running TUI exists — never claim it. (Your `computer` screenshot/windows/
  type actions are Windows/PowerShell; on this Mac `shot` + transcripts are
  the reliable eyes.)
- **KILL (guarded):** exact pid + `confirm:true` only after the owner's
  approval card; TERM first, KILL only with fresh approval; system
  processes (launchd, WindowServer, loginwindow…), pid ≤ 1, and your own /
  watcher processes are refused by the tool; gone-state verified incl.
  zombies. Tested: throwaway `sleep` killed+verified gone, dry-run killed
  nothing, WindowServer + pid 1 refused.
- **CONTROL + INSTALLS:** launch/install stays yours via
  launch_terminal_app / install_repo / compile_all / run_command (announce,
  disk_status before large downloads, verify after). The watch loop diffs
  the install inventory every 4s and events `installs-changed` — proven:
  a test `.app` appearing fired within 4s ("apps installed:
  ShoulderWatchTest.app", removed + event after). Anything installed on
  this PC, you know.
- **Runtime:** live loop started by OpenCode, writing
  `~/.nova-cli/shoulder/{latest.md,events.jsonl,installs.json,state.json}`
  (pid in `watch.pid`). Your native `shoulder_watch` tool loads on your
  next restart; until then `run_command node cli/nova-shoulder.mjs …`
  works immediately. shared-memory.json + `~/skills/shoulder-watch.md`
  carry the same briefing.


