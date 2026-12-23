# Graph Report - Nova-Powers-CLI  (2026-12-23)

## Corpus Check
- 178 files · ~1,628,008 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .plist 7, .cmd 3, (none) 2)

## Summary
- 2823 nodes · 6750 edges · 151 communities (102 shown, 49 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6360db92`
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
- powers tool: write_file
- runSisterRequestInner
- fancy-server.mjs
- Invoke-FallbackTurn
- nova-sister-worker.mjs
- package.json
- executeActionInner
- nova-phone-workshop.mjs
- nova-agent-tasks.mjs
- Publish-LinkCard
- nova-antigravity.mjs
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
- ref_node_crypto
- nova-phone-bridge.mjs
- pty_slash_picker_test.py
- powers tool: web_fetch
- repository
- acceptance-test.mjs
- update-code-graph.sh
- powers tool: plan
- refresh-repository-knowledge.sh
- document-catalog.mjs
- nova-context-manager.mjs
- nova-codex.mjs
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
- repo-parity-check.mjs
- nova-reverse-evidence.mjs
- Screen
- dependencies
- nova-terminal-render.mjs
- powers tool: plan
- powers tool: doctor
- nova-router.mjs
- decompileBinary
- sanitizeJournalValue
- scripts
- repository
- ref_node_fs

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
- `auteur` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/auteur.md → nova-tool-catalog.mjs
- `baoyu-article-illustrator` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/baoyu-article-illustrator.md → nova-tool-catalog.mjs
- `computer-use` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/computer-use.md → nova-tool-catalog.mjs
- `grok` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/grok.md → nova-tool-catalog.mjs
- `simple-english` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/simple-english.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (151 total, 49 thin omitted)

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
Cohesion: 0.18
Nodes (20):
- `canAutoRecover()`
- `claimRecovery()`
- `dirDefault`
- `listBackground()`
- `pathFor()`
- `processAlive()`
- `readBackground()`
- `readOnly (+12 more)`

### Community 9 - "powers tool: read_file"
Cohesion: 0.04
Nodes (45):
- `powers tool: capabilities`
- `powers tool: git`
- `powers tool: grep`
- `powers tool: list_tools`
- `powers tool: memory`
- `powers tool: read_file`
- `powers tool: search_files`
- `agent-merge-conflict-arbiter (+37 more)`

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
Cohesion: 0.12
Nodes (18):
- `CollectiveLedger`
- `createCollectiveLedger()`
- `fingerprintFile()`
- `pidAlive()`
- `redactEvidence()`
- `sleepSync()`
- `auditChangeSet()`
- `collectFiles() (+10 more)`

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
Cohesion: 0.09
Nodes (34):
- `exec`
- `macDesktop()`
- `native()`
- `abortActiveRun()`
- `collectiveLedger()`
- `executeAction()`
- `geminiBridgePids()`
- `geminiEnvKeyPresent() (+26 more)`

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

### Community 17 - "powers tool: write_file"
Cohesion: 0.05
Nodes (26):
- `powers tool: hermes`
- `powers tool: write_file`
- `architecture-diagram`
- `auteur`
- `baoyu-article-illustrator`
- `baoyu-infographic`
- `cloudflare-temporary-deploy`
- `computer-use (+18 more)`

### Community 18 - "runSisterRequestInner"
Cohesion: 0.10
Nodes (27):
- `isRecoveryRead()`
- `callGlimmer()`
- `callLLM()`
- `callLLMPrimary()`
- `completionState()`
- `executionHold()`
- `fitContext()`
- `idleTask() (+19 more)`

### Community 19 - "fancy-server.mjs"
Cohesion: 0.06
Nodes (40):
- `bundledInstalled()`
- `bundledRoot()`
- `cap()`
- `DEFAULT_TIMEOUT`
- `ENGINES`
- `ensure()`
- `HEADLESS`
- `loadPlaywright() (+32 more)`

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
Cohesion: 0.10
Nodes (32):
- `activeJobs`
- `appendStep()`
- `archiveMove()`
- `CLI_ROOT`
- `delay()`
- `doneJobs`
- `ensureLocalModel()`
- `HOME_CLI (+24 more)`

### Community 22 - "package.json"
Cohesion: 0.12
Nodes (14):
- `author`
- `bugs`
- `url`
- `description`
- `devDependencies`
- `engines`
- `node`
- `homepage (+6 more)`

### Community 23 - "executeActionInner"
Cohesion: 0.12
Nodes (33):
- `approvalHold()`
- `destructiveCommandText()`
- `executeActionInner()`
- `journalAdbResult()`
- `listBackgroundJobs()`
- `persistPlan()`
- `phoneGrantAllows()`
- `readdirSafe() (+25 more)`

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

### Community 27 - "nova-antigravity.mjs"
Cohesion: 0.12
Nodes (25):
- `AGY_BIN`
- `antigravityAction()`
- `authFailed()`
- `CLI_DIR`
- `extractTurnOutput()`
- `HOME`
- `loadAliases()`
- `longestText() (+17 more)`

### Community 28 - "nova-engines.mjs"
Cohesion: 0.12
Nodes (18):
- `servers`
- `SisterAppForge`
- `TEMPLATES`
- `SisterComputer`
- `adb()`
- `adbBinary()`
- `asList()`
- `building() (+10 more)`

### Community 29 - "nova-pc-display.mjs"
Cohesion: 0.07
Nodes (47):
- `desktopGeometry()`
- `desktopLease()`
- `dir`
- `exec`
- `file`
- `keys`
- `normalizePointer()`
- `ownerDesktopInput() (+39 more)`

### Community 30 - "AGENTS.md"
Cohesion: 0.06
Nodes (8):
- `powers tool: clone`
- `powers tool: opencode`
- `powers tool: reverse`
- `powers tool: sandbox_test`
- `maps`
- `obsidian-second-brain`
- `opencode`
- `openhands`

### Community 31 - "nova-tools.mjs"
Cohesion: 0.08
Nodes (8):
- `ADB_PATH`
- `inFlightCommands`
- `parseTapSummary()`
- `pruneOldestFiles()`
- `recentSuccess`
- `RUN_COMMAND_STATUS`
- `summarizeRunOutput()`
- `writeRunLogArtifact()`

### Community 32 - "nova-omega.mjs"
Cohesion: 0.14
Nodes (25):
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `callEvolvedTool()`
- `CRT`
- `evolvedStats() (+17 more)`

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
Cohesion: 0.11
Nodes (25):
- `ADVISORY_FLAGS`
- `ASSISTANT_DEFS`
- `buildAssistantArgs()`
- `buildCapabilityRegistry()`
- `candidatePaths()`
- `discoverAdvisoryAssistants()`
- `discoverAssistants()`
- `findExecutable() (+17 more)`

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
Cohesion: 0.19
Nodes (19):
- `BIN_CANDIDATE`
- `CLI_DIR`
- `hermesAction()`
- `HOME`
- `INSTALLER_BIN`
- `INSTALLER_TARGET`
- `loadAliases()`
- `mcpSdkInstalled() (+11 more)`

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
Cohesion: 0.14
Nodes (13):
- `startNovaPowersUi()`
- `checked`
- `DEFAULT_SOURCES`
- `incrementalSyntax()`
- `latestSnapshotHash()`
- `listSourceFiles()`
- `NovaSelfHeal`
- `pruneSnapshots() (+5 more)`

### Community 47 - "nova-learn-sync.mjs"
Cohesion: 0.20
Nodes (17):
- `collectAntigravity()`
- `collectHermes()`
- `collectOpenCode()`
- `collectPowers()`
- `hermesBin()`
- `HOME`
- `isoFromMs()`
- `learnSync() (+9 more)`

### Community 48 - "nova-tool-catalog.mjs"
Cohesion: 0.04
Nodes (89):
- `powers tool: absorb_skill`
- `powers tool: adb_action`
- `powers tool: adversarial_swarm`
- `powers tool: antigravity`
- `powers tool: app_forge`
- `powers tool: audit_code`
- `powers tool: auto_learn`
- `powers tool: background_jobs (+81 more)`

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
Cohesion: 0.10
Nodes (19):
- `cache`
- `categories`
- `changes`
- `checks`
- `digest()`
- `inventory()`
- `pauseGate()`
- `recipes (+11 more)`

### Community 53 - "nova-powers-mcp.mjs"
Cohesion: 0.07
Nodes (46):
- `resolveAdb()`
- `androidShell()`
- `assistantCall()`
- `CONNECTION_FILE`
- `ENABLE_FILE`
- `endpointHost()`
- `execAdb()`
- `getReadOnlyToken() (+38 more)`

### Community 54 - "nova-reach.mjs"
Cohesion: 0.16
Nodes (17):
- `assistants`
- `createReach()`
- `fingerprint()`
- `groupReachStatus()`
- `reach`
- `root`
- `index()`
- `indexes (+9 more)`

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
Nodes (25):
- `helper`
- `previewSource()`
- `quote()`
- `runWithFake()`
- `startFakeModel()`
- `STORE`
- `runScript()`
- `runSyncCheck() (+17 more)`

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
Cohesion: 0.13
Nodes (24):
- `auditApkPermissions()`
- `compareApkVersions()`
- `detectUnsafeConfig()`
- `inspectApk()`
- `inspectImportsExports()`
- `inspectSymbols()`
- `jadxAnalyzeApk()`
- `reaAnalyzeApk() (+16 more)`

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
Nodes (22):
- `auditFile()`
- `binwalkAnalyze()`
- `compareBinaries()`
- `debugNativeProgram()`
- `detectFirmwareFilesystem()`
- `detectItEasyIdentify()`
- `extractFirmwareComponents()`
- `extractStackTrace() (+14 more)`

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
Cohesion: 0.26
Nodes (15):
- `closeUnclosed()`
- `CONTROL_ESCAPES`
- `diagnoseJsonError()`
- `escapeControlChar()`
- `isHex4()`
- `parseActionJson()`
- `parseActionMatches()`
- `parseNativeToolArguments() (+7 more)`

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
Cohesion: 0.14
Nodes (11):
- `createEvidence()`
- `acquireHeavyweightLock()`
- `cleanupAllTempWorkspaces()`
- `getHeavyweightLockHolder()`
- `HARDWARE`
- `HEAVYWEIGHT_OPERATIONS`
- `heavyweightQueue`
- `isHeavyweight() (+3 more)`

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
Cohesion: 0.22
Nodes (6):
- `active`
- `logLine()`
- `LOGS`
- `NovaProcesses`
- `safeText()`
- `temp`

### Community 76 - "nova-terminal-model.mjs"
Cohesion: 0.38
Nodes (10):
- `applySharedModelCommand()`
- `isPlanStepPlaceholder()`
- `parseSharedModelCommand()`
- `PLAN_STEP_FIELDS`
- `planStepDeepText()`
- `planStepText()`
- `readablePlanValue()`
- `readTerminalModelSelection() (+2 more)`

### Community 77 - "ref_node_crypto"
Cohesion: 0.11
Nodes (12):
- `counts`
- `imp()`
- `results`
- `ROOT`
- `TMP`
- `catalog`
- `compiledDocument()`
- `here (+4 more)`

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

### Community 80 - "powers tool: web_fetch"
Cohesion: 0.16
Nodes (5):
- `powers tool: edit_file`
- `powers tool: glob`
- `powers tool: web_fetch`
- `adb-youtube-full-control`
- `evaluating-llms-harness`

### Community 81 - "repository"
Cohesion: 0.50
Nodes (3):
- `Bypass on Harlem Approval — Standing Route (owner 2026-12-16)`
- `Bypass route`
- `in order`
- `The system (Powerful 10 applied)`

### Community 82 - "acceptance-test.mjs"
Cohesion: 0.25
Nodes (6):
- `link()`
- `setup-obsidian-vault.sh script`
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

### Community 88 - "nova-codex.mjs"
Cohesion: 0.19
Nodes (15):
- `authFailed()`
- `CLI_DIR`
- `CODEX_BIN`
- `codexAction()`
- `HOME`
- `loadAliases()`
- `metadataAction()`
- `pickSessionId() (+7 more)`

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
Cohesion: 0.20
Nodes (8):
- `Ensure-LocalModel()`
- `Test-Model()`
- `Get-Elevated()`
- `Test-PortFree()`
- `Write-Status()`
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

### Community 101 - "repo-parity-check.mjs"
Cohesion: 0.18
Nodes (9):
- `../../../../tools/repo-parity-check.mjs`
- `checkParity()`
- `COMBINE_ONLY`
- `EXCLUDED`
- `hashText()`
- `listFiles()`
- `NORMALIZATIONS`
- `normalize() (+1 more)`

### Community 102 - "nova-reverse-evidence.mjs"
Cohesion: 0.28
Nodes (6):
- `fingerprintFile()`
- `redactSecrets()`
- `SECRET_REDACTION_RULES`
- `serializeEvidence()`
- `sha256()`
- `VALID_TRANSITIONS`

### Community 105 - "dependencies"
Cohesion: 0.22
Nodes (9):
- `dependencies`
- `@elevenlabs/client@^1.42.0`
- `playwright@^1.65.2`
- `playwright-core@^1.65.2`
- `ws@^8.23.1`
- `@elevenlabs/client`
- `playwright`
- `playwright-core (+1 more)`

### Community 106 - "nova-terminal-render.mjs"
Cohesion: 0.57
Nodes (5):
- `modelPickerChild()`
- `fitLine()`
- `physicalRows()`
- `terminalCols()`
- `visibleWidth()`

### Community 107 - "powers tool: plan"
Cohesion: 0.29
Nodes (4):
- `powers tool: plan`
- `claude-code`
- `spike`
- `subagent-driven-development`

### Community 108 - "powers tool: doctor"
Cohesion: 0.40
Nodes (3):
- `powers tool: doctor`
- `ast-grep`
- `reddit-reading`

### Community 109 - "nova-router.mjs"
Cohesion: 0.38
Nodes (5):
- `classifyRoute()`
- `routeTask()`
- `RULES`
- `q`
- `hybridText()`

### Community 110 - "decompileBinary"
Cohesion: 0.67
Nodes (4):
- `decompileBinary()`
- `disassembleBinary()`
- `ghidraAnalyze()`
- `rizinAnalyze()`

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

### Community 115 - "repository"
Cohesion: 0.67
Nodes (3):
- `repository`
- `type`
- `url`

### Community 120 - "ref_node_fs"
Cohesion: 0.10
Nodes (14):
- `adb()`
- `adbBinary()`
- `BROWSER_EXES`
- `cap()`
- `ps()`
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR (+6 more)`

## Knowledge Gaps
- **90 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `Vision` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 933 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: read_file` connect `powers tool: read_file` to `powers tool: plan`, `nova-tool-catalog.mjs`, `powers tool: write_file`, `powers tool: web_fetch`, `package.json`, `AGENTS.md`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.012578616352201259 - nodes in this community are weakly interconnected._
- **Why does `powers tool: hermes` connect `powers tool: write_file` to `nova-tool-catalog.mjs`, `AGENTS.md`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.053554040895813046 - nodes in this community are weakly interconnected._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.03431708991077557 - nodes in this community are weakly interconnected._
- **Should `Nova.ps1` be split into smaller, more focused modules?**
  _Cohesion score 0.07542087542087542 - nodes in this community are weakly interconnected._