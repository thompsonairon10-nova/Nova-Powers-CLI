# Graph Report - Nova-Powers-CLI  (2026-12-23)

## Corpus Check
- 179 files · ~1,629,192 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .plist 7, .cmd 3, (none) 2)

## Summary
- 2847 nodes · 6789 edges · 162 communities (109 shown, 53 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd3196e8`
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
- CollectiveLedger
- nova-shoulder.mjs
- handleInput
- Write-WorkshopJournal
- nova-skill-shelf.mjs
- nova-recovery.mjs
- powers tool: git
- runSisterRequestInner
- fancy-server.mjs
- Invoke-FallbackTurn
- nova-sister-worker.mjs
- package.json
- executeActionInner
- nova-phone-workshop.mjs
- nova-agent-tasks.mjs
- Publish-LinkCard
- action-recovery.test.mjs
- nova-engines.mjs
- nova-pc-display.mjs
- AGENTS.md
- nova-tools.mjs
- nova-omega.mjs
- TapHandler
- Send-ChatTurn
- nova-chat.mjs
- nova-capabilities.mjs
- Invoke-GogConnectFlow
- nova-hermes.mjs
- nova-jarvis-engine.mjs
- json
- steps
- nova-droid-mcp.mjs
- powers tool: computer
- Run-LinkWatcher
- power10-standards.mjs
- nova-self-heal.mjs
- nova-learn-sync.mjs
- nova-tool-catalog.mjs
- powers tool: hermes
- Imap-Connect
- nova-omni.mjs
- ref_node_child_process
- nova-powers-mcp.mjs
- nova-reach.mjs
- models-ui.js
- ref_node_fs
- powers_watchdog.py
- nova-reverse.mjs
- nova-search-results.mjs
- nova-reverse-adapters.mjs
- powers tool: web_fetch
- nova-hermes.mjs
- Invoke-FileGate
- document-code-safety.py
- mac-voice-live.sh
- nova-action-parse.mjs
- nova-phone-debug.mjs
- nova-reverse-resources.mjs
- nova-shared-state.mjs
- nova-job-state.mjs
- smoke-test.mjs
- nova-terminal-model.mjs
- acceptance-test.mjs
- nova-phone-bridge.mjs
- pty_slash_picker_test.py
- steps
- repository
- acceptance-test.mjs
- update-code-graph.sh
- powers tool: plan
- refresh-repository-knowledge.sh
- document-catalog.mjs
- nova-context-manager.mjs
- nova-browser.mjs
- nova-opencode.mjs
- adb-autoconnect.test.sh
- nova-terminal-catalog.mjs
- nova-workload-lock.mjs
- test1_phone_probe.sh
- transitionState
- live-voice-ui.js
- adb-autoconnect.sh
- saveSessionSelection
- nova-local-runtime-keepalive.ps1
- nova-supervisor.mjs
- nova-agent-router.mjs
- ref_node_crypto
- nova-reverse-evidence.mjs
- Screen
- nova-terminal-step.mjs
- nova-terminal-render.mjs
- nova-live-desktop.mjs
- nova-reverse-backend-verify.mjs
- nova-transaction.mjs
- runReverseTask
- superpowers-wireless.test.mjs
- sanitizeJournalValue
- scripts
- nova-github.mjs
- nova-computer.mjs
- powers tool: agent
- fancy-spawn-guard.test.mjs
- nova-router.mjs
- powers tool: plan
- nova-appforge.mjs
- start-nova-elevated.ps1
- setup-obsidian-vault.sh
- powers tool: reverse

## God Nodes (most connected - your core abstractions)
1. `powers tool: read_file` - 70 edges
2. `Write-WorkshopJournal()` - 61 edges
3. `Limit-Text()` - 60 edges
4. `handleInput()` - 60 edges
5. `powers tool: write_file` - 60 edges
6. `Invoke-NovaCommandRow()` - 55 edges
7. `Say-Step()` - 54 edges
8. `executeActionInner()` - 54 edges
9. `Invoke-NovaTool()` - 49 edges
10. `Say-Warn()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `source-graph-documents` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs
- `subagent-driven-development` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/subagent-driven-development.md → nova-tool-catalog.mjs
- `mcp-oauth-remote-gateway` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/mcp-oauth-remote-gateway.md → nova-tool-catalog.mjs
- `publish-site` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/publish-site.md → nova-tool-catalog.mjs
- `source-graph-documents` --mentions_tool--> `powers tool: run_command`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (162 total, 53 thin omitted)

### Community 1 - "nova-stream-server.mjs"
Cohesion: 0.05
Nodes (74):
- `acquireLedgerLock()`
- `atomicWriteAllRoots()`
- `atomicWriteSync()`
- `attachClient()`
- `broadcast()`
- `callPowersJarvis()`
- `checkWhoisIdentity()`
- `claimEnvelope() (+66 more)`

### Community 2 - "nova-powers.mjs"
Cohesion: 0.03
Nodes (91):
- `runAgentPool()`
- `NOVA_LOGO_ART_LINES`
- `NOVA_LOGO_WIDTH`
- `APPROVAL_MODE_FILE`
- `approvalMode`
- `BANNER_FONT`
- `bgJobs`
- `bootInfoEntries() (+83 more)`

### Community 3 - "nova-rag.mjs"
Cohesion: 0.17
Nodes (22):
- `bm25Rank()`
- `buildCorpus()`
- `chunkMarkdown()`
- `CLI_DIR`
- `corpusSig()`
- `ensureCorpus()`
- `EXCLUDE_DIRS`
- `EXCLUDE_NAMES (+14 more)`

### Community 4 - "Nova.ps1"
Cohesion: 0.08
Nodes (53):
- `Collect-Uia()`
- `Do-Turn()`
- `Ensure-CallerApiKey()`
- `Ensure-CallerBuilt()`
- `Ensure-Win()`
- `Get-BrainStatePlainWord()`
- `Get-BrainStateSummary()`
- `Get-CallerDir() (+45 more)`

### Community 5 - "nova-mind.mjs"
Cohesion: 0.08
Nodes (57):
- `adb()`
- `adbBinary()`
- `archiveCurrent()`
- `beginSession()`
- `BRAIN`
- `clean()`
- `CURRENT`
- `digest() (+49 more)`

### Community 6 - "mac-voice-gemini-live.py"
Cohesion: 0.16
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
Cohesion: 0.09
Nodes (49):
- `Add-FeedLine()`
- `Convert-VttToText()`
- `Copy-StartMenuShortcutToDesktop()`
- `Get-GoalWorkspaceSlug()`
- `Get-InstallerFamily()`
- `Get-LanguageForExtension()`
- `Get-WorkshopExe()`
- `Get-YouTubeId() (+41 more)`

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
Cohesion: 0.03
Nodes (47):
- `powers tool: doctor`
- `powers tool: grep`
- `powers tool: read_file`
- `powers tool: search_files`
- `powers tool: write_file`
- `agent-merge-conflict-arbiter`
- `antigravity-cli`
- `architecture-diagram (+39 more)`

### Community 10 - "Invoke-NovaCommandRow"
Cohesion: 0.07
Nodes (77):
- `Adopt-BrainCard()`
- `Ask-ForKey()`
- `Ask-ForModel()`
- `Ask-ForProvider()`
- `C-Seq()`
- `Complete-LiveStep()`
- `Confirm-BrowserUpload()`
- `Ensure-Adb() (+69 more)`

### Community 11 - "CollectiveLedger"
Cohesion: 0.20
Nodes (7):
- `CollectiveLedger`
- `createCollectiveLedger()`
- `fingerprintFile()`
- `pidAlive()`
- `redactEvidence()`
- `sleepSync()`
- `setup()`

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

### Community 13 - "handleInput"
Cohesion: 0.13
Nodes (25):
- `geminiBridgePids()`
- `geminiEnvKeyPresent()`
- `geminiLiveStatus()`
- `handleAppCommand()`
- `handleBrowserCommand()`
- `handleDebugCommand()`
- `handleDroidCommand()`
- `handleEngineCommand() (+17 more)`

### Community 14 - "Write-WorkshopJournal"
Cohesion: 0.24
Nodes (22):
- `Add-MakerNote()`
- `Copy-SeedIfAbsent()`
- `Enter-StoreLock()`
- `Exit-StoreLock()`
- `Get-ProactiveState()`
- `Get-RoutinesStore()`
- `Get-RoutineState()`
- `Get-TrackingStore() (+14 more)`

### Community 15 - "nova-skill-shelf.mjs"
Cohesion: 0.14
Nodes (27):
- `addHistory()`
- `checkSkill()`
- `COMBINE`
- `combineCandidate`
- `FACTS`
- `HANDOFF`
- `hashAt()`
- `HERE (+19 more)`

### Community 16 - "nova-recovery.mjs"
Cohesion: 0.13
Nodes (21):
- `approvalCard()`
- `consumeApproval()`
- `hmac()`
- `mintApproval()`
- `store`
- `verifyApproval()`
- `buildAutoLearnCall()`
- `shouldAutoLearn() (+13 more)`

### Community 17 - "powers tool: git"
Cohesion: 0.09
Nodes (19):
- `powers tool: capabilities`
- `powers tool: git`
- `powers tool: list_tools`
- `powers tool: memory`
- `apple-notes`
- `code-wiki`
- `darwinian-evolver`
- `dynamic-workflow (+11 more)`

### Community 18 - "runSisterRequestInner"
Cohesion: 0.10
Nodes (29):
- `abortActiveRun()`
- `callGlimmer()`
- `callLLM()`
- `callLLMPrimary()`
- `collectiveLedger()`
- `completionState()`
- `executeAction()`
- `executionHold() (+21 more)`

### Community 19 - "fancy-server.mjs"
Cohesion: 0.14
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
Cohesion: 0.19
Nodes (25):
- `Add-FallbackQueueJob()`
- `Ask-ForLocalModel()`
- `Ensure-LocalManualServer()`
- `Get-BestLocalModel()`
- `Get-FallbackQueue()`
- `Get-LocalLabelText()`
- `Get-LocalManualLabelText()`
- `Get-LocalModelEntry() (+17 more)`

### Community 21 - "nova-sister-worker.mjs"
Cohesion: 0.13
Nodes (24):
- `activeJobs`
- `appendStep()`
- `archiveMove()`
- `CLI_ROOT`
- `delay()`
- `doneJobs`
- `ensureLocalModel()`
- `HOME_CLI (+16 more)`

### Community 22 - "package.json"
Cohesion: 0.08
Nodes (26):
- `author`
- `bugs`
- `url`
- `dependencies`
- `@elevenlabs/client@^1.42.0`
- `playwright@^1.65.2`
- `playwright-core@^1.65.2`
- `ws@^8.23.1 (+18 more)`

### Community 23 - "executeActionInner"
Cohesion: 0.12
Nodes (31):
- `approvalHold()`
- `destructiveCommandText()`
- `executeActionInner()`
- `journalAdbResult()`
- `listBackgroundJobs()`
- `persistPlan()`
- `phoneGrantAllows()`
- `readdirSafe() (+23 more)`

### Community 24 - "nova-phone-workshop.mjs"
Cohesion: 0.20
Nodes (19):
- `getWorkshopSigningEnvironment()`
- `workshopPassword()`
- `ADB`
- `APK`
- `BASH_CANDIDATES`
- `bashPath()`
- `build()`
- `buildBlockers() (+11 more)`

### Community 25 - "nova-agent-tasks.mjs"
Cohesion: 0.25
Nodes (28):
- `agentTool()`
- `NovaAgentBridge`
- `syncPhoneQuietly()`
- `handoff()`
- `route()`
- `assertVerifiedEvidence()`
- `breakDown()`
- `cancelSubtask() (+20 more)`

### Community 26 - "Publish-LinkCard"
Cohesion: 0.11
Nodes (35):
- `ConvertFrom-PointB64()`
- `ConvertTo-Base64Url()`
- `ConvertTo-PointB64()`
- `Ensure-LinkSecret()`
- `Ensure-SharedLinkDirs()`
- `Get-LinkDiscoveryState()`
- `Get-LinkEndpoints()`
- `Get-LinkIdentity() (+27 more)`

### Community 27 - "action-recovery.test.mjs"
Cohesion: 0.50
Nodes (3):
- `runWithFake()`
- `startFakeModel()`
- `STORE`

### Community 28 - "nova-engines.mjs"
Cohesion: 0.22
Nodes (14):
- `adb()`
- `adbBinary()`
- `asList()`
- `building()`
- `CLONES`
- `cloning()`
- `coding()`
- `debugging() (+6 more)`

### Community 29 - "nova-pc-display.mjs"
Cohesion: 0.10
Nodes (32):
- `desktopGeometry()`
- `desktopLease()`
- `dir`
- `exec`
- `file`
- `keys`
- `normalizePointer()`
- `ownerDesktopInput() (+24 more)`

### Community 31 - "nova-tools.mjs"
Cohesion: 0.08
Nodes (9):
- `ADB_PATH`
- `defaultShell()`
- `inFlightCommands`
- `parseTapSummary()`
- `pruneOldestFiles()`
- `recentSuccess`
- `RUN_COMMAND_STATUS`
- `summarizeRunOutput() (+1 more)`

### Community 32 - "nova-omega.mjs"
Cohesion: 0.13
Nodes (26):
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `callEvolvedTool()`
- `CRT`
- `evolvedStats() (+18 more)`

### Community 33 - "TapHandler"
Cohesion: 0.09
Nodes (13):
- `AppKit`
- `ApplicationServices`
- `AVFoundation`
- `doRecord()`
- `TapHandler`
- `Foundation`
- `checkFront()`
- `fail() (+5 more)`

### Community 34 - "Send-ChatTurn"
Cohesion: 0.17
Nodes (17):
- `Add-WorkaroundDuty()`
- `Ensure-Language()`
- `Ensure-Tool()`
- `Find-LanguageRow()`
- `Find-ToolJson()`
- `Find-ToolRow()`
- `Get-ScoopExePath()`
- `Get-ToolDefinitions() (+9 more)`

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

### Community 36 - "nova-capabilities.mjs"
Cohesion: 0.14
Nodes (21):
- `ADVISORY_FLAGS`
- `ASSISTANT_DEFS`
- `buildAssistantArgs()`
- `buildCapabilityRegistry()`
- `candidatePaths()`
- `discoverAdvisoryAssistants()`
- `discoverAssistants()`
- `findExecutable() (+13 more)`

### Community 37 - "Invoke-GogConnectFlow"
Cohesion: 0.12
Nodes (32):
- `Fail-GogConnect()`
- `Get-BrowserDestination()`
- `Get-BrowserToken()`
- `Get-GcloudAccount()`
- `Get-GcloudPath()`
- `Get-GogAccount()`
- `Get-GogClientDownload()`
- `Get-GogConnectState() (+24 more)`

### Community 38 - "nova-hermes.mjs"
Cohesion: 0.06
Nodes (59):
- `AGY_BIN`
- `antigravityAction()`
- `authFailed()`
- `CLI_DIR`
- `extractTurnOutput()`
- `HOME`
- `loadAliases()`
- `longestText() (+51 more)`

### Community 39 - "nova-jarvis-engine.mjs"
Cohesion: 0.06
Nodes (82):
- `briefFromFeeds()`
- `CACHE_DIR`
- `cacheFile()`
- `cacheStats()`
- `applyClause()`
- `briefingSpeech()`
- `briefingText()`
- `buildView() (+74 more)`

### Community 40 - "json"
Cohesion: 0.10
Nodes (5):
- `main()`
- `parse_ps_lines()`
- `vis_len()`
- `literal()`
- `resolve_ref()`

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
Cohesion: 0.26
Nodes (11):
- `callRpc()`
- `CONFIG_FILE`
- `configureDroidFromPrompt()`
- `droidPhone()`
- `post()`
- `readConnection()`
- `redact()`
- `rpcMessage() (+3 more)`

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
Cohesion: 0.12
Nodes (41):
- `Add-StreamStepFile()`
- `Close-InterruptedJobs()`
- `Drain-PCOutbox()`
- `Get-CappedSteps()`
- `Get-FrameFileForId()`
- `Get-JobTimeoutSec()`
- `Get-LedgerEntry()`
- `Get-LedgerStateRank() (+33 more)`

### Community 45 - "power10-standards.mjs"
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

### Community 46 - "nova-self-heal.mjs"
Cohesion: 0.13
Nodes (14):
- `startNovaPowersUi()`
- `loadedIdentity`
- `checked`
- `DEFAULT_SOURCES`
- `incrementalSyntax()`
- `latestSnapshotHash()`
- `listSourceFiles()`
- `NovaSelfHeal (+6 more)`

### Community 47 - "nova-learn-sync.mjs"
Cohesion: 0.23
Nodes (15):
- `collectAntigravity()`
- `collectHermes()`
- `collectOpenCode()`
- `collectPowers()`
- `hermesBin()`
- `HOME`
- `isoFromMs()`
- `learnSync() (+7 more)`

### Community 48 - "nova-tool-catalog.mjs"
Cohesion: 0.03
Nodes (94):
- `powers tool: absorb_skill`
- `powers tool: adb_action`
- `powers tool: adversarial_swarm`
- `powers tool: antigravity`
- `powers tool: app_forge`
- `powers tool: audit_code`
- `powers tool: auto_learn`
- `powers tool: background_jobs (+86 more)`

### Community 49 - "powers tool: hermes"
Cohesion: 0.10
Nodes (10):
- `powers tool: clone`
- `powers tool: hermes`
- `excel-author`
- `here-now`
- `hermes-agent`
- `hermes-s6-container-supervision`
- `microsoft-office`
- `obsidian-second-brain (+2 more)`

### Community 50 - "Imap-Connect"
Cohesion: 0.17
Nodes (23):
- `Convert-HtmlToText()`
- `Decode-BodyText()`
- `Decode-MimeWord()`
- `Format-MailItems()`
- `Get-GmailCreds()`
- `Get-MailEncoding()`
- `Get-MimeText()`
- `Imap-Close() (+15 more)`

### Community 51 - "nova-omni.mjs"
Cohesion: 0.09
Nodes (18):
- `chain`
- `forward()`
- `PORT`
- `readToken()`
- `rl`
- `token`
- `TOKEN_FILE`
- `evolveTool() (+10 more)`

### Community 52 - "ref_node_child_process"
Cohesion: 0.12
Nodes (16):
- `cache`
- `categories`
- `changes`
- `checks`
- `digest()`
- `inventory()`
- `pauseGate()`
- `tools (+8 more)`

### Community 53 - "nova-powers-mcp.mjs"
Cohesion: 0.11
Nodes (28):
- `resolveAdb()`
- `androidShell()`
- `assistantCall()`
- `CONNECTION_FILE`
- `ENABLE_FILE`
- `execAdb()`
- `getReadOnlyToken()`
- `getToken() (+20 more)`

### Community 54 - "nova-reach.mjs"
Cohesion: 0.15
Nodes (17):
- `assistants`
- `createReach()`
- `fingerprint()`
- `reach`
- `root`
- `index()`
- `indexes`
- `pump() (+9 more)`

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
Cohesion: 0.07
Nodes (31):
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR`
- `STORE`
- `previewSource()`
- `quote()`
- `runScript()`
- `runSyncCheck() (+23 more)`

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

### Community 58 - "nova-reverse.mjs"
Cohesion: 0.21
Nodes (14):
- `auditApkPermissions()`
- `compareApkVersions()`
- `inspectApk()`
- `jadxAnalyzeApk()`
- `reaAnalyzeApk()`
- `cancelAllReverseTasks()`
- `cancelReverseTask()`
- `listReverseTasks() (+6 more)`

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

### Community 60 - "nova-reverse-adapters.mjs"
Cohesion: 0.12
Nodes (23):
- `auditFile()`
- `binwalkAnalyze()`
- `compareBinaries()`
- `debugNativeProgram()`
- `detectFirmwareFilesystem()`
- `detectItEasyIdentify()`
- `extractFirmwareComponents()`
- `extractStackTrace() (+15 more)`

### Community 61 - "powers tool: web_fetch"
Cohesion: 0.19
Nodes (10):
- `artifacts`
- `bin`
- `denied()`
- `env`
- `payload()`
- `store`
- `temp`
- `text() (+2 more)`

### Community 62 - "nova-hermes.mjs"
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

### Community 63 - "Invoke-FileGate"
Cohesion: 0.20
Nodes (18):
- `Copy-GateTree()`
- `Get-GateBaseline()`
- `Get-GateConfig()`
- `Get-GateFailingTests()`
- `Get-GateImports()`
- `Get-GatePython()`
- `Get-GateQuoted()`
- `Get-GateRoot() (+10 more)`

### Community 66 - "document-code-safety.py"
Cohesion: 0.29
Nodes (5):
- `g1_scan()`
- `in_def()`
- `in_detector_literal()`
- `safe_document()`
- `shannon()`

### Community 70 - "nova-action-parse.mjs"
Cohesion: 0.24
Nodes (16):
- `closeUnclosed()`
- `CONTROL_ESCAPES`
- `diagnoseJsonError()`
- `escapeControlChar()`
- `isHex4()`
- `parseActionJson()`
- `parseActionMatches()`
- `parseNativeToolArguments() (+8 more)`

### Community 71 - "nova-phone-debug.mjs"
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

### Community 72 - "nova-reverse-resources.mjs"
Cohesion: 0.13
Nodes (12):
- `createEvidence()`
- `acquireHeavyweightLock()`
- `_availCache`
- `cleanupAllTempWorkspaces()`
- `getHeavyweightLockHolder()`
- `HARDWARE`
- `HEAVYWEIGHT_OPERATIONS`
- `heavyweightQueue (+4 more)`

### Community 73 - "nova-shared-state.mjs"
Cohesion: 0.16
Nodes (10):
- `NAMES`
- `MEDIA_EXTS`
- `parseSrtOrVtt()`
- `searchMedia()`
- `TRANSCRIPT_EXTS`
- `walkFiles()`
- `getSharedState()`
- `sessionPath() (+2 more)`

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

### Community 75 - "smoke-test.mjs"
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

### Community 76 - "nova-terminal-model.mjs"
Cohesion: 0.33
Nodes (11):
- `planFlowLine()`
- `applySharedModelCommand()`
- `isPlanStepPlaceholder()`
- `parseSharedModelCommand()`
- `PLAN_STEP_FIELDS`
- `planStepDeepText()`
- `planStepText()`
- `readablePlanValue() (+3 more)`

### Community 77 - "acceptance-test.mjs"
Cohesion: 0.22
Nodes (5):
- `counts`
- `imp()`
- `results`
- `ROOT`
- `TMP`

### Community 78 - "nova-phone-bridge.mjs"
Cohesion: 0.16
Nodes (11):
- `outboxDirs()`
- `PAIR_CODE_FILE`
- `PAIR_CODE_SOURCE`
- `PAIR_RECORD`
- `pairingSummary()`
- `PORT`
- `readPairCodes()`
- `readPairingRecord() (+3 more)`

### Community 79 - "pty_slash_picker_test.py"
Cohesion: 0.22
Nodes (3):
- `main()`
- `drain_until_quiet()`
- `typed()`

### Community 80 - "steps"
Cohesion: 0.11
Nodes (18):
- `NOVA_COMBINE_CLI_ROOT`
- `NOVA_POWERS_ROOT`
- `jobs`
- `parity`
- `name`
- `on`
- `pull_request`
- `push (+10 more)`

### Community 81 - "repository"
Cohesion: 0.50
Nodes (3):
- `Bypass on Harlem Approval — Standing Route (owner 2026-12-16)`
- `Bypass route`
- `in order`
- `The system (Powerful 10 applied)`

### Community 82 - "acceptance-test.mjs"
Cohesion: 0.40
Nodes (4):
- `Mobile ADB recovery`
- `Reconnect and check`
- `Recovery boundaries`
- `Verified on December 15`
- `2026`

### Community 84 - "powers tool: plan"
Cohesion: 0.40
Nodes (4):
- `If a connection or pairing appears broken`
- `STANDING RULE — Never Change Connections or Pairing`
- `The rule — absolute`
- `every session`
- `every job`
- `Verification record (2026-12-16)`

### Community 87 - "nova-context-manager.mjs"
Cohesion: 0.22
Nodes (10):
- `compressToolHistory()`
- `captureTerminalOutput()`
- `estimateTokens()`
- `formatToolResult()`
- `planContext()`
- `RAW_LOG_DIR`
- `RAW_LOG_INDEX`
- `redact() (+2 more)`

### Community 88 - "nova-browser.mjs"
Cohesion: 0.15
Nodes (13):
- `bundledInstalled()`
- `bundledRoot()`
- `cap()`
- `DEFAULT_TIMEOUT`
- `ENGINES`
- `ensure()`
- `HEADLESS`
- `loadPlaywright() (+5 more)`

### Community 89 - "nova-opencode.mjs"
Cohesion: 0.23
Nodes (15):
- `BIN_CANDIDATE`
- `CLI_DIR`
- `extractRunOutput()`
- `HOME`
- `loadAliases()`
- `metadataAction()`
- `OC_CONFIG`
- `opencodeAction() (+7 more)`

### Community 90 - "adb-autoconnect.test.sh"
Cohesion: 0.33
Nodes (5):
- `ADB_PATH`
- `HOME`
- `NOVA_ADB_TARGET`
- `PATH`
- `adb-autoconnect.test.sh script`

### Community 91 - "nova-terminal-catalog.mjs"
Cohesion: 0.40
Nodes (4):
- `SHORTCUTS`
- `terminalCommandCatalog()`
- `TOOL_CATALOG`
- `targets`

### Community 92 - "nova-workload-lock.mjs"
Cohesion: 0.29
Nodes (12):
- `acquire()`
- `ancestors()`
- `freeMib()`
- `HEAVY_PATTERNS`
- `heavyPids()`
- `lockIsStale()`
- `NovaWorkloadLock`
- `pidAlive() (+4 more)`

### Community 94 - "transitionState"
Cohesion: 0.31
Nodes (4):
- `transitionState()`
- `cleanupTempWorkspace()`
- `NovaReverseEngine`
- `releaseHeavyweightLock()`

### Community 95 - "live-voice-ui.js"
Cohesion: 0.17
Nodes (8):
- `btn`
- `geminiBtn`
- `ocGemini`
- `ocLive`
- `ocNew`
- `ocSpeak`
- `speakBtn`
- `statusEl`

### Community 96 - "adb-autoconnect.sh"
Cohesion: 1.00
Nodes (3):
- `log_line()`
- `set_state()`
- `adb-autoconnect.sh script`

### Community 97 - "saveSessionSelection"
Cohesion: 0.33
Nodes (12):
- `fetchOpenRouterModels()`
- `glimmerOff()`
- `glimmerOn()`
- `glimmerReachable()`
- `handleProviderCommand()`
- `interactiveModelPick()`
- `printOpenRouterModels()`
- `printProviderStatus() (+4 more)`

### Community 98 - "nova-local-runtime-keepalive.ps1"
Cohesion: 0.27
Nodes (5):
- `Ensure-LocalModel()`
- `Test-Model()`
- `Repair-BrokenSources()`
- `Start-ServersOnce()`
- `Test-PortFree()`

### Community 99 - "nova-supervisor.mjs"
Cohesion: 0.27
Nodes (7):
- `cfg`
- `CFG_FILE`
- `connectToRuntime()`
- `logState()`
- `rl`
- `runBackgroundBuildCycle()`
- `STORE`

### Community 100 - "nova-agent-router.mjs"
Cohesion: 0.22
Nodes (9):
- `availability()`
- `CORE_KINDS`
- `HANDOFF_FILE`
- `inferLockStatus()`
- `MEM`
- `NovaAgentRouter`
- `snapshot()`
- `TIERS (+1 more)`

### Community 101 - "ref_node_crypto"
Cohesion: 0.08
Nodes (19):
- `../../../../tools/repo-parity-check.mjs`
- `catalog`
- `compiledDocument()`
- `here`
- `index()`
- `readIndexedDocument()`
- `searchDocuments()`
- `KEYSTORE (+11 more)`

### Community 102 - "nova-reverse-evidence.mjs"
Cohesion: 0.24
Nodes (7):
- `EvidenceState`
- `fingerprintFile()`
- `redactSecrets()`
- `SECRET_REDACTION_RULES`
- `serializeEvidence()`
- `sha256()`
- `VALID_TRANSITIONS`

### Community 104 - "nova-terminal-step.mjs"
Cohesion: 0.25
Nodes (11):
- `mirrorTerminalResult()`
- `mirrorTerminalStep()`
- `detectFrameworks()`
- `fileType()`
- `ids`
- `kinds`
- `publicProgress()`
- `safeText() (+3 more)`

### Community 106 - "nova-terminal-render.mjs"
Cohesion: 0.57
Nodes (5):
- `modelPickerChild()`
- `fitLine()`
- `physicalRows()`
- `terminalCols()`
- `visibleWidth()`

### Community 107 - "nova-live-desktop.mjs"
Cohesion: 0.26
Nodes (9):
- `capture()`
- `command()`
- `createDesktop()`
- `exec`
- `helper`
- `liveDesktop`
- `native()`
- `options() (+1 more)`

### Community 108 - "nova-reverse-backend-verify.mjs"
Cohesion: 0.29
Nodes (11):
- `BACKENDS`
- `checkPlatform()`
- `discoverBackends()`
- `discoverBackendsSummary()`
- `findBinary()`
- `getBackend()`
- `getVersion()`
- `isBackendAvailable() (+3 more)`

### Community 109 - "nova-transaction.mjs"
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

### Community 110 - "runReverseTask"
Cohesion: 0.17
Nodes (14):
- `decompileBinary()`
- `detectUnsafeConfig()`
- `disassembleBinary()`
- `ghidraAnalyze()`
- `inspectImportsExports()`
- `rizinAnalyze()`
- `runReverseTask()`
- `checkCompatibility() (+6 more)`

### Community 112 - "superpowers-wireless.test.mjs"
Cohesion: 0.31
Nodes (7):
- `endpointHost()`
- `mdnsSerialName()`
- `normalizeIp()`
- `wirelessStatus()`
- `read()`
- `skillCache`
- `superpowersPrompt()`

### Community 113 - "sanitizeJournalValue"
Cohesion: 0.67
Nodes (3):
- `journal()`
- `redactJournalText()`
- `sanitizeJournalValue()`

### Community 114 - "scripts"
Cohesion: 0.29
Nodes (7):
- `scripts`
- `check`
- `start`
- `start:mcp`
- `start:stream`
- `start:ui`
- `test`

### Community 115 - "nova-github.mjs"
Cohesion: 0.38
Nodes (10):
- `clean()`
- `execFile`
- `ghRepo()`
- `githubApi()`
- `githubToken()`
- `KNOWN_REPOS`
- `repoRoot()`
- `requireClean() (+2 more)`

### Community 116 - "nova-computer.mjs"
Cohesion: 0.31
Nodes (6):
- `adb()`
- `adbBinary()`
- `BROWSER_EXES`
- `cap()`
- `ps()`
- `SisterComputer`

### Community 117 - "powers tool: agent"
Cohesion: 0.29
Nodes (5):
- `powers tool: agent`
- `powers tool: opencode`
- `opencode`
- `openhands`
- `speech-to-text`

### Community 118 - "fancy-spawn-guard.test.mjs"
Cohesion: 0.40
Nodes (4):
- `listen`
- `probe`
- `source`
- `start`

### Community 119 - "nova-router.mjs"
Cohesion: 0.38
Nodes (5):
- `classifyRoute()`
- `routeTask()`
- `RULES`
- `q`
- `hybridText()`

### Community 120 - "powers tool: plan"
Cohesion: 0.29
Nodes (4):
- `powers tool: plan`
- `claude-code`
- `spike`
- `subagent-driven-development`

### Community 121 - "nova-appforge.mjs"
Cohesion: 0.29
Nodes (3):
- `servers`
- `SisterAppForge`
- `TEMPLATES`

### Community 123 - "start-nova-elevated.ps1"
Cohesion: 0.83
Nodes (3):
- `Get-Elevated()`
- `Test-PortFree()`
- `Write-Status()`

## Knowledge Gaps
- **90 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `Vision` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 945 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CollectiveLedger` connect `CollectiveLedger` to `ref_node_fs`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.012658227848101266 - nodes in this community are weakly interconnected._
- **Why does `powers tool: read_file` connect `powers tool: read_file` to `nova-tool-catalog.mjs`, `powers tool: git`, `powers tool: hermes`, `package.json`, `powers tool: plan`, `superpowers/skills/using-superpowers/references/gemini-tools.md`, `AGENTS.md`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.053554040895813046 - nodes in this community are weakly interconnected._
- **Why does `powers tool: write_file` connect `powers tool: read_file` to `nova-tool-catalog.mjs`, `powers tool: git`, `powers tool: hermes`, `package.json`, `powers tool: plan`, `superpowers/skills/using-superpowers/references/gemini-tools.md`, `AGENTS.md`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.03431708991077557 - nodes in this community are weakly interconnected._