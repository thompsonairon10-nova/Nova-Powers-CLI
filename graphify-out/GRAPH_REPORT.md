# Graph Report - Nova-Powers-CLI  (2026-12-18)

## Corpus Check
- 126 files · ~1,546,300 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .plist 6, .cmd 3, (none) 2)

## Summary
- 2218 nodes · 5160 edges · 121 communities (75 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c316a753`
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
- powers tool: search_files
- nova-shoulder.mjs
- isThemeFancy
- Write-WorkshopJournal
- nova-skill-shelf.mjs
- nova-recovery.mjs
- handleInput
- runSisterRequestInner
- fancy-server.mjs
- Say-Warn
- nova-sister-worker.mjs
- package.json
- nova-capabilities.mjs
- nova-phone-workshop.mjs
- nova-phone-bridge.mjs
- Publish-LinkCard
- nova-hermes.mjs
- ref_node_child_process
- nova-pc-display.mjs
- AGENTS.md
- nova-tools.mjs
- nova-phone-debug.mjs
- TapHandler
- Send-ChatTurn
- nova-chat.mjs
- nova-terminal-model.mjs
- Invoke-GogConnectFlow
- nova-browser.mjs
- nova-codex.mjs
- json
- steps
- nova-droid-mcp.mjs
- powers tool: computer
- Run-LinkWatcher
- nova-omega.mjs
- nova-transaction.mjs
- powers tool: plan
- nova-tool-catalog.mjs
- acceptance-test.mjs
- Imap-Connect
- nova-supervisor.mjs
- power10-standards.mjs
- nova-powers-mcp.mjs
- ref_node_url
- models-ui.js
- ref_node_fs
- powers_watchdog.py
- graph-documents.py
- nova-search-results.mjs
- nova-omega.mjs
- nova-learn-sync.mjs
- nova-opencode.mjs
- document-code-safety.py
- mac-voice-live.sh
- dependencies
- nova-omni.mjs
- nova-shared-state.mjs
- nova-job-state.mjs
- smoke-test.mjs
- executeActionInner
- nova-terminal-catalog.mjs
- writing-skills/SKILL.md
- scripts
- nova-router.mjs
- repository
- nova-level5.mjs
- update-code-graph.sh
- refresh-repository-knowledge.sh
- document-catalog.mjs
- nova-supervisor.mjs
- repository
- test1_phone_probe.sh

## God Nodes (most connected - your core abstractions)
1. `powers tool: read_file` - 70 edges
2. `Write-WorkshopJournal()` - 61 edges
3. `Limit-Text()` - 60 edges
4. `powers tool: write_file` - 60 edges
5. `Invoke-NovaCommandRow()` - 55 edges
6. `handleInput()` - 55 edges
7. `Say-Step()` - 54 edges
8. `Invoke-NovaTool()` - 49 edges
9. `Say-Warn()` - 46 edges
10. `powers tool: search_files` - 37 edges

## Surprising Connections (you probably didn't know these)
- `grill-me` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/grill-me.md → nova-tool-catalog.mjs
- `llm-wiki` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/llm-wiki.md → nova-tool-catalog.mjs
- `osint-investigation` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/osint-investigation.md → nova-tool-catalog.mjs
- `sdlc-review` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/sdlc-review.md → nova-tool-catalog.mjs
- `source-graph-documents` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/source-graph-documents.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (121 total, 46 thin omitted)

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
Nodes (59):
- `compressToolHistory()`
- `NOVA_LOGO_ART_LINES`
- `NOVA_LOGO_WIDTH`
- `BANNER_FONT`
- `bgJobs`
- `cfg`
- `CONTEXT_TOKEN_BUDGET`
- `contextSummaries (+51 more)`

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
Cohesion: 0.07
Nodes (61):
- `Collect-Uia()`
- `Copy-GateTree()`
- `Do-Turn()`
- `Ensure-CallerApiKey()`
- `Ensure-CallerBuilt()`
- `Ensure-Win()`
- `Get-CallerDir()`
- `Get-CallerEnv() (+53 more)`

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
Cohesion: 0.08
Nodes (54):
- `Convert-VttToText()`
- `Copy-StartMenuShortcutToDesktop()`
- `Get-BrowserDestination()`
- `Get-BrowserToken()`
- `Get-GogClientDownload()`
- `Get-InstallerFamily()`
- `Get-LanguageForExtension()`
- `Get-StoredCredential() (+46 more)`

### Community 8 - "desktop-preferences-checkpoint.test.mjs"
Cohesion: 0.20
Nodes (17):
- `canAutoRecover()`
- `claimRecovery()`
- `dirDefault`
- `isRecoveryRead()`
- `listBackground()`
- `pathFor()`
- `processAlive()`
- `readBackground() (+9 more)`

### Community 9 - "powers tool: read_file"
Cohesion: 0.03
Nodes (46):
- `powers tool: grep`
- `powers tool: hermes`
- `powers tool: plan`
- `powers tool: read_file`
- `powers tool: write_file`
- `antigravity-cli`
- `architecture-diagram`
- `arxiv (+38 more)`

### Community 10 - "Invoke-NovaCommandRow"
Cohesion: 0.11
Nodes (46):
- `Add-WorkaroundDuty()`
- `C-Seq()`
- `Complete-LiveStep()`
- `Ensure-Adb()`
- `Find-HelperAdb()`
- `Find-ToolJson()`
- `Format-StepLine()`
- `Get-AdbPath() (+38 more)`

### Community 11 - "powers tool: search_files"
Cohesion: 0.05
Nodes (32):
- `powers tool: capabilities`
- `powers tool: doctor`
- `powers tool: git`
- `powers tool: list_tools`
- `powers tool: memory`
- `powers tool: search_files`
- `agent-merge-conflict-arbiter`
- `apple-notes (+24 more)`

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
Cohesion: 0.16
Nodes (31):
- `Add-FeedLine()`
- `Add-MakerNote()`
- `Copy-SeedIfAbsent()`
- `Enter-StoreLock()`
- `Exit-StoreLock()`
- `Get-GoalWorkspaceSlug()`
- `Get-ProactiveState()`
- `Get-RoutinesStore() (+23 more)`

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
Cohesion: 0.14
Nodes (23):
- `abortActiveRun()`
- `geminiBridgePids()`
- `geminiEnvKeyPresent()`
- `geminiLiveStatus()`
- `handleAppCommand()`
- `handleBrowserCommand()`
- `handleDebugCommand()`
- `handleEngineCommand() (+15 more)`

### Community 18 - "runSisterRequestInner"
Cohesion: 0.13
Nodes (22):
- `callLLM()`
- `completionState()`
- `executeAction()`
- `fitContext()`
- `isCompletionClaim()`
- `isHardRefusal()`
- `isRefusalReply()`
- `professionalBlocker() (+14 more)`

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

### Community 20 - "Say-Warn"
Cohesion: 0.07
Nodes (66):
- `Add-FallbackQueueJob()`
- `Adopt-BrainCard()`
- `Ask-ForKey()`
- `Ask-ForLocalModel()`
- `Ask-ForModel()`
- `Ask-ForProvider()`
- `Confirm-BrowserUpload()`
- `Ensure-GmailSetup() (+58 more)`

### Community 21 - "nova-sister-worker.mjs"
Cohesion: 0.06
Nodes (43):
- `Ensure-LocalModel()`
- `Test-Model()`
- `Get-Elevated()`
- `Test-PortFree()`
- `Write-Status()`
- `Repair-BrokenSources()`
- `Start-ServersOnce()`
- `Test-PortFree() (+35 more)`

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

### Community 23 - "nova-capabilities.mjs"
Cohesion: 0.14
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

### Community 26 - "Publish-LinkCard"
Cohesion: 0.13
Nodes (27):
- `ConvertFrom-PointB64()`
- `ConvertTo-Base64Url()`
- `ConvertTo-PointB64()`
- `Ensure-LinkSecret()`
- `Get-LinkDiscoveryState()`
- `Get-LinkEndpoints()`
- `Get-LinkIdentity()`
- `Get-LinkSignature() (+19 more)`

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

### Community 28 - "ref_node_child_process"
Cohesion: 0.09
Nodes (24):
- `servers`
- `SisterAppForge`
- `TEMPLATES`
- `adb()`
- `adbBinary()`
- `BROWSER_EXES`
- `cap()`
- `ps() (+16 more)`

### Community 29 - "nova-pc-display.mjs"
Cohesion: 0.09
Nodes (40):
- `desktopGeometry()`
- `desktopLease()`
- `dir`
- `exec`
- `file`
- `keys`
- `normalizePointer()`
- `ownerDesktopInput() (+32 more)`

### Community 30 - "AGENTS.md"
Cohesion: 0.07
Nodes (6):
- `powers tool: clone`
- `powers tool: opencode`
- `powers tool: sandbox_test`
- `obsidian-second-brain`
- `opencode`
- `openhands`

### Community 32 - "nova-phone-debug.mjs"
Cohesion: 0.20
Nodes (13):
- `resolveAdb()`
- `adb()`
- `ADB_PATH`
- `adbBinary()`
- `cap()`
- `deviceList()`
- `ensure()`
- `packageVersion() (+5 more)`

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
Cohesion: 0.18
Nodes (16):
- `Ensure-Language()`
- `Ensure-Tool()`
- `Find-LanguageRow()`
- `Find-ToolRow()`
- `Get-BrainStatePlainWord()`
- `Get-BrainStateSummary()`
- `Get-ScoopExePath()`
- `Get-WingetExePath() (+8 more)`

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

### Community 36 - "nova-terminal-model.mjs"
Cohesion: 0.19
Nodes (18):
- `fetchOpenRouterModels()`
- `handleProviderCommand()`
- `interactiveModelPick()`
- `planFlowLine()`
- `printOpenRouterModels()`
- `printProviderStatus()`
- `providerStatus()`
- `recommendOpenRouterModels() (+10 more)`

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
Cohesion: 0.10
Nodes (50):
- `Add-StreamStepFile()`
- `Close-InterruptedJobs()`
- `Drain-PCOutbox()`
- `Ensure-SharedLinkDirs()`
- `Get-CappedSteps()`
- `Get-FrameFileForId()`
- `Get-JobTimeoutSec()`
- `Get-LedgerEntry() (+42 more)`

### Community 45 - "nova-omega.mjs"
Cohesion: 0.16
Nodes (22):
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `callEvolvedTool()`
- `CRT`
- `evolveTool() (+14 more)`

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
Cohesion: 0.04
Nodes (77):
- `powers tool: absorb_skill`
- `powers tool: adb_action`
- `powers tool: adversarial_swarm`
- `powers tool: antigravity`
- `powers tool: app_forge`
- `powers tool: audit_code`
- `powers tool: auto_learn`
- `powers tool: background_jobs (+69 more)`

### Community 49 - "acceptance-test.mjs"
Cohesion: 0.22
Nodes (5):
- `counts`
- `imp()`
- `results`
- `ROOT`
- `TMP`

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
Cohesion: 0.22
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
Cohesion: 0.08
Nodes (33):
- `delay()`
- `makeDapClient()`
- `makeNodeClient()`
- `NovaDebugger`
- `safe()`
- `sessions`
- `simpleValue()`
- `waitFor() (+25 more)`

### Community 54 - "ref_node_url"
Cohesion: 0.15
Nodes (8):
- `catalog`
- `compiledDocument()`
- `here`
- `index()`
- `readIndexedDocument()`
- `searchDocuments()`
- `file`
- `dir`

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
Cohesion: 0.10
Nodes (23):
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR`
- `STORE`
- `fileFor()`
- `readJobRecord()`
- `reserveJobRecord()`
- `writeJobRecord() (+15 more)`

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

### Community 61 - "nova-learn-sync.mjs"
Cohesion: 0.24
Nodes (15):
- `collectAntigravity()`
- `collectHermes()`
- `collectOpenCode()`
- `collectPowers()`
- `hermesBin()`
- `HOME`
- `isoFromMs()`
- `learnSync() (+7 more)`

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

### Community 66 - "document-code-safety.py"
Cohesion: 0.29
Nodes (5):
- `g1_scan()`
- `in_def()`
- `in_detector_literal()`
- `safe_document()`
- `shannon()`

### Community 70 - "dependencies"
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

### Community 71 - "nova-omni.mjs"
Cohesion: 0.25
Nodes (6):
- `callLLM()`
- `cfg`
- `history`
- `OmniTools`
- `processOmniInput()`
- `STORE`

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

### Community 76 - "executeActionInner"
Cohesion: 0.18
Nodes (10):
- `runAgentPool()`
- `approvalHold()`
- `destructiveCommandText()`
- `executeActionInner()`
- `journalAdbResult()`
- `persistPlan()`
- `phoneGrantAllows()`
- `readdirSafe() (+2 more)`

### Community 77 - "nova-terminal-catalog.mjs"
Cohesion: 0.40
Nodes (4):
- `SHORTCUTS`
- `terminalCommandCatalog()`
- `TOOL_CATALOG`
- `targets`

### Community 78 - "writing-skills/SKILL.md"
Cohesion: 0.25
Nodes (6):
- `link()`
- `setup-obsidian-vault.sh script`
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

### Community 80 - "nova-router.mjs"
Cohesion: 0.32
Nodes (6):
- `classifyRoute()`
- `routeTask()`
- `RULES`
- `handleMemoryCommand()`
- `q`
- `hybridText()`

### Community 81 - "repository"
Cohesion: 0.50
Nodes (3):
- `Bypass on Harlem Approval — Standing Route (owner 2026-12-16)`
- `Bypass route`
- `in order`
- `The system (Powerful 10 applied)`

### Community 82 - "nova-level5.mjs"
Cohesion: 0.43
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

### Community 88 - "repository"
Cohesion: 0.67
Nodes (3):
- `repository`
- `type`
- `url`

## Knowledge Gaps
- **65 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `AppKit` (+60 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 745 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: write_file` connect `powers tool: read_file` to `nova-tool-catalog.mjs`, `powers tool: search_files`, `package.json`, `AGENTS.md`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _65 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.012422360248447204 - nodes in this community are weakly interconnected._
- **Why does `powers tool: read_file` connect `powers tool: read_file` to `nova-tool-catalog.mjs`, `powers tool: search_files`, `package.json`, `AGENTS.md`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06634615384615385 - nodes in this community are weakly interconnected._
- **Why does `ws` connect `dependencies` to `nova-chat.mjs`, `nova-powers-mcp.mjs`, `package.json`, `nova-supervisor.mjs`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.03819444444444445 - nodes in this community are weakly interconnected._