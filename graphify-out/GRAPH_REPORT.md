# Graph Report - Nova-Powers-CLI  (2026-12-17)

## Corpus Check
- 123 files · ~1,539,300 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .plist 6, .cmd 3, (none) 2)

## Summary
- 2101 nodes · 4967 edges · 104 communities (74 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `594ff6d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nova-stream-server.mjs
- nova-powers.mjs
- nova-rag.mjs
- Nova.ps1
- nova-mind.mjs
- mac-voice-gemini-live.py
- Limit-Text
- desktop-preferences-checkpoint.test.mjs
- powers tool: read_file
- Invoke-NovaCommandRow
- powers tool: write_file
- nova-shoulder.mjs
- isThemeFancy
- Write-WorkshopJournal
- nova-antigravity.mjs
- nova-recovery.mjs
- handleInput
- runSisterRequestInner
- fancy-server.mjs
- Invoke-FallbackTurn
- nova-sister-worker.mjs
- package.json
- nova-capabilities.mjs
- nova-phone-workshop.mjs
- nova-phone-bridge.mjs
- powers tool: git
- nova-hermes.mjs
- nova-engines.mjs
- nova-pc-display.mjs
- README.md
- nova-tools.mjs
- nova-phone-debug.mjs
- TapHandler
- Send-ChatTurn
- nova-chat.mjs
- executeActionInner
- Invoke-GogConnectFlow
- nova-browser.mjs
- nova-codex.mjs
- json
- steps
- nova-droid-mcp.mjs
- powers tool: computer
- Run-LinkWatcher
- Invoke-FileGate
- nova-transaction.mjs
- powers tool: plan
- nova-tool-catalog.mjs
- nova-github.mjs
- Imap-Connect
- nova-supervisor.mjs
- power10-standards.mjs
- nova-powers-mcp.mjs
- smoke-test.mjs
- models-ui.js
- ref_node_fs
- powers_watchdog.py
- graph-documents.py
- nova-search-results.mjs
- nova-omega.mjs
- Invoke-ToolBrowser
- Invoke-CallCommand
- powers tool: run_command
- document-code-safety.py
- mac-voice-live.sh
- nova-debugger.mjs
- nova-omni.mjs
- nova-level5.mjs
- ADAPTIVE-RUNTIME.md
- nova-job-state.mjs
- powers tool: plan
- powers tool: computer
- nova-terminal-catalog.mjs
- README.md
- powers tool: opencode
- powers tool: browser
- repository
- powers tool: clone
- update-code-graph.sh
- ref_node_path
- refresh-repository-knowledge.sh
- document-catalog.mjs
- nova-supervisor.mjs
- powers tool: github
- setup-obsidian-vault.sh
- powers tool: doctor
- test1_phone_probe.sh
- mic-rig.sh
- motion-rig.sh
- watch-rig.sh

## God Nodes (most connected - your core abstractions)
1. `powers tool: read_file` - 67 edges
2. `Write-WorkshopJournal()` - 61 edges
3. `Limit-Text()` - 60 edges
4. `powers tool: write_file` - 57 edges
5. `Invoke-NovaCommandRow()` - 55 edges
6. `Say-Step()` - 54 edges
7. `Invoke-NovaTool()` - 49 edges
8. `handleInput()` - 47 edges
9. `Say-Warn()` - 46 edges
10. `powers tool: search_files` - 36 edges

## Surprising Connections (you probably didn't know these)
- `source-graph-documents` --mentions_tool--> `powers tool: run_command`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs
- `auteur` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/auteur.md → nova-tool-catalog.mjs
- `computer-use` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/computer-use.md → nova-tool-catalog.mjs
- `subagent-driven-development` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/subagent-driven-development.md → nova-tool-catalog.mjs
- `baoyu-article-illustrator` --mentions_tool--> `powers tool: write_file`  [EXTRACTED]
  skills/baoyu-article-illustrator.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (104 total, 30 thin omitted)

### Community 1 - "nova-stream-server.mjs"
Cohesion: 0.07
Nodes (61):
- `acquireLedgerLock()`
- `atomicWriteAllRoots()`
- `atomicWriteSync()`
- `attachClient()`
- `broadcast()`
- `checkWhoisIdentity()`
- `claimEnvelope()`
- `clients (+53 more)`

### Community 2 - "nova-powers.mjs"
Cohesion: 0.04
Nodes (60):
- `runAgentPool()`
- `compressToolHistory()`
- `NOVA_LOGO_ART_LINES`
- `NOVA_LOGO_WIDTH`
- `BANNER_FONT`
- `bgJobs`
- `cfg`
- `CONTEXT_TOKEN_BUDGET (+52 more)`

### Community 3 - "nova-rag.mjs"
Cohesion: 0.06
Nodes (57):
- `collectAntigravity()`
- `collectHermes()`
- `collectOpenCode()`
- `collectPowers()`
- `hermesBin()`
- `HOME`
- `isoFromMs()`
- `learnSync() (+49 more)`

### Community 4 - "Nova.ps1"
Cohesion: 0.06
Nodes (52):
- `Add-WorkaroundDuty()`
- `Collect-Uia()`
- `Copy-StartMenuShortcutToDesktop()`
- `Do-Turn()`
- `Ensure-Win()`
- `Find-ToolJson()`
- `Get-BrainStatePlainWord()`
- `Get-BrainStateSummary() (+44 more)`

### Community 5 - "nova-mind.mjs"
Cohesion: 0.06
Nodes (66):
- `adb()`
- `adbBinary()`
- `archiveCurrent()`
- `beginSession()`
- `BRAIN`
- `clean()`
- `CURRENT`
- `digest() (+58 more)`

### Community 6 - "mac-voice-gemini-live.py"
Cohesion: 0.15
Nodes (8):
- `_evt()`
- `load_key()`
- `main()`
- `mic_cb()`
- `recv_loop()`
- `send_loop()`
- `signed_url()`
- `spk_cb()`

### Community 7 - "Limit-Text"
Cohesion: 0.13
Nodes (36):
- `Convert-VttToText()`
- `Get-LanguageForExtension()`
- `Get-WorkshopExe()`
- `Get-YouTubeId()`
- `Get-YouTubeTranscript()`
- `Get-YtDlpTranscript()`
- `Invoke-CliCapture()`
- `Invoke-GogCli() (+28 more)`

### Community 8 - "desktop-preferences-checkpoint.test.mjs"
Cohesion: 0.17
Nodes (22):
- `canAutoRecover()`
- `claimRecovery()`
- `dirDefault`
- `isRecoveryRead()`
- `listBackground()`
- `pathFor()`
- `processAlive()`
- `readBackground() (+14 more)`

### Community 9 - "powers tool: read_file"
Cohesion: 0.05
Nodes (31):
- `powers tool: grep`
- `powers tool: read_file`
- `powers tool: search_files`
- `agent-merge-conflict-arbiter`
- `antigravity-cli`
- `arxiv`
- `ast-grep`
- `baoyu-article-illustrator (+23 more)`

### Community 10 - "Invoke-NovaCommandRow"
Cohesion: 0.11
Nodes (55):
- `C-Seq()`
- `Complete-LiveStep()`
- `Ensure-Adb()`
- `Ensure-GmailSetup()`
- `Ensure-GoogleCredential()`
- `Find-HelperAdb()`
- `Format-StepLine()`
- `Get-AdbPath() (+47 more)`

### Community 11 - "powers tool: write_file"
Cohesion: 0.05
Nodes (23):
- `powers tool: hermes`
- `powers tool: write_file`
- `architecture-diagram`
- `auteur`
- `baoyu-infographic`
- `cloudflare-temporary-deploy`
- `computer-use`
- `concept-diagrams (+15 more)`

### Community 12 - "nova-shoulder.mjs"
Cohesion: 0.13
Nodes (32):
- `appendEvent()`
- `BLOCKED_KILL`
- `buildSnapshot()`
- `clip()`
- `collectNewEvents()`
- `dbQuery()`
- `dirNames()`
- `doKill() (+24 more)`

### Community 13 - "isThemeFancy"
Cohesion: 0.11
Nodes (29):
- `bootInfoEntries()`
- `colorizeInfoLine()`
- `ctxEstimateTokens()`
- `drainQueue()`
- `fmtClockTime()`
- `fmtSecs()`
- `fmtTokCount()`
- `gitShortHash() (+21 more)`

### Community 14 - "Write-WorkshopJournal"
Cohesion: 0.18
Nodes (29):
- `Add-FeedLine()`
- `Add-MakerNote()`
- `Copy-SeedIfAbsent()`
- `Enter-StoreLock()`
- `Exit-StoreLock()`
- `Get-ProactiveState()`
- `Get-RoutinesStore()`
- `Get-RoutineState() (+21 more)`

### Community 15 - "nova-antigravity.mjs"
Cohesion: 0.13
Nodes (25):
- `AGY_BIN`
- `antigravityAction()`
- `authFailed()`
- `CLI_DIR`
- `extractTurnOutput()`
- `HOME`
- `loadAliases()`
- `longestText() (+17 more)`

### Community 16 - "nova-recovery.mjs"
Cohesion: 0.13
Nodes (20):
- `approvalCard()`
- `consumeApproval()`
- `hmac()`
- `mintApproval()`
- `store`
- `verifyApproval()`
- `buildAutoLearnCall()`
- `shouldAutoLearn() (+12 more)`

### Community 17 - "handleInput"
Cohesion: 0.13
Nodes (25):
- `abortActiveRun()`
- `geminiBridgePids()`
- `geminiEnvKeyPresent()`
- `geminiLiveStatus()`
- `handleAppCommand()`
- `handleBrowserCommand()`
- `handleDebugCommand()`
- `handleEngineCommand() (+17 more)`

### Community 18 - "runSisterRequestInner"
Cohesion: 0.11
Nodes (25):
- `callLLM()`
- `completionState()`
- `executeAction()`
- `fitContext()`
- `isCompletionClaim()`
- `isHardRefusal()`
- `isRefusalReply()`
- `professionalBlocker() (+17 more)`

### Community 19 - "fancy-server.mjs"
Cohesion: 0.13
Nodes (24):
- `bodyOf()`
- `cliStoreFile()`
- `GEMINI_BRIDGE`
- `GEMINI_VENV_PY`
- `geminiKeyPresent()`
- `geminiPids()`
- `geminiStatus()`
- `phoneSteps (+16 more)`

### Community 20 - "Invoke-FallbackTurn"
Cohesion: 0.10
Nodes (48):
- `Add-FallbackQueueJob()`
- `Adopt-BrainCard()`
- `Ask-ForKey()`
- `Ask-ForLocalModel()`
- `Ask-ForModel()`
- `Ask-ForProvider()`
- `Confirm-BrowserUpload()`
- `Ensure-LocalManualServer() (+40 more)`

### Community 21 - "nova-sister-worker.mjs"
Cohesion: 0.09
Nodes (34):
- `activeJobs`
- `appendStep()`
- `archiveMove()`
- `CLI_ROOT`
- `delay()`
- `doneJobs`
- `ensureLocalModel()`
- `HOME_CLI (+26 more)`

### Community 22 - "package.json"
Cohesion: 0.06
Nodes (33):
- `author`
- `bugs`
- `url`
- `dependencies`
- `@elevenlabs/client@^1.42.0`
- `playwright@^1.65.2`
- `playwright-core@^1.65.2`
- `ws@^8.23.1 (+25 more)`

### Community 23 - "nova-capabilities.mjs"
Cohesion: 0.15
Nodes (18):
- `ASSISTANT_DEFS`
- `buildAssistantArgs()`
- `buildCapabilityRegistry()`
- `candidatePaths()`
- `discoverAssistants()`
- `findExecutable()`
- `listSkillNames()`
- `NovaCapabilities (+10 more)`

### Community 24 - "nova-phone-workshop.mjs"
Cohesion: 0.17
Nodes (21):
- `getWorkshopSigningEnvironment()`
- `KEYSTORE`
- `ROOT`
- `workshopPassword()`
- `ADB`
- `APK`
- `BASH_CANDIDATES`
- `bashPath() (+13 more)`

### Community 25 - "nova-phone-bridge.mjs"
Cohesion: 0.09
Nodes (19):
- `Ensure-LocalModel()`
- `Test-Model()`
- `Get-Elevated()`
- `Test-PortFree()`
- `Write-Status()`
- `Repair-BrokenSources()`
- `Start-ServersOnce()`
- `Test-PortFree() (+11 more)`

### Community 26 - "powers tool: git"
Cohesion: 0.07
Nodes (19):
- `powers tool: capabilities`
- `powers tool: git`
- `powers tool: list_tools`
- `powers tool: memory`
- `apple-notes`
- `code-wiki`
- `darwinian-evolver`
- `dynamic-workflow (+11 more)`

### Community 27 - "nova-hermes.mjs"
Cohesion: 0.21
Nodes (18):
- `BIN_CANDIDATE`
- `CLI_DIR`
- `hermesAction()`
- `HOME`
- `INSTALLER_BIN`
- `loadAliases()`
- `mcpSdkInstalled()`
- `metadataAction() (+10 more)`

### Community 28 - "nova-engines.mjs"
Cohesion: 0.10
Nodes (22):
- `servers`
- `SisterAppForge`
- `TEMPLATES`
- `adb()`
- `adbBinary()`
- `BROWSER_EXES`
- `cap()`
- `ps() (+14 more)`

### Community 29 - "nova-pc-display.mjs"
Cohesion: 0.11
Nodes (31):
- `desktopGeometry()`
- `desktopLease()`
- `dir`
- `exec`
- `file`
- `keys`
- `normalizePointer()`
- `ownerDesktopInput() (+23 more)`

### Community 30 - "README.md"
Cohesion: 0.08
Nodes (30):
- `powers tool: app_forge`
- `powers tool: audit_code`
- `powers tool: build_video`
- `powers tool: compile_all`
- `powers tool: diagnose_error`
- `powers tool: droid_phone`
- `powers tool: edit_file`
- `powers tool: engine (+22 more)`

### Community 32 - "nova-phone-debug.mjs"
Cohesion: 0.24
Nodes (11):
- `adb()`
- `ADB_PATH`
- `adbBinary()`
- `cap()`
- `deviceList()`
- `ensure()`
- `packageVersion()`
- `pidOf() (+3 more)`

### Community 33 - "TapHandler"
Cohesion: 0.09
Nodes (11):
- `AppKit`
- `ApplicationServices`
- `AVFoundation`
- `doRecord()`
- `TapHandler`
- `Foundation`
- `fail()`
- `postKey() (+3 more)`

### Community 34 - "Send-ChatTurn"
Cohesion: 0.31
Nodes (11):
- `Ensure-Language()`
- `Ensure-Tool()`
- `Find-LanguageRow()`
- `Find-ToolRow()`
- `Get-ScoopExePath()`
- `Get-WingetExePath()`
- `Initialize-WorkshopRegistries()`
- `Install-RegistryRoute() (+3 more)`

### Community 35 - "nova-chat.mjs"
Cohesion: 0.16
Nodes (12):
- `args`
- `cfg`
- `CFG_FILE`
- `connect()`
- `nova()`
- `pinnedAgent()`
- `rl`
- `save() (+4 more)`

### Community 36 - "executeActionInner"
Cohesion: 0.13
Nodes (21):
- `approvalHold()`
- `destructiveCommandText()`
- `executeActionInner()`
- `fetchOpenRouterModels()`
- `handleProviderCommand()`
- `interactiveModelPick()`
- `journalAdbResult()`
- `listBackgroundJobs() (+13 more)`

### Community 37 - "Invoke-GogConnectFlow"
Cohesion: 0.24
Nodes (18):
- `Fail-GogConnect()`
- `Get-GcloudAccount()`
- `Get-GcloudPath()`
- `Get-GogAccount()`
- `Get-GogConnectState()`
- `Get-GogConnectStatusText()`
- `Get-GogExePath()`
- `Install-Gcloud() (+10 more)`

### Community 38 - "nova-browser.mjs"
Cohesion: 0.14
Nodes (14):
- `bundledInstalled()`
- `bundledRoot()`
- `cap()`
- `DEFAULT_TIMEOUT`
- `ENGINES`
- `ensure()`
- `HEADLESS`
- `loadPlaywright() (+6 more)`

### Community 39 - "nova-codex.mjs"
Cohesion: 0.24
Nodes (14):
- `authFailed()`
- `CLI_DIR`
- `CODEX_BIN`
- `codexAction()`
- `HOME`
- `loadAliases()`
- `metadataAction()`
- `pickSessionId() (+6 more)`

### Community 40 - "json"
Cohesion: 0.12
Nodes (4):
- `main()`
- `parse_ps_lines()`
- `vis_len()`
- `literal()`

### Community 41 - "steps"
Cohesion: 0.14
Nodes (13):
- `jobs`
- `smoke`
- `name`
- `on`
- `pull_request`
- `push`
- `runs-on`
- `steps (+5 more)`

### Community 42 - "nova-droid-mcp.mjs"
Cohesion: 0.24
Nodes (12):
- `callRpc()`
- `CONFIG_FILE`
- `configureDroidFromPrompt()`
- `droidPhone()`
- `post()`
- `readConnection()`
- `redact()`
- `rpcMessage() (+4 more)`

### Community 43 - "powers tool: computer"
Cohesion: 0.17
Nodes (11):
- `10. Micro Discipline Techniques / Reducing Friction`
- `10 Powerful Things From YouTube — Professional List`
- `1. Discipline as Self-Love`
- `2. Build a New Identity`
- `3. Environmental Cues`
- `4. Loss Aversion`
- `5. Systems Over Motivation / Building Automated Systems`
- `6. Sustainable Routines (+3 more)`

### Community 44 - "Run-LinkWatcher"
Cohesion: 0.06
Nodes (77):
- `Add-StreamStepFile()`
- `Close-InterruptedJobs()`
- `ConvertFrom-PointB64()`
- `ConvertTo-Base64Url()`
- `ConvertTo-PointB64()`
- `Drain-PCOutbox()`
- `Ensure-LinkSecret()`
- `Ensure-SharedLinkDirs() (+69 more)`

### Community 45 - "Invoke-FileGate"
Cohesion: 0.23
Nodes (16):
- `Copy-GateTree()`
- `Get-GateBaseline()`
- `Get-GateConfig()`
- `Get-GateFailingTests()`
- `Get-GateImports()`
- `Get-GatePython()`
- `Get-GateQuoted()`
- `Get-GateRoot() (+8 more)`

### Community 46 - "nova-transaction.mjs"
Cohesion: 0.27
Nodes (11):
- `auditChangeSet()`
- `collectFiles()`
- `listTransactions()`
- `NovaTransaction`
- `readManifest()`
- `restoreTransaction()`
- `safeTxId()`
- `sha256() (+3 more)`

### Community 47 - "powers tool: plan"
Cohesion: 0.15
Nodes (10):
- `startNovaPowersUi()`
- `DEFAULT_SOURCES`
- `latestSnapshotHash()`
- `listSourceFiles()`
- `NovaSelfHeal`
- `pruneSnapshots()`
- `ROOT`
- `safeFile() (+2 more)`

### Community 48 - "nova-tool-catalog.mjs"
Cohesion: 0.09
Nodes (28):
- `powers tool: absorb_skill`
- `powers tool: adb_action`
- `powers tool: adversarial_swarm`
- `powers tool: antigravity`
- `powers tool: background_jobs`
- `powers tool: background_result`
- `powers tool: background_run`
- `powers tool: debug_note (+20 more)`

### Community 49 - "nova-github.mjs"
Cohesion: 0.17
Nodes (14):
- `counts`
- `imp()`
- `results`
- `ROOT`
- `TMP`
- `clean()`
- `execFile`
- `ghRepo() (+6 more)`

### Community 50 - "Imap-Connect"
Cohesion: 0.15
Nodes (23):
- `Convert-HtmlToText()`
- `Decode-BodyText()`
- `Decode-MimeWord()`
- `Format-MailItems()`
- `Get-GmailCreds()`
- `Get-MailEncoding()`
- `Get-MimeText()`
- `Imap-Close() (+15 more)`

### Community 51 - "nova-supervisor.mjs"
Cohesion: 0.25
Nodes (7):
- `chain`
- `forward()`
- `PORT`
- `readToken()`
- `rl`
- `token`
- `TOKEN_FILE`

### Community 52 - "power10-standards.mjs"
Cohesion: 0.12
Nodes (16):
- `P10_01_DISCIPLINE_AS_SELF_LOVE`
- `P10_02_BUILD_A_NEW_IDENTITY`
- `P10_03_ENVIRONMENTAL_CUES`
- `P10_04_LOSS_AVERSION`
- `P10_05_SYSTEMS_OVER_MOTIVATION`
- `P10_06_SUSTAINABLE_ROUTINES`
- `P10_07_TRAIN_YOUR_BRAIN_LOTUS_METHOD`
- `P10_08_STOIC_PRINCIPLES (+8 more)`

### Community 53 - "nova-powers-mcp.mjs"
Cohesion: 0.15
Nodes (19):
- `resolveAdb()`
- `CONNECTION_FILE`
- `ENABLE_FILE`
- `getReadOnlyToken()`
- `getToken()`
- `isGodMode()`
- `json()`
- `mcpTools() (+11 more)`

### Community 54 - "smoke-test.mjs"
Cohesion: 0.14
Nodes (9):
- `active`
- `logLine()`
- `LOGS`
- `NovaProcesses`
- `safeText()`
- `NovaUiSessions`
- `readIndex()`
- `safeId() (+1 more)`

### Community 55 - "models-ui.js"
Cohesion: 0.50
Nodes (7):
- `mkBtn()`
- `paintBtn()`
- `renderAll()`
- `renderList()`
- `renderPicks()`
- `renderUsing()`
- `rowBtn()`

### Community 56 - "ref_node_fs"
Cohesion: 0.13
Nodes (18):
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR`
- `STORE`
- `previewSource()`
- `quote()`
- `applySharedModelCommand()`
- `parseSharedModelCommand() (+10 more)`

### Community 57 - "powers_watchdog.py"
Cohesion: 0.39
Nodes (11):
- `cli_pids()`
- `funnel_on()`
- `heal_daemon()`
- `heal_funnel()`
- `heal_sister_worker()`
- `healthy()`
- `log()`
- `main() (+3 more)`

### Community 59 - "nova-search-results.mjs"
Cohesion: 0.26
Nodes (11):
- `badgeFor()`
- `decodePng()`
- `fetchIcon()`
- `htmlText()`
- `ICON_CACHE`
- `iconRows()`
- `paeth()`
- `parseDuckDuckGoResults() (+3 more)`

### Community 60 - "nova-omega.mjs"
Cohesion: 0.15
Nodes (22):
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `callEvolvedTool()`
- `CRT`
- `evolveTool() (+14 more)`

### Community 61 - "Invoke-ToolBrowser"
Cohesion: 0.23
Nodes (14):
- `Get-BrowserDestination()`
- `Get-BrowserToken()`
- `Get-GogClientDownload()`
- `Get-StoredCredential()`
- `Get-TokenHash()`
- `Invoke-CredentialDriveStep()`
- `Invoke-DriveStep()`
- `Invoke-GogClientGuideCards() (+6 more)`

### Community 62 - "Invoke-CallCommand"
Cohesion: 0.33
Nodes (13):
- `Ensure-CallerApiKey()`
- `Ensure-CallerBuilt()`
- `Get-CallerDir()`
- `Get-CallerEnv()`
- `Get-CallerEnvFile()`
- `Get-CallerHealth()`
- `Get-CallerMissing()`
- `Get-CallerNode() (+5 more)`

### Community 63 - "powers tool: run_command"
Cohesion: 0.22
Nodes (9):
- `powers tool: auto_learn`
- `powers tool: evolve_tool`
- `powers tool: harvest_to_skill`
- `powers tool: list_skills`
- `powers tool: load_skill`
- `powers tool: phone_debug`
- `powers tool: run_command`
- `powers tool: search_web (+1 more)`

### Community 66 - "document-code-safety.py"
Cohesion: 0.29
Nodes (5):
- `g1_scan()`
- `in_def()`
- `in_detector_literal()`
- `safe_document()`
- `shannon()`

### Community 70 - "nova-debugger.mjs"
Cohesion: 0.25
Nodes (8):
- `delay()`
- `makeDapClient()`
- `makeNodeClient()`
- `NovaDebugger`
- `safe()`
- `sessions`
- `simpleValue()`
- `waitFor()`

### Community 71 - "nova-omni.mjs"
Cohesion: 0.25
Nodes (6):
- `callLLM()`
- `cfg`
- `history`
- `OmniTools`
- `processOmniInput()`
- `STORE`

### Community 72 - "nova-level5.mjs"
Cohesion: 0.36
Nodes (5):
- `evolveTool()`
- `runAdb()`
- `runShell()`
- `slaySamsungPhoneProblems()`
- `STORE`

### Community 74 - "nova-job-state.mjs"
Cohesion: 0.35
Nodes (12):
- `fileFor()`
- `fingerprint()`
- `readJobRecord()`
- `reconcileJob()`
- `requestJobId()`
- `reserveJobRecord()`
- `writeJobRecord()`
- `jobRecord() (+4 more)`

### Community 75 - "powers tool: plan"
Cohesion: 0.29
Nodes (4):
- `powers tool: plan`
- `claude-code`
- `spike`
- `subagent-driven-development`

### Community 76 - "powers tool: computer"
Cohesion: 0.47
Nodes (5):
- `powers tool: computer`
- `powers tool: launch_terminal_app`
- `powers tool: shoulder_watch`
- `ascii-art`
- `shoulder-watch`

### Community 77 - "nova-terminal-catalog.mjs"
Cohesion: 0.40
Nodes (4):
- `SHORTCUTS`
- `terminalCommandCatalog()`
- `TOOL_CATALOG`
- `targets`

### Community 78 - "README.md"
Cohesion: 0.40
Nodes (4):
- `Mobile ADB recovery`
- `Reconnect and check`
- `Recovery boundaries`
- `Verified on December 15`
- `2026`

### Community 79 - "powers tool: opencode"
Cohesion: 0.40
Nodes (3):
- `powers tool: opencode`
- `opencode`
- `openhands`

### Community 81 - "repository"
Cohesion: 0.50
Nodes (3):
- `Bypass on Harlem Approval — Standing Route (owner 2026-12-16)`
- `Bypass route`
- `in order`
- `The system (Powerful 10 applied)`

### Community 84 - "ref_node_path"
Cohesion: 0.16
Nodes (8):
- `catalog`
- `compiledDocument()`
- `here`
- `index()`
- `readIndexedDocument()`
- `searchDocuments()`
- `file`
- `dir`

### Community 87 - "nova-supervisor.mjs"
Cohesion: 0.27
Nodes (7):
- `cfg`
- `CFG_FILE`
- `connectToRuntime()`
- `logState()`
- `rl`
- `runBackgroundBuildCycle()`
- `STORE`

## Knowledge Gaps
- **65 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `AppKit` (+60 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 683 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: write_file` connect `powers tool: write_file` to `powers tool: read_file`, `powers tool: plan`, `nova-tool-catalog.mjs`, `package.json`, `powers tool: git`, `README.md`, `powers tool: run_command`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _65 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.012048192771084338 - nodes in this community are weakly interconnected._
- **Why does `powers tool: read_file` connect `powers tool: read_file` to `powers tool: plan`, `powers tool: write_file`, `nova-tool-catalog.mjs`, `package.json`, `powers tool: git`, `README.md`, `powers tool: run_command`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06634615384615385 - nodes in this community are weakly interconnected._
- **Why does `ws` connect `package.json` to `nova-chat.mjs`, `nova-debugger.mjs`, `nova-supervisor.mjs`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.037296037296037296 - nodes in this community are weakly interconnected._