# Graph Report - Nova-Powers-CLI  (2026-12-17)

## Corpus Check
- 121 files · ~1,383,572 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .plist 6, .cmd 3, (none) 1)

## Summary
- 2095 nodes · 4952 edges · 105 communities (79 shown, 26 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `668f8d08`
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
- powers tool: git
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
- Run-LinkWatcher
- nova-hermes.mjs
- nova-engines.mjs
- nova-pc-display.mjs
- nova-tool-catalog.mjs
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
- nova-opencode.mjs
- powers tool: write_file
- Imap-Connect
- nova-supervisor.mjs
- nova-learn-sync.mjs
- nova-powers-mcp.mjs
- nova-antigravity-mcp.mjs
- models-ui.js
- ref_node_fs
- powers_watchdog.py
- graph-documents.py
- nova-search-results.mjs
- nova-omega.mjs
- powers tool: hermes
- CAPABILITIES.md
- nova-router.mjs
- document-code-safety.py
- mac-voice-live.sh
- nova-debugger.mjs
- nova-omni.mjs
- powers tool: run_command
- ADAPTIVE-RUNTIME.md
- nova-job-state.mjs
- scripts
- powers tool: plan
- dependencies
- README.md
- powers tool: computer
- powers tool: doctor
- repository
- powers tool: opencode
- update-code-graph.sh
- ref_node_crypto
- refresh-repository-knowledge.sh
- document-catalog.mjs
- nova-supervisor.mjs
- powers tool: browser
- setup-obsidian-vault.sh
- powers tool: clone
- powers tool: github
- repository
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
- `baoyu-article-illustrator` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/baoyu-article-illustrator.md → nova-tool-catalog.mjs
- `computer-use` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/computer-use.md → nova-tool-catalog.mjs
- `grok` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/grok.md → nova-tool-catalog.mjs

## Import Cycles
- None detected.

## Communities (105 total, 26 thin omitted)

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
Cohesion: 0.03
Nodes (73):
- `runAgentPool()`
- `compressToolHistory()`
- `NOVA_LOGO_ART_LINES`
- `NOVA_LOGO_WIDTH`
- `callEvolvedTool()`
- `approvalHold()`
- `BANNER_FONT`
- `bgJobs (+65 more)`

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
Cohesion: 0.05
Nodes (28):
- `powers tool: grep`
- `powers tool: read_file`
- `powers tool: search_files`
- `agent-merge-conflict-arbiter`
- `antigravity-cli`
- `arxiv`
- `bioinformatics`
- `board-ops (+20 more)`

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

### Community 11 - "powers tool: git"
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

### Community 15 - "nova-antigravity.mjs"
Cohesion: 0.21
Nodes (16):
- `AGY_BIN`
- `authFailed()`
- `CLI_DIR`
- `extractTurnOutput()`
- `HOME`
- `loadAliases()`
- `longestText()`
- `MCP_CONFIG (+8 more)`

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
Cohesion: 0.10
Nodes (29):
- `abortActiveRun()`
- `geminiBridgePids()`
- `geminiEnvKeyPresent()`
- `geminiLiveStatus()`
- `handleAppCommand()`
- `handleBrowserCommand()`
- `handleDebugCommand()`
- `handleDroidCommand() (+21 more)`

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
Cohesion: 0.10
Nodes (26):
- `counts`
- `imp()`
- `results`
- `ROOT`
- `TMP`
- `getWorkshopSigningEnvironment()`
- `KEYSTORE`
- `ROOT (+18 more)`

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

### Community 26 - "Run-LinkWatcher"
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

### Community 30 - "nova-tool-catalog.mjs"
Cohesion: 0.07
Nodes (46):
- `powers tool: adb_action`
- `powers tool: antigravity`
- `powers tool: app_forge`
- `powers tool: audit_code`
- `powers tool: background_jobs`
- `powers tool: background_result`
- `powers tool: build_video`
- `powers tool: compile_all (+38 more)`

### Community 31 - "nova-tools.mjs"
Cohesion: 0.09
Nodes (8):
- `catalog`
- `compiledDocument()`
- `here`
- `index()`
- `readIndexedDocument()`
- `searchDocuments()`
- `ADB_PATH`
- `SisterTools`

### Community 32 - "nova-phone-debug.mjs"
Cohesion: 0.23
Nodes (12):
- `resolveAdb()`
- `adb()`
- `ADB_PATH`
- `adbBinary()`
- `cap()`
- `deviceList()`
- `ensure()`
- `packageVersion() (+4 more)`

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

### Community 45 - "Invoke-FileGate"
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

### Community 48 - "nova-opencode.mjs"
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

### Community 49 - "powers tool: write_file"
Cohesion: 0.07
Nodes (17):
- `powers tool: write_file`
- `architecture-diagram`
- `auteur`
- `baoyu-article-illustrator`
- `baoyu-infographic`
- `cloudflare-temporary-deploy`
- `computer-use`
- `concept-diagrams (+9 more)`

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
Cohesion: 0.16
Nodes (12):
- `chain`
- `forward()`
- `PORT`
- `readToken()`
- `rl`
- `token`
- `TOKEN_FILE`
- `evolveTool() (+4 more)`

### Community 52 - "nova-learn-sync.mjs"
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

### Community 53 - "nova-powers-mcp.mjs"
Cohesion: 0.18
Nodes (16):
- `CONNECTION_FILE`
- `ENABLE_FILE`
- `getReadOnlyToken()`
- `getToken()`
- `isGodMode()`
- `json()`
- `mcpTools()`
- `P() (+8 more)`

### Community 54 - "nova-antigravity-mcp.mjs"
Cohesion: 0.26
Nodes (9):
- `antigravityAction()`
- `callTool()`
- `PORT`
- `redact()`
- `redactDeep()`
- `server`
- `TOKEN`
- `tokenOk() (+1 more)`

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
Cohesion: 0.09
Nodes (17):
- `MEDIA_DIR`
- `SisterForge`
- `SKILLS_DIR`
- `STORE`
- `previewSource()`
- `quote()`
- `NovaUiSessions`
- `readIndex() (+9 more)`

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
Cohesion: 0.07
Nodes (37):
- `adb()`
- `adversarialSwarm()`
- `applyLevel5Armor()`
- `brain`
- `BRAIN_DIR`
- `CRT`
- `evolveTool()`
- `HERE (+29 more)`

### Community 61 - "powers tool: hermes"
Cohesion: 0.14
Nodes (8):
- `powers tool: hermes`
- `excel-author`
- `here-now`
- `hermes-agent`
- `hermes-s6-container-supervision`
- `microsoft-office`
- `pdf`
- `pptx-author`

### Community 62 - "CAPABILITIES.md"
Cohesion: 0.18
Nodes (10):
- `powers tool: absorb_skill`
- `powers tool: adversarial_swarm`
- `powers tool: background_run`
- `powers tool: debug_note`
- `powers tool: debug_run`
- `powers tool: deep_audit`
- `powers tool: delegate`
- `powers tool: delegate_parallel (+2 more)`

### Community 63 - "nova-router.mjs"
Cohesion: 0.38
Nodes (5):
- `classifyRoute()`
- `routeTask()`
- `RULES`
- `q`
- `hybridText()`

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

### Community 72 - "powers tool: run_command"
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

### Community 75 - "scripts"
Cohesion: 0.29
Nodes (7):
- `scripts`
- `check`
- `start`
- `start:mcp`
- `start:stream`
- `start:ui`
- `test`

### Community 76 - "powers tool: plan"
Cohesion: 0.29
Nodes (4):
- `powers tool: plan`
- `claude-code`
- `spike`
- `subagent-driven-development`

### Community 77 - "dependencies"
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

### Community 78 - "README.md"
Cohesion: 0.40
Nodes (4):
- `Mobile ADB recovery`
- `Reconnect and check`
- `Recovery boundaries`
- `Verified on December 15`
- `2026`

### Community 79 - "powers tool: computer"
Cohesion: 0.47
Nodes (5):
- `powers tool: computer`
- `powers tool: launch_terminal_app`
- `powers tool: shoulder_watch`
- `ascii-art`
- `shoulder-watch`

### Community 80 - "powers tool: doctor"
Cohesion: 0.40
Nodes (3):
- `powers tool: doctor`
- `ast-grep`
- `reddit-reading`

### Community 81 - "repository"
Cohesion: 0.50
Nodes (3):
- `Bypass on Harlem Approval — Standing Route (owner 2026-12-16)`
- `Bypass route`
- `in order`
- `The system (Powerful 10 applied)`

### Community 82 - "powers tool: opencode"
Cohesion: 0.40
Nodes (3):
- `powers tool: opencode`
- `opencode`
- `openhands`

### Community 84 - "ref_node_crypto"
Cohesion: 0.22
Nodes (5):
- `active`
- `logLine()`
- `LOGS`
- `safeText()`
- `file`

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

### Community 88 - "powers tool: browser"
Cohesion: 0.33
Nodes (4):
- `powers tool: browser`
- `powers tool: remote`
- `dogfood`
- `modal`

### Community 92 - "repository"
Cohesion: 0.67
Nodes (3):
- `repository`
- `type`
- `url`

## Knowledge Gaps
- **65 isolated node(s):** `AVFoundation`, `Speech`, `RFC-1918`, `RFC-6455`, `AppKit` (+60 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 682 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: write_file` connect `powers tool: write_file` to `powers tool: run_command`, `powers tool: read_file`, `powers tool: git`, `powers tool: plan`, `package.json`, `powers tool: hermes`, `nova-tool-catalog.mjs`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `RFC-1918` to the rest of the system?**
  _65 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skills/INDEX.md` be split into smaller, more focused modules?**
  _Cohesion score 0.012048192771084338 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06634615384615385 - nodes in this community are weakly interconnected._
- **Why does `powers tool: read_file` connect `powers tool: read_file` to `powers tool: run_command`, `powers tool: git`, `powers tool: plan`, `powers tool: write_file`, `package.json`, `powers tool: hermes`, `nova-tool-catalog.mjs`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.034079844206426485 - nodes in this community are weakly interconnected._