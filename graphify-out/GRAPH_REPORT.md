# Graph Report - Nova-Powers-CLI  (2026-12-21)

## Corpus Check
- 141 files · ~1,572,678 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .plist 7, .cmd 3, (none) 2)

## Summary
- 2356 nodes · 5507 edges · 132 communities (81 shown, 51 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3947b90a`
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
- isThemeFancy
- Write-WorkshopJournal
- nova-skill-shelf.mjs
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
- Publish-LinkCard
- nova-hermes.mjs
- nova-engines.mjs
- nova-pc-display.mjs
- powers tool: git
- nova-tools.mjs
- nova-omega.mjs
- TapHandler
- Send-ChatTurn
- nova-chat.mjs
- executeActionInner
- Invoke-GogConnectFlow
- AGENTS.md
- nova-browser.mjs
- json
- steps
- nova-droid-mcp.mjs
- powers tool: computer
- Run-LinkWatcher
- power10-standards.mjs
- nova-transaction.mjs
- powers tool: plan
- nova-tool-catalog.mjs
- nova-github.mjs
- Imap-Connect
- nova-mcp-stdio-bridge.mjs
- ref_node_child_process
- nova-powers-mcp.mjs
- nova-reach.mjs
- models-ui.js
- ref_node_fs
- powers_watchdog.py
- graph-documents.py
- nova-search-results.mjs
- nova-omega.mjs
- powers tool: hermes
- nova-opencode.mjs
- Invoke-FileGate
- document-code-safety.py
- mac-voice-live.sh
- nova-learn-sync.mjs
- nova-shared-state.mjs
- nova-job-state.mjs
- nova-codex.mjs
- nova-terminal-model.mjs
- nova-live-desktop.mjs
- writing-skills/SKILL.md
- scripts
- nova-computer.mjs
- repository
- nova-omni.mjs
- update-code-graph.sh
- nova-level5.mjs
- refresh-repository-knowledge.sh
- document-catalog.mjs
- nova-supervisor.mjs
- nova-appforge.mjs
- adb-autoconnect.test.sh
- nova-terminal-catalog.mjs
- nova-job-state.mjs
- test1_phone_probe.sh
- powers tool: opencode
- adb-autoconnect.sh

## God Nodes (most connected - your core abstractions)
1. `powers tool: read_file` - 70 edges
2. `Write-WorkshopJournal()` - 61 edges
3. `Limit-Text()` - 60 edges
4. `powers tool: write_file` - 60 edges
5. `handleInput()` - 59 edges
6. `Invoke-NovaCommandRow()` - 55 edges
7. `Say-Step()` - 54 edges
8. `Invoke-NovaTool()` - 49 edges
9. `Say-Warn()` - 46 edges
10. `executeActionInner()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `source-graph-documents` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs
- `ast-grep` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/ast-grep.md → nova-tool-catalog.mjs
- `mcp-oauth-remote-gateway` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/mcp-oauth-remote-gateway.md → nova-tool-catalog.mjs
- `publish-site` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/publish-site.md → nova-tool-catalog.mjs
- `source-graph-documents` --mentions_tool--> `powers tool: run_command`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (132 total, 51 thin omitted)

### Community 1 - "nova-stream-server.mjs"
Cohesion: 0.06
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
Nodes (61):
- `runAgentPool()`
- `compressToolHistory()`
- `NOVA_LOGO_ART_LINES`
- `NOVA_LOGO_WIDTH`
- `BANNER_FONT`
- `bgJobs`
- `cfg`
- `CONTEXT_TOKEN_BUDGET (+53 more)`

### Community 3 - "nova-rag.mjs"
Cohesion: 0.14
Nodes (22):
- `bm25Rank()`
- `buildCorpus()`
- `chunkMarkdown()`
- `CLI_DIR`
- `q`
- `corpusSig()`
- `ensureCorpus()`
- `EXCLUDE_DIRS (+14 more)`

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
Nodes (48):
- `powers tool: grep`
- `powers tool: plan`
- `powers tool: read_file`
- `powers tool: search_files`
- `powers tool: write_file`
- `agent-merge-conflict-arbiter`
- `antigravity-cli`
- `architecture-diagram (+40 more)`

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

### Community 13 - "isThemeFancy"
Cohesion: 0.11
Nodes (28):
- `bootInfoEntries()`
- `colorizeInfoLine()`
- `ctxEstimateTokens()`
- `drainQueue()`
- `fmtClockTime()`
- `fmtSecs()`
- `fmtTokCount()`
- `gitShortHash() (+20 more)`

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
Cohesion: 0.11
Nodes (30):
- `classifyRoute()`
- `routeTask()`
- `RULES`
- `geminiBridgePids()`
- `geminiEnvKeyPresent()`
- `geminiLiveStatus()`
- `handleAppCommand()`
- `handleBrowserCommand() (+22 more)`

### Community 18 - "runSisterRequestInner"
Cohesion: 0.09
Nodes (30):
- `abortActiveRun()`
- `callLLM()`
- `collectiveLedger()`
- `completionState()`
- `executeAction()`
- `executionHold()`
- `fitContext()`
- `idleTask() (+22 more)`

### Community 19 - "fancy-server.mjs"
Cohesion: 0.11
Nodes (27):
- `bodyOf()`
- `cliStoreFile()`
- `GEMINI_BRIDGE`
- `GEMINI_VENV_PY`
- `geminiKeyPresent()`
- `geminiPids()`
- `geminiStatus()`
- `phoneSteps (+19 more)`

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

### Community 23 - "nova-capabilities.mjs"
Cohesion: 0.15
Nodes (18):
- `ASSISTANT_DEFS`
- `buildAssistantArgs()`
- `buildCapabilityRegistry()`
- `candidatePaths()`
- `discoverAssistants()`
- `findExecutable()`
- `isExecutable()`
- `listSkillNames() (+10 more)`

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

### Community 27 - "nova-hermes.mjs"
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

### Community 28 - "nova-engines.mjs"
Cohesion: 0.26
Nodes (12):
- `adb()`
- `adbBinary()`
- `asList()`
- `building()`
- `CLONES`
- `cloning()`
- `coding()`
- `debugging() (+4 more)`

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

### Community 30 - "powers tool: git"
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

### Community 31 - "nova-tools.mjs"
Cohesion: 0.07
Nodes (9):
- `catalog`
- `compiledDocument()`
- `here`
- `index()`
- `readIndexedDocument()`
- `searchDocuments()`
- `ADB_PATH`
- `defaultShell() (+1 more)`

### Community 32 - "nova-omega.mjs"
Cohesion: 0.15
Nodes (23):
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `callEvolvedTool()`
- `CRT`
- `evolvedStats() (+15 more)`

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

### Community 36 - "executeActionInner"
Cohesion: 0.14
Nodes (20):
- `approvalHold()`
- `destructiveCommandText()`
- `executeActionInner()`
- `fetchOpenRouterModels()`
- `handleProviderCommand()`
- `interactiveModelPick()`
- `journalAdbResult()`
- `listBackgroundJobs() (+12 more)`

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

### Community 39 - "nova-browser.mjs"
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

### Community 48 - "nova-tool-catalog.mjs"
Cohesion: 0.04
Nodes (84):
- `link()`
- `setup-obsidian-vault.sh script`
- `powers tool: absorb_skill`
- `powers tool: adb_action`
- `powers tool: adversarial_swarm`
- `powers tool: antigravity`
- `powers tool: app_forge`
- `powers tool: audit_code (+76 more)`

### Community 49 - "nova-github.mjs"
Cohesion: 0.16
Nodes (15):
- `counts`
- `imp()`
- `results`
- `ROOT`
- `TMP`
- `clean()`
- `execFile`
- `ghRepo() (+7 more)`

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

### Community 51 - "nova-mcp-stdio-bridge.mjs"
Cohesion: 0.25
Nodes (7):
- `chain`
- `forward()`
- `PORT`
- `readToken()`
- `rl`
- `token`
- `TOKEN_FILE`

### Community 52 - "ref_node_child_process"
Cohesion: 0.11
Nodes (18):
- `cache`
- `categories`
- `changes`
- `checks`
- `digest()`
- `inventory()`
- `pauseGate()`
- `remoteEvidence() (+10 more)`

### Community 53 - "nova-powers-mcp.mjs"
Cohesion: 0.06
Nodes (47):
- `resolveAdb()`
- `delay()`
- `makeDapClient()`
- `makeNodeClient()`
- `NovaDebugger`
- `safe()`
- `sessions`
- `simpleValue() (+39 more)`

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
Cohesion: 0.08
Nodes (25):
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR`
- `STORE`
- `GrandmasterEngine`
- `active`
- `logLine()`
- `LOGS (+17 more)`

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

### Community 61 - "powers tool: hermes"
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

### Community 62 - "nova-opencode.mjs"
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

### Community 70 - "nova-learn-sync.mjs"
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
Cohesion: 0.39
Nodes (8):
- `fingerprint()`
- `reconcileJob()`
- `requestJobId()`
- `jobRecord()`
- `jobsDir()`
- `persistJob()`
- `resumeInterruptedJobs()`
- `runAsJob()`

### Community 75 - "nova-codex.mjs"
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

### Community 77 - "nova-live-desktop.mjs"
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

### Community 78 - "writing-skills/SKILL.md"
Cohesion: 0.40
Nodes (4):
- `Mobile ADB recovery`
- `Reconnect and check`
- `Recovery boundaries`
- `Verified on December 15`
- `2026`

### Community 79 - "scripts"
Cohesion: 0.29
Nodes (7):
- `scripts`
- `check`
- `start`
- `start:mcp`
- `start:stream`
- `start:ui`
- `test`

### Community 80 - "nova-computer.mjs"
Cohesion: 0.31
Nodes (6):
- `adb()`
- `adbBinary()`
- `BROWSER_EXES`
- `cap()`
- `ps()`
- `SisterComputer`

### Community 81 - "repository"
Cohesion: 0.50
Nodes (3):
- `Bypass on Harlem Approval — Standing Route (owner 2026-12-16)`
- `Bypass route`
- `in order`
- `The system (Powerful 10 applied)`

### Community 82 - "nova-omni.mjs"
Cohesion: 0.25
Nodes (6):
- `callLLM()`
- `cfg`
- `history`
- `OmniTools`
- `processOmniInput()`
- `STORE`

### Community 84 - "nova-level5.mjs"
Cohesion: 0.36
Nodes (5):
- `evolveTool()`
- `runAdb()`
- `runShell()`
- `slaySamsungPhoneProblems()`
- `STORE`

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

### Community 88 - "nova-appforge.mjs"
Cohesion: 0.29
Nodes (3):
- `servers`
- `SisterAppForge`
- `TEMPLATES`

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

### Community 92 - "nova-job-state.mjs"
Cohesion: 0.73
Nodes (4):
- `fileFor()`
- `readJobRecord()`
- `reserveJobRecord()`
- `writeJobRecord()`

### Community 94 - "powers tool: opencode"
Cohesion: 0.40
Nodes (3):
- `powers tool: opencode`
- `opencode`
- `openhands`

### Community 96 - "adb-autoconnect.sh"
Cohesion: 1.00
Nodes (3):
- `log_line()`
- `set_state()`
- `adb-autoconnect.sh script`

## Knowledge Gaps
- **73 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `Vision` (+68 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 796 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: write_file` connect `powers tool: read_file` to `AGENTS.md`, `nova-tool-catalog.mjs`, `package.json`, `superpowers/skills/using-superpowers/references/gemini-tools.md`, `powers tool: hermes`, `powers tool: git`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _73 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.0125 - nodes in this community are weakly interconnected._
- **Why does `powers tool: read_file` connect `powers tool: read_file` to `AGENTS.md`, `nova-tool-catalog.mjs`, `package.json`, `superpowers/skills/using-superpowers/references/gemini-tools.md`, `powers tool: hermes`, `powers tool: git`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0648018648018648 - nodes in this community are weakly interconnected._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.036635006784260515 - nodes in this community are weakly interconnected._
- **Should `nova-rag.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._