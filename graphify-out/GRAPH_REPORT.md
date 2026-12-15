# Graph Report - Nova-Powers-CLI  (2026-12-15)

## Corpus Check
- 98 files · ~1,025,292 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .plist 6, .cmd 2, (none) 1)

## Summary
- 1659 nodes · 4043 edges · 88 communities (72 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8c30a74f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Run-LinkWatcher
- nova-stream-server.mjs
- nova-powers.mjs
- nova-rag.mjs
- Nova.ps1
- nova-mind.mjs
- mac-voice-gemini-live.py
- Limit-Text
- nova-omega.mjs
- Say-Warn
- Invoke-NovaCommandRow
- ref_node_os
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
- nova-tools.mjs
- executeActionInner
- nova-hermes.mjs
- ref_node_child_process
- nova-powers-mcp.mjs
- Invoke-FileGate
- powers tool: git
- nova-browser.mjs
- TapHandler
- Send-ChatTurn
- nova-chat.mjs
- dependencies
- Invoke-GogConnectFlow
- nova-self-heal.mjs
- nova-codex.mjs
- acceptance-test.mjs
- steps
- nova-droid-mcp.mjs
- ref_node_fs
- Invoke-CallCommand
- nova-opencode.mjs
- nova-transaction.mjs
- compressToolHistory
- nova-phone-debug.mjs
- powers tool: read_file
- live-voice-ui.js
- nova-supervisor.mjs
- nova-search-results.mjs
- nova-computer.mjs
- nova-omni.mjs
- models-ui.js
- ref_node_path
- scripts
- nova-learn-sync.mjs
- nova-mcp-stdio-bridge.mjs
- start-nova-elevated.ps1
- start-nova-powers.ps1
- setup-obsidian-vault.sh
- nova-local-runtime-keepalive.ps1
- repository
- mac-voice-live.sh
- powers tool: write_file
- nova-debugger.mjs
- powers tool: search_files
- powers tool: hermes
- gemini-live-bridge
- nova-router.mjs
- powers tool: computer
- powers tool: grep
- persistJob
- powers tool: opencode
- powers tool: browser
- powers tool: clone
- update-code-graph.sh
- powers tool: github
- powers tool: glob
- powers tool: remote
- powers tool: verify

## God Nodes (most connected - your core abstractions)
1. `Write-WorkshopJournal()` - 61 edges
2. `Limit-Text()` - 60 edges
3. `Invoke-NovaCommandRow()` - 55 edges
4. `Say-Step()` - 54 edges
5. `Invoke-NovaTool()` - 49 edges
6. `Say-Warn()` - 46 edges
7. `handleInput()` - 46 edges
8. `powers tool: read_file` - 34 edges
9. `executeActionInner()` - 30 edges
10. `powers tool: write_file` - 30 edges

## Surprising Connections (you probably didn't know these)
- `auteur` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/auteur.md → nova-powers.mjs
- `baoyu-article-illustrator` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/baoyu-article-illustrator.md → nova-powers.mjs
- `grill-me` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/grill-me.md → nova-powers.mjs
- `humanizer` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/humanizer.md → nova-powers.mjs
- `llm-wiki` --mentions_tool--> `powers tool: read_file`  [EXTRACTED]
  skills/llm-wiki.md → nova-powers.mjs

## Import Cycles
- None detected.

## Communities (88 total, 16 thin omitted)

### Community 0 - "Run-LinkWatcher"
Cohesion: 0.06
Nodes (75): Add-StreamStepFile(), Close-InterruptedJobs(), ConvertFrom-PointB64(), ConvertTo-Base64Url(), ConvertTo-PointB64(), Drain-PCOutbox(), Ensure-LinkSecret(), Ensure-SharedLinkDirs() (+67 more)

### Community 1 - "nova-stream-server.mjs"
Cohesion: 0.07
Nodes (61): acquireLedgerLock(), atomicWriteAllRoots(), atomicWriteSync(), attachClient(), broadcast(), checkWhoisIdentity(), claimEnvelope(), clients (+53 more)

### Community 2 - "nova-powers.mjs"
Cohesion: 0.02
Nodes (107): NOVA_LOGO_ART_LINES, NOVA_LOGO_WIDTH, BANNER_FONT, bgJobs, cfg, CONTEXT_TOKEN_BUDGET, contextSummaries, CY (+99 more)

### Community 3 - "nova-rag.mjs"
Cohesion: 0.15
Nodes (22): bm25Rank(), buildCorpus(), chunkMarkdown(), CLI_DIR, corpusSig(), ensureCorpus(), EXCLUDE_DIRS, EXCLUDE_NAMES (+14 more)

### Community 4 - "Nova.ps1"
Cohesion: 0.07
Nodes (59): Collect-Uia(), Convert-HtmlToText(), Copy-StartMenuShortcutToDesktop(), Decode-BodyText(), Decode-MimeWord(), Ensure-Win(), Format-MailItems(), Get-DocSlugs() (+51 more)

### Community 5 - "nova-mind.mjs"
Cohesion: 0.06
Nodes (69): adb(), adbBinary(), archiveCurrent(), beginSession(), BRAIN, clean(), CURRENT, digest() (+61 more)

### Community 6 - "mac-voice-gemini-live.py"
Cohesion: 0.07
Nodes (22): _evt(), load_key(), main(), mic_cb(), recv_loop(), send_loop(), signed_url(), spk_cb() (+14 more)

### Community 7 - "Limit-Text"
Cohesion: 0.12
Nodes (37): Get-BrowserDestination(), Get-BrowserToken(), Get-GogClientDownload(), Get-StoredCredential(), Get-TokenHash(), Invoke-AgentsCommand(), Invoke-CredentialDriveStep(), Invoke-DriveStep() (+29 more)

### Community 8 - "nova-omega.mjs"
Cohesion: 0.16
Nodes (22): adb(), adversarialSwarm(), applyLevel5Armor(), brain, BRAIN_DIR, callEvolvedTool(), CRT, evolveTool() (+14 more)

### Community 9 - "Say-Warn"
Cohesion: 0.12
Nodes (34): Add-WorkaroundDuty(), Adopt-BrainCard(), Ask-ForKey(), Ask-ForModel(), Ask-ForProvider(), Do-Turn(), Ensure-GmailSetup(), Ensure-GoogleCredential() (+26 more)

### Community 10 - "Invoke-NovaCommandRow"
Cohesion: 0.08
Nodes (61): C-Seq(), Complete-LiveStep(), Convert-VttToText(), Ensure-Adb(), Find-HelperAdb(), Format-StepLine(), Get-AdbPath(), Get-GateHash() (+53 more)

### Community 11 - "ref_node_os"
Cohesion: 0.14
Nodes (9): active, logLine(), LOGS, NovaProcesses, safeText(), NovaUiSessions, readIndex(), safeId() (+1 more)

### Community 12 - "nova-shoulder.mjs"
Cohesion: 0.13
Nodes (32): appendEvent(), BLOCKED_KILL, buildSnapshot(), clip(), collectNewEvents(), dbQuery(), dirNames(), doKill() (+24 more)

### Community 13 - "isThemeFancy"
Cohesion: 0.10
Nodes (31): bootInfoEntries(), colorizeInfoLine(), ctxEstimateTokens(), drainQueue(), fmtClockTime(), fmtSecs(), fmtTokCount(), gitShortHash() (+23 more)

### Community 14 - "Write-WorkshopJournal"
Cohesion: 0.18
Nodes (29): Add-FeedLine(), Add-MakerNote(), Copy-SeedIfAbsent(), Enter-StoreLock(), Exit-StoreLock(), Get-GoalWorkspaceSlug(), Get-ProactiveState(), Get-RoutinesStore() (+21 more)

### Community 15 - "nova-antigravity.mjs"
Cohesion: 0.13
Nodes (25): AGY_BIN, antigravityAction(), authFailed(), CLI_DIR, extractTurnOutput(), HOME, loadAliases(), longestText() (+17 more)

### Community 16 - "nova-recovery.mjs"
Cohesion: 0.13
Nodes (20): approvalCard(), consumeApproval(), hmac(), mintApproval(), store, verifyApproval(), buildAutoLearnCall(), shouldAutoLearn() (+12 more)

### Community 17 - "handleInput"
Cohesion: 0.13
Nodes (24): abortActiveRun(), geminiBridgePids(), geminiEnvKeyPresent(), geminiLiveStatus(), handleAppCommand(), handleBrowserCommand(), handleDebugCommand(), handleEngineCommand() (+16 more)

### Community 18 - "runSisterRequestInner"
Cohesion: 0.13
Nodes (23): callLLM(), completionState(), executeAction(), fitContext(), isCompletionClaim(), isHardRefusal(), isRefusalReply(), professionalBlocker() (+15 more)

### Community 19 - "fancy-server.mjs"
Cohesion: 0.14
Nodes (24): bodyOf(), cliStoreFile(), GEMINI_BRIDGE, GEMINI_VENV_PY, geminiKeyPresent(), geminiPids(), geminiStatus(), phoneSteps (+16 more)

### Community 20 - "Invoke-FallbackTurn"
Cohesion: 0.14
Nodes (33): Add-FallbackQueueJob(), Ask-ForLocalModel(), Confirm-BrowserUpload(), Ensure-LocalManualServer(), Get-BestLocalModel(), Get-FallbackQueue(), Get-LocalLabelText(), Get-LocalManualLabelText() (+25 more)

### Community 21 - "nova-sister-worker.mjs"
Cohesion: 0.09
Nodes (36): activeJobs, appendStep(), archiveMove(), CLI_ROOT, delay(), doneJobs, ensureLocalModel(), HOME_CLI (+28 more)

### Community 22 - "package.json"
Cohesion: 0.13
Nodes (14): author, bugs, url, description, devDependencies, engines, node, homepage (+6 more)

### Community 23 - "nova-capabilities.mjs"
Cohesion: 0.16
Nodes (18): ASSISTANT_DEFS, buildAssistantArgs(), buildCapabilityRegistry(), candidatePaths(), discoverAssistants(), findExecutable(), listSkillNames(), NovaCapabilities (+10 more)

### Community 24 - "nova-phone-workshop.mjs"
Cohesion: 0.17
Nodes (21): getWorkshopSigningEnvironment(), KEYSTORE, ROOT, workshopPassword(), ADB, APK, BASH_CANDIDATES, bashPath() (+13 more)

### Community 25 - "nova-tools.mjs"
Cohesion: 0.10
Nodes (4): here, index(), readIndexedDocument(), searchDocuments()

### Community 26 - "executeActionInner"
Cohesion: 0.12
Nodes (21): runAgentPool(), approvalHold(), destructiveCommandText(), executeActionInner(), fetchOpenRouterModels(), handleProviderCommand(), interactiveModelPick(), listBackgroundJobs() (+13 more)

### Community 27 - "nova-hermes.mjs"
Cohesion: 0.21
Nodes (18): BIN_CANDIDATE, CLI_DIR, hermesAction(), HOME, INSTALLER_BIN, loadAliases(), mcpSdkInstalled(), metadataAction() (+10 more)

### Community 28 - "ref_node_child_process"
Cohesion: 0.13
Nodes (16): servers, SisterAppForge, TEMPLATES, adb(), adbBinary(), asList(), building(), CLONES (+8 more)

### Community 29 - "nova-powers-mcp.mjs"
Cohesion: 0.09
Nodes (32): clean(), execFile, ghRepo(), githubApi(), githubToken(), repoRoot(), requireClean(), run() (+24 more)

### Community 30 - "Invoke-FileGate"
Cohesion: 0.21
Nodes (17): Copy-GateTree(), Get-GateBaseline(), Get-GateConfig(), Get-GateFailingTests(), Get-GateImports(), Get-GatePython(), Get-GateQuoted(), Get-GateRoot() (+9 more)

### Community 31 - "powers tool: git"
Cohesion: 0.13
Nodes (19): powers tool: capabilities, powers tool: git, powers tool: list_tools, powers tool: memory, apple-notes, code-wiki, darwinian-evolver, dynamic-workflow (+11 more)

### Community 32 - "nova-browser.mjs"
Cohesion: 0.15
Nodes (13): bundledInstalled(), bundledRoot(), cap(), DEFAULT_TIMEOUT, ENGINES, ensure(), HEADLESS, loadPlaywright() (+5 more)

### Community 33 - "TapHandler"
Cohesion: 0.15
Nodes (5): AVFoundation, doRecord(), TapHandler, Foundation, Speech

### Community 34 - "Send-ChatTurn"
Cohesion: 0.18
Nodes (16): Ensure-Language(), Ensure-Tool(), Find-LanguageRow(), Find-ToolRow(), Get-BrainStatePlainWord(), Get-BrainStateSummary(), Get-ScoopExePath(), Get-WingetExePath() (+8 more)

### Community 35 - "nova-chat.mjs"
Cohesion: 0.16
Nodes (12): args, cfg, CFG_FILE, connect(), nova(), pinnedAgent(), rl, save() (+4 more)

### Community 36 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, @elevenlabs/client@^1.42.0, playwright@^1.65.2, playwright-core@^1.65.2, ws@^8.23.1, @elevenlabs/client, playwright, playwright-core (+1 more)

### Community 37 - "Invoke-GogConnectFlow"
Cohesion: 0.24
Nodes (18): Fail-GogConnect(), Get-GcloudAccount(), Get-GcloudPath(), Get-GogAccount(), Get-GogConnectState(), Get-GogConnectStatusText(), Get-GogExePath(), Install-Gcloud() (+10 more)

### Community 38 - "nova-self-heal.mjs"
Cohesion: 0.15
Nodes (10): startNovaPowersUi(), DEFAULT_SOURCES, latestSnapshotHash(), listSourceFiles(), NovaSelfHeal, pruneSnapshots(), ROOT, safeFile() (+2 more)

### Community 39 - "nova-codex.mjs"
Cohesion: 0.24
Nodes (14): authFailed(), CLI_DIR, CODEX_BIN, codexAction(), HOME, loadAliases(), metadataAction(), pickSessionId() (+6 more)

### Community 40 - "acceptance-test.mjs"
Cohesion: 0.22
Nodes (5): counts, imp(), results, ROOT, TMP

### Community 41 - "steps"
Cohesion: 0.14
Nodes (13): jobs, smoke, name, on, pull_request, push, runs-on, steps (+5 more)

### Community 42 - "nova-droid-mcp.mjs"
Cohesion: 0.24
Nodes (12): callRpc(), CONFIG_FILE, configureDroidFromPrompt(), droidPhone(), post(), readConnection(), redact(), rpcMessage() (+4 more)

### Community 43 - "ref_node_fs"
Cohesion: 0.53
Nodes (8): fileFor(), fingerprint(), readJobRecord(), reconcileJob(), requestJobId(), reserveJobRecord(), writeJobRecord(), runAsJob()

### Community 44 - "Invoke-CallCommand"
Cohesion: 0.33
Nodes (13): Ensure-CallerApiKey(), Ensure-CallerBuilt(), Get-CallerDir(), Get-CallerEnv(), Get-CallerEnvFile(), Get-CallerHealth(), Get-CallerMissing(), Get-CallerNode() (+5 more)

### Community 45 - "nova-opencode.mjs"
Cohesion: 0.23
Nodes (15): BIN_CANDIDATE, CLI_DIR, extractRunOutput(), HOME, loadAliases(), metadataAction(), OC_CONFIG, opencodeAction() (+7 more)

### Community 46 - "nova-transaction.mjs"
Cohesion: 0.27
Nodes (11): auditChangeSet(), collectFiles(), listTransactions(), NovaTransaction, readManifest(), restoreTransaction(), safeTxId(), sha256() (+3 more)

### Community 48 - "nova-phone-debug.mjs"
Cohesion: 0.31
Nodes (9): adb(), adbBinary(), cap(), deviceArgs(), deviceList(), ensure(), packageVersion(), pidOf() (+1 more)

### Community 49 - "powers tool: read_file"
Cohesion: 0.12
Nodes (17): powers tool: plan, powers tool: read_file, antigravity-cli, bioinformatics, claude-code, computer-use, document-to-action-items, grok (+9 more)

### Community 50 - "live-voice-ui.js"
Cohesion: 0.18
Nodes (8): btn, geminiBtn, ocGemini, ocLive, ocNew, ocSpeak, speakBtn, statusEl

### Community 51 - "nova-supervisor.mjs"
Cohesion: 0.27
Nodes (7): cfg, CFG_FILE, connectToRuntime(), logState(), rl, runBackgroundBuildCycle(), STORE

### Community 52 - "nova-search-results.mjs"
Cohesion: 0.26
Nodes (11): badgeFor(), decodePng(), fetchIcon(), htmlText(), ICON_CACHE, iconRows(), paeth(), parseDuckDuckGoResults() (+3 more)

### Community 53 - "nova-computer.mjs"
Cohesion: 0.31
Nodes (6): adb(), adbBinary(), BROWSER_EXES, cap(), ps(), SisterComputer

### Community 54 - "nova-omni.mjs"
Cohesion: 0.25
Nodes (6): callLLM(), cfg, history, OmniTools, processOmniInput(), STORE

### Community 55 - "models-ui.js"
Cohesion: 0.50
Nodes (7): mkBtn(), paintBtn(), renderAll(), renderList(), renderPicks(), renderUsing(), rowBtn()

### Community 56 - "ref_node_path"
Cohesion: 0.10
Nodes (16): MEDIA_DIR, SisterForge, SKILLS_DIR, STORE, planStepText(), readTerminalModelSelection(), validateTerminalModel(), writeTerminalModelSelection() (+8 more)

### Community 57 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, check, start, start:mcp, start:stream, start:ui, test

### Community 58 - "nova-learn-sync.mjs"
Cohesion: 0.21
Nodes (16): collectAntigravity(), collectHermes(), collectOpenCode(), collectPowers(), hermesBin(), HOME, isoFromMs(), learnSync() (+8 more)

### Community 59 - "nova-mcp-stdio-bridge.mjs"
Cohesion: 0.17
Nodes (12): chain, forward(), PORT, readToken(), rl, token, TOKEN_FILE, evolveTool() (+4 more)

### Community 60 - "start-nova-elevated.ps1"
Cohesion: 0.83
Nodes (3): Get-Elevated(), Test-PortFree(), Write-Status()

### Community 61 - "start-nova-powers.ps1"
Cohesion: 0.83
Nodes (3): Repair-BrokenSources(), Start-ServersOnce(), Test-PortFree()

### Community 66 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 71 - "powers tool: write_file"
Cohesion: 0.12
Nodes (16): powers tool: write_file, architecture-diagram, auteur, baoyu-article-illustrator, baoyu-infographic, cloudflare-temporary-deploy, concept-diagrams, design-md (+8 more)

### Community 72 - "nova-debugger.mjs"
Cohesion: 0.25
Nodes (8): delay(), makeDapClient(), makeNodeClient(), NovaDebugger, safe(), sessions, simpleValue(), waitFor()

### Community 73 - "powers tool: search_files"
Cohesion: 0.15
Nodes (13): powers tool: doctor, powers tool: search_files, agent-merge-conflict-arbiter, ast-grep, grill-me, llm-wiki, osint-investigation, pinggy-tunnel (+5 more)

### Community 74 - "powers tool: hermes"
Cohesion: 0.25
Nodes (8): powers tool: hermes, excel-author, here-now, hermes-agent, hermes-s6-container-supervision, microsoft-office, pdf, pptx-author

### Community 75 - "gemini-live-bridge"
Cohesion: 0.29
Nodes (7): powers tool: list_skills, powers tool: load_skill, powers tool: phone_debug, powers tool: run_command, powers tool: search_web, gemini-live-bridge, source-graph-documents

### Community 76 - "nova-router.mjs"
Cohesion: 0.31
Nodes (7): classifyRoute(), routeTask(), RULES, handleMemoryCommand(), q, hybridText(), searchHybrid()

### Community 77 - "powers tool: computer"
Cohesion: 0.40
Nodes (5): powers tool: computer, powers tool: launch_terminal_app, powers tool: shoulder_watch, ascii-art, shoulder-watch

### Community 78 - "powers tool: grep"
Cohesion: 0.40
Nodes (5): powers tool: grep, arxiv, board-ops, hermes-agent-skill-authoring, obsidian

### Community 79 - "persistJob"
Cohesion: 0.50
Nodes (4): jobRecord(), jobsDir(), persistJob(), resumeInterruptedJobs()

### Community 80 - "powers tool: opencode"
Cohesion: 0.67
Nodes (3): powers tool: opencode, opencode, openhands

## Knowledge Gaps
- **108 isolated node(s):** `AVFoundation`, `Speech`, `./nova-terminal/nova-pc-display.mjs`, `RFC-1918`, `RFC-6455` (+103 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 475 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `powers tool: read_file` connect `powers tool: read_file` to `nova-powers.mjs`, `powers tool: write_file`, `powers tool: search_files`, `powers tool: hermes`, `gemini-live-bridge`, `powers tool: grep`, `powers tool: git`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **What connects `AVFoundation`, `Speech`, `./nova-terminal/nova-pc-display.mjs` to the rest of the system?**
  _108 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Run-LinkWatcher` be split into smaller, more focused modules?**
  _Cohesion score 0.06486486486486487 - nodes in this community are weakly interconnected._
- **Why does `ws` connect `dependencies` to `nova-debugger.mjs`, `nova-supervisor.mjs`, `nova-chat.mjs`, `package.json`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `nova-stream-server.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06634615384615385 - nodes in this community are weakly interconnected._
- **Why does `powers tool: write_file` connect `powers tool: write_file` to `nova-powers.mjs`, `powers tool: search_files`, `powers tool: hermes`, `gemini-live-bridge`, `powers tool: grep`, `powers tool: read_file`, `powers tool: git`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `nova-powers.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.019683069224353627 - nodes in this community are weakly interconnected._