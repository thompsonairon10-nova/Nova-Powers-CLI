# Graph Report - Nova-Powers-CLI  (2026-12-24)

## Corpus Check
- 201 files · ~1,662,793 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .plist 7, (none) 4, .cmd 3)

## Summary
- 3187 nodes · 7782 edges · 162 communities (106 shown, 56 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `341ddf53`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skills/INDEX.md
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
- nova-skill-factory.mjs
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
- ref_node_child_process
- ref_node_crypto
- nova-interaction.mjs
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
- nova-ui-harness.mjs
- repo-parity-check.mjs
- nova-learn-sync.mjs
- nova-tool-catalog.mjs
- powers tool: git
- Imap-Connect
- nova-supervisor.mjs
- ref_node_child_process
- nova-powers-mcp.mjs
- nova-reach.mjs
- models-ui.js
- ref_node_fs
- powers_watchdog.py
- nova-browser.mjs
- nova-search-results.mjs
- nova-reverse-adapters.mjs
- powers tool: web_fetch
- nova-hermes.mjs
- Invoke-FileGate
- document-code-safety.py
- mac-voice-live.sh
- nova-action-parse.mjs
- nova-phone-debug.mjs
- NovaUiInspectMain.java
- nova-shared-state.mjs
- nova-job-state.mjs
- ref_node_os
- nova-terminal-model.mjs
- powers tool: hermes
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
- nova-self-heal.mjs
- nova-omni.mjs
- adb-autoconnect.test.sh
- nova-terminal-catalog.mjs
- nova-workload-lock.mjs
- test1_phone_probe.sh
- transitionState
- live-voice-ui.js
- adb-autoconnect.sh
- saveSessionSelection
- nova-local-runtime-keepalive.ps1
- nova-job-awaken.mjs
- nova-agent-router.mjs
- nova-github.mjs
- nova-reverse-evidence.mjs
- Screen
- nova-opencode.mjs
- nova-terminal-step.mjs
- nova-interaction-phase3.mjs
- nova-skill-registry.mjs
- nova-codex.mjs
- nova-transaction.mjs
- nova-reverse.mjs
- nova-site-awaken.mjs
- ref_node_url
- nova-reverse-backend-verify.mjs
- nova-network-diag.mjs
- nova-reverse-selection.mjs
- powers tool: agent
- setup-obsidian-vault.sh
- nova-workload-lock.test.mjs
- run-ledger.mjs
- check-all-syntax.mjs
- sanitizeJournalValue
- adapter-cancellation.test.mjs

## God Nodes (most connected - your core abstractions)
1. `powers tool: read_file` - 70 edges
2. `handleInput()` - 63 edges
3. `Write-WorkshopJournal()` - 61 edges
4. `Limit-Text()` - 60 edges
5. `powers tool: write_file` - 60 edges
6. `executeActionInner()` - 57 edges
7. `Invoke-NovaCommandRow()` - 55 edges
8. `Say-Step()` - 54 edges
9. `Invoke-NovaTool()` - 49 edges
10. `Say-Warn()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `source-graph-documents` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs
- `mcp-oauth-remote-gateway` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/mcp-oauth-remote-gateway.md → nova-tool-catalog.mjs
- `publish-site` --mentions_tool--> `powers tool: search_files`  [EXTRACTED]
  skills/publish-site.md → nova-tool-catalog.mjs
- `source-graph-documents` --mentions_tool--> `powers tool: run_command`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs
- `antigravity-cli` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/antigravity-cli.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (162 total, 56 thin omitted)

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
Nodes (95):
- `runAgentPool()`
- `NOVA_LOGO_ART_LINES`
- `NOVA_LOGO_WIDTH`
- `APPROVAL_MODE_FILE`
- `approvalMode`
- `BANNER_FONT`
- `bgJobs`
- `bootInfoEntries() (+87 more)`

### Community 3 - "nova-rag.mjs"
Cohesion: 0.14
Nodes (25):
- `handleMemoryCommand()`
- `bm25Rank()`
- `buildCorpus()`
- `chunkMarkdown()`
- `CLI_DIR`
- `q`
- `corpusSig()`
- `ensureCorpus() (+17 more)`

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
Nodes (51):
- `powers tool: doctor`
- `powers tool: grep`
- `powers tool: plan`
- `powers tool: read_file`
- `powers tool: search_files`
- `powers tool: write_file`
- `agent-merge-conflict-arbiter`
- `antigravity-cli (+43 more)`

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
Cohesion: 0.10
Nodes (30):
- `abortActiveRun()`
- `collectiveLedger()`
- `geminiBridgePids()`
- `geminiEnvKeyPresent()`
- `geminiLiveStatus()`
- `handleAppCommand()`
- `handleBrowserCommand()`
- `handleDebugCommand() (+22 more)`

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

### Community 17 - "nova-skill-factory.mjs"
Cohesion: 0.13
Nodes (31):
- `previewSource()`
- `quote()`
- `composePlan()`
- `designSkill()`
- `extractInput()`
- `factoryCanHandle()`
- `matchingRecipes()`
- `pickRecipe() (+23 more)`

### Community 18 - "runSisterRequestInner"
Cohesion: 0.12
Nodes (24):
- `callGlimmer()`
- `callLLM()`
- `callLLMPrimary()`
- `completionState()`
- `executionHold()`
- `fitContext()`
- `idleTask()`
- `isCompletionClaim() (+16 more)`

### Community 19 - "fancy-server.mjs"
Cohesion: 0.12
Nodes (28):
- `runSisterRequest()`
- `bodyOf()`
- `cliStoreFile()`
- `GEMINI_BRIDGE`
- `GEMINI_VENV_PY`
- `geminiKeyPresent()`
- `geminiPids()`
- `geminiStatus() (+20 more)`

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
Nodes (23):
- `activeJobs`
- `appendStep()`
- `archiveMove()`
- `CLI_ROOT`
- `delay()`
- `doneJobs`
- `ensureLocalModel()`
- `HOME_CLI (+15 more)`

### Community 22 - "package.json"
Cohesion: 0.07
Nodes (30):
- `author`
- `bugs`
- `url`
- `dependencies`
- `playwright@^1.66.1`
- `playwright-core@^1.66.1`
- `ws@^8.23.4`
- `description (+22 more)`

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

### Community 27 - "nova-antigravity.mjs"
Cohesion: 0.13
Nodes (26):
- `AGY_BIN`
- `agyCommand()`
- `antigravityAction()`
- `authFailed()`
- `CLI_DIR`
- `extractTurnOutput()`
- `HOME`
- `loadAliases() (+18 more)`

### Community 28 - "ref_node_child_process"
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

### Community 29 - "ref_node_crypto"
Cohesion: 0.08
Nodes (39):
- `desktopGeometry()`
- `desktopLease()`
- `dir`
- `exec`
- `file`
- `keys`
- `normalizePointer()`
- `ownerDesktopInput() (+31 more)`

### Community 30 - "nova-interaction.mjs"
Cohesion: 0.16
Nodes (27):
- `acquireCapability()`
- `blocked()`
- `cliHubInventory()`
- `executeGeneratedApi()`
- `executeGeneratedCli()`
- `reconstructOpenApi()`
- `validateGenerated()`
- `interactionPromptBlock() (+19 more)`

### Community 31 - "nova-tools.mjs"
Cohesion: 0.08
Nodes (10):
- `ADB_PATH`
- `defaultShell()`
- `inFlightCommands`
- `parseTapSummary()`
- `pruneOldestFiles()`
- `recentSuccess`
- `RUN_COMMAND_STATUS`
- `stripAnsi() (+2 more)`

### Community 32 - "nova-omega.mjs"
Cohesion: 0.07
Nodes (41):
- `wakeSelfEvolution()`
- `wakeSwarm()`
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `callEvolvedTool() (+33 more)`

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
Nodes (83):
- `briefFromFeeds()`
- `CACHE_DIR`
- `cacheFile()`
- `cacheStats()`
- `applyClause()`
- `briefingSpeech()`
- `briefingText()`
- `buildView() (+75 more)`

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

### Community 45 - "nova-ui-harness.mjs"
Cohesion: 0.06
Nodes (88):
- `wakeMika()`
- `adb()`
- `adbBin()`
- `anchorsMatch()`
- `anchorTexts()`
- `appendReplay()`
- `atomicWrite()`
- `attr() (+80 more)`

### Community 46 - "repo-parity-check.mjs"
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
Nodes (98):
- `powers tool: absorb_skill`
- `powers tool: adb_action`
- `powers tool: adversarial_swarm`
- `powers tool: antigravity`
- `powers tool: app_forge`
- `powers tool: audit_code`
- `powers tool: auto_learn`
- `powers tool: background_jobs (+90 more)`

### Community 49 - "powers tool: git"
Cohesion: 0.06
Nodes (19):
- `powers tool: capabilities`
- `powers tool: git`
- `powers tool: list_tools`
- `powers tool: memory`
- `apple-notes`
- `code-wiki`
- `darwinian-evolver`
- `dynamic-workflow (+11 more)`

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

### Community 51 - "nova-supervisor.mjs"
Cohesion: 0.10
Nodes (19):
- `chain`
- `forward()`
- `PORT`
- `readToken()`
- `rl`
- `token`
- `TOKEN_FILE`
- `evolveTool() (+11 more)`

### Community 52 - "ref_node_child_process"
Cohesion: 0.09
Nodes (20):
- `cache`
- `categories`
- `changes`
- `checks`
- `digest()`
- `inventory()`
- `pauseGate()`
- `recipes (+12 more)`

### Community 53 - "nova-powers-mcp.mjs"
Cohesion: 0.09
Nodes (35):
- `resolveAdb()`
- `androidShell()`
- `assistantCall()`
- `CONNECTION_FILE`
- `ENABLE_FILE`
- `endpointHost()`
- `execAdb()`
- `getReadOnlyToken() (+27 more)`

### Community 54 - "nova-reach.mjs"
Cohesion: 0.16
Nodes (16):
- `assistants`
- `createReach()`
- `fingerprint()`
- `reach`
- `root`
- `index()`
- `indexes`
- `pump() (+8 more)`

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
Cohesion: 0.05
Nodes (33):
- `KEYSTORE`
- `ROOT`
- `runWithFake()`
- `startFakeModel()`
- `STORE`
- `runScript()`
- `runSyncCheck()`
- `home (+25 more)`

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

### Community 58 - "nova-browser.mjs"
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
Cohesion: 0.10
Nodes (31):
- `auditApkPermissions()`
- `auditFile()`
- `binwalkAnalyze()`
- `compareApkVersions()`
- `compareBinaries()`
- `debugNativeProgram()`
- `detectFirmwareFilesystem()`
- `detectItEasyIdentify() (+23 more)`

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

### Community 73 - "nova-shared-state.mjs"
Cohesion: 0.14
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

### Community 75 - "ref_node_os"
Cohesion: 0.09
Nodes (16):
- `adb()`
- `adbBinary()`
- `BROWSER_EXES`
- `cap()`
- `ps()`
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR (+8 more)`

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

### Community 77 - "powers tool: hermes"
Cohesion: 0.08
Nodes (11):
- `powers tool: clone`
- `powers tool: hermes`
- `powers tool: sandbox_test`
- `excel-author`
- `here-now`
- `hermes-agent`
- `hermes-s6-container-supervision`
- `microsoft-office (+3 more)`

### Community 78 - "nova-phone-bridge.mjs"
Cohesion: 0.13
Nodes (14):
- `classifyRoute()`
- `routeTask()`
- `RULES`
- `outboxDirs()`
- `PAIR_CODE_FILE`
- `PAIR_CODE_SOURCE`
- `PAIR_RECORD`
- `pairingSummary() (+6 more)`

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

### Community 88 - "nova-self-heal.mjs"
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

### Community 89 - "nova-omni.mjs"
Cohesion: 0.25
Nodes (6):
- `callLLM()`
- `cfg`
- `history`
- `OmniTools`
- `processOmniInput()`
- `STORE`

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
Cohesion: 0.12
Nodes (15):
- `transitionState()`
- `acquireHeavyweightLock()`
- `availableMemBytes()`
- `_availCache`
- `cleanupAllTempWorkspaces()`
- `cleanupTempWorkspace()`
- `getHeavyweightLockHolder()`
- `HARDWARE (+7 more)`

### Community 95 - "live-voice-ui.js"
Cohesion: 0.15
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
Cohesion: 0.22
Nodes (16):
- `executeAction()`
- `fetchOpenRouterModels()`
- `glimmerOff()`
- `glimmerOn()`
- `glimmerReachable()`
- `handleProviderCommand()`
- `interactiveModelPick()`
- `isAutoApproval() (+8 more)`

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

### Community 99 - "nova-job-awaken.mjs"
Cohesion: 0.13
Nodes (20):
- `cliHubManifest()`
- `cliHubRoot()`
- `HARNESSES`
- `INTELWATCH_BOOT`
- `runCliHubHarness()`
- `sanitizeArgv()`
- `awakenJob()`
- `classifyJob() (+12 more)`

### Community 100 - "nova-agent-router.mjs"
Cohesion: 0.24
Nodes (9):
- `availability()`
- `CORE_KINDS`
- `HANDOFF_FILE`
- `inferLockStatus()`
- `MEM`
- `NovaAgentRouter`
- `snapshot()`
- `TIERS (+1 more)`

### Community 101 - "nova-github.mjs"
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

### Community 102 - "nova-reverse-evidence.mjs"
Cohesion: 0.19
Nodes (8):
- `parseHeaders()`
- `startOtelSpan()`
- `fingerprintFile()`
- `redactSecrets()`
- `SECRET_REDACTION_RULES`
- `serializeEvidence()`
- `sha256()`
- `VALID_TRANSITIONS`

### Community 104 - "nova-opencode.mjs"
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

### Community 105 - "nova-terminal-step.mjs"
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

### Community 106 - "nova-interaction-phase3.mjs"
Cohesion: 0.21
Nodes (24):
- `generateApiCli()`
- `generateApiClient()`
- `generateCliHarness()`
- `generateMcpSchema()`
- `inferSchema()`
- `redactInteraction()`
- `autoAcquireCapability()`
- `extractRoutes() (+16 more)`

### Community 107 - "nova-skill-registry.mjs"
Cohesion: 0.24
Nodes (24):
- `writeJobSkill()`
- `createSiteSkill()`
- `siteSkillName()`
- `skillFactoryTool()`
- `discoverCapabilities()`
- `distinctive()`
- `duplicateOf()`
- `emptyRegistry() (+16 more)`

### Community 108 - "nova-codex.mjs"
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

### Community 110 - "nova-reverse.mjs"
Cohesion: 0.20
Nodes (18):
- `wakeReverse()`
- `decompileBinary()`
- `detectUnsafeConfig()`
- `disassembleBinary()`
- `ghidraAnalyze()`
- `inspectImportsExports()`
- `rizinAnalyze()`
- `cancelAllReverseTasks() (+10 more)`

### Community 111 - "nova-site-awaken.mjs"
Cohesion: 0.17
Nodes (22):
- `absUrl()`
- `awakenSite()`
- `awakenSitesFromObjective()`
- `cleanUrl()`
- `CLONES`
- `cloneSite()`
- `collectAssets()`
- `extractRoutes() (+14 more)`

### Community 112 - "ref_node_url"
Cohesion: 0.13
Nodes (12):
- `catalog`
- `compiledDocument()`
- `here`
- `index()`
- `readIndexedDocument()`
- `searchDocuments()`
- `helper`
- `dir (+4 more)`

### Community 115 - "nova-reverse-backend-verify.mjs"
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

### Community 116 - "nova-network-diag.mjs"
Cohesion: 0.31
Nodes (6):
- `analyzeAuthorizedPackets()`
- `classifyError()`
- `diagnoseNetwork()`
- `spawnTcpdump()`
- `tcpProbe()`
- `HOME`

### Community 117 - "nova-reverse-selection.mjs"
Cohesion: 0.24
Nodes (8):
- `EvidenceState`
- `checkCompatibility()`
- `detectFileType()`
- `entryFor()`
- `OPERATION_FILETYPE`
- `priorities`
- `selectBackend()`
- `SELECTION_TABLE`

### Community 118 - "powers tool: agent"
Cohesion: 0.29
Nodes (5):
- `powers tool: agent`
- `powers tool: opencode`
- `opencode`
- `openhands`
- `speech-to-text`

### Community 126 - "sanitizeJournalValue"
Cohesion: 0.67
Nodes (3):
- `journal()`
- `redactJournalText()`
- `sanitizeJournalValue()`

## Knowledge Gaps
- **95 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `Vision` (+90 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1012 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **56 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: read_file` connect `powers tool: read_file` to `powers tool: hermes`, `nova-tool-catalog.mjs`, `powers tool: git`, `package.json`, `superpowers/skills/using-superpowers/references/gemini-tools.md`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _95 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.012422360248447204 - nodes in this community are weakly interconnected._
- **Why does `powers tool: write_file` connect `powers tool: read_file` to `powers tool: hermes`, `nova-tool-catalog.mjs`, `powers tool: git`, `package.json`, `superpowers/skills/using-superpowers/references/gemini-tools.md`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.053554040895813046 - nodes in this community are weakly interconnected._
- **Why does `powers tool: grep` connect `powers tool: read_file` to `nova-tool-catalog.mjs`, `diagnosing-superpowers/SKILL.md`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.03277674706246135 - nodes in this community are weakly interconnected._