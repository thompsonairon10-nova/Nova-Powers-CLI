// Powers routing metadata. A listed route is not proof of execution.
const descriptors = [
  ['creative', 'Creative engine', 'generate_image, build_video, generate_document', /\b(design|creative|image|video|document|logo|art)\b/i],
  ['reasoning', 'Reasoning engine', 'agent, diagnose_error, audit_code', null],
  ['planning', 'Planning engine', 'plan, agent', null],
  ['codegen', 'Code generator', 'write_file, edit_file, surgical_edit, compile_all, engine, verify_syntax, audit_code', /\b(code|coding|implement|refactor|repair|fix|edit|file|edit this file|code this|syntax check|surgical edit)\b/i],
  ['tool_factory', 'Tool factory', 'evolve_tool, skill_factory, compose_skill, evolve_skill', /\b(tool|skill|engine|capabilit)\b/i],
  ['debugger', 'Debugger', 'debugger, debug_run, diagnose_error, parse_errors, engine, phone_debug', /\b(debug|crash|error|failure|diagnos|log|test|debug the app|diagnose the phone|crash log|anr)\b/i],
  ['execution', 'Execution engine', 'run_command, process_manager, compile_all, verify', /\b(run|execute|command|build|compile|test|install|start|stop)\b/i],
  ['browser', 'Browser engine', 'browser, search_web, web_fetch', /\b(browser|website|web|url|http|search|page)\b/i],
  ['screen', 'Screen engine', 'computer, read_window, shoulder_watch', /\b(screen|window|desktop|computer|app|click|screenshot)\b/i],
  ['api', 'API engine', 'remote_discover, remote_connect, github, phone_link, droid_phone, search_resources', /\b(api|github|remote|network|connection|link|phone|android|adb|mcp)\b/i],
  ['memory', 'Memory engine', 'memory, project_learn, project_resume, last_run', null],
  ['learning', 'Learning engine', 'auto_learn, learn, search_skills, load_skill, harvest_to_skill', null],
  ['multi_agent', 'Multi-agent engine', 'agent, delegate, delegate_parallel, collective, adversarial_swarm, background_run', /\b(agent|delegate|parallel|swarm|team|background)\b/i],
  ['scheduler', 'Scheduler', 'background_run, background_jobs, process_manager', /\b(schedule|later|background|watch|monitor)\b/i],
  ['deployment', 'Deployment engine', 'app_forge, compile_all, verify, git, github', /\b(build|package|deploy|release|ship|publish|app)\b/i],
  ['recovery', 'Recovery engine', 'self_heal, rerun_last, transaction, runtime_version', /\b(recover|retry|heal|blocked|wall|stuck|failed|failure|reset)\b/i],
  ['router', 'Model router', 'set_model, capabilities, agent', null],
  ['plugin', 'Plugin engine', 'list_skills, skill_registry, interaction, search_resources', /\b(skill|plugin|mcp|marketplace|interaction)\b/i],
  ['building', 'Building', 'engine, app_forge, compile_all, verify', /\b(scaffold|build an app|create an app|full.?stack)\b/i],
  ['cloning', 'Cloning', 'engine, clone, git, phone_debug', /\b(clone this|clone a repo|copy the apk|duplicate the project)\b/i],
  // Desktop-specific named subsystems. These are adapters to the existing
  // implementations, not new workers or duplicate engines.
  ['universal_interaction', 'Universal Interaction Engine', 'interaction, browser, computer, reverse, skill_factory', /\b(interact|automation|harness|website|dom|ui)\b/i],
  ['native_ui_harness', 'Native UI Harness / Mika', 'interaction, computer, phone_link, phone_debug', /\b(native ui|mika|accessibility|tap|click|screen control)\b/i],
  ['reverse_engineering', 'Reverse Engineering Engine', 'reverse, reverse_identify, reverse_inspect, reverse_strings, reverse_decompile, reverse_apk, engine', /\b(binary|apk|firmware|decompil|disassembl|reverse engineer|engine reverse|reverse this|inspect this binary)\b/i],
  ['grandmaster', 'Grandmaster Engine', 'verify_syntax, surgical_edit, diagnose_error, audit_code', /\b(syntax|surgical|grandmaster|audit code)\b/i],
  ['gods_eye', "God's Eye View", 'jarvis, remote_discover, remote_connect, search_web', /\b(god.?s eye|jarvis|intel|weather|news|flight|satellite)\b/i],
  ['omega', 'Omega Consciousness Engine', 'self_heal, background_run, adversarial_swarm, collective, memory', /\b(omega|ambient|consciousness|proactive|self.?evol|shared brain)\b/i],
  ['adaptive_rag', 'Adaptive Intelligence / RAG', 'memory, search_resources, auto_learn', /\b(rag|adaptive|knowledge|context|learn from|research)\b/i],
  ['cli_build', 'Autonomous CLI Build Engine', 'compile_all, app_forge, run_command, verify', /\b(cli build|toolchain|scaffold|artifact|package)\b/i],
  ['autonomous_skill_factory', 'Autonomous Skill Factory', 'skill_factory, skill_registry, compose_skill, evolve_skill, load_skill', /\b(create a skill|new skill|skill factory|skill registry|capability gap)\b/i],
  ['ambient_daemon', 'Proactive Ambient Daemon', 'shoulder_watch, background_jobs, repo_events, process_manager', /\b(ambient|monitor|watch over|daemon|keep watching)\b/i],
  ['recursive_evolution', 'Recursive Self-Evolution', 'self_heal, evolve_tool, evolve_skill, harvest_to_skill', /\b(self.?evol|improve yourself|repair yourself|learn this route)\b/i],
  ['adversarial_swarm', 'Adversarial Swarm', 'adversarial_swarm, delegate_parallel, collective, verify', /\b(adversarial|red.?team|swarm|parallel review|independent review)\b/i],
  ['shared_consciousness', 'Shared Consciousness Bus', 'memory, remote_discover, remote_connect, phone_link, collective', /\b(shared consciousness|shared brain|sync memory|cross.?device memory)\b/i],
  ['chromium', 'Chromium Browser Backend', 'browser', /\bchromium\b/i],
  ['firefox', 'Firefox Browser Backend', 'browser', /\bfirefox\b/i],
  ['webkit', 'WebKit Browser Backend', 'browser', /\bwebkit\b/i],
  ['chrome', 'Chrome Browser Backend', 'browser', /\bchrome\b/i],
  ['edge', 'Edge Browser Backend', 'browser', /\bedge\b/i],
  ['brave', 'Brave Browser Backend', 'browser', /\bbrave\b/i],
  ['system_firefox', 'System Firefox Browser Backend', 'browser', /\bsystem firefox\b/i],
  // Public Argos Atlas map through existing browser/web tools; no duplicate worker.
  ['argos_atlas', 'Argos Atlas Live Intelligence Map', 'browser, search_web, web_fetch, search_resources', /\b(argos atlas|live (?:traffic )?cameras?|flight tracking|ship tracking|geofence|public webcam|war frontlines?|earthquake map|wildfire map|infrastructure map)\b/i],
].map(([id, title, route, trigger]) => Object.freeze({ id, title, route, trigger }));

export const ENGINE_REGISTRY = Object.freeze(descriptors);
export const ENGINE_IDS = Object.freeze(descriptors.map(item => item.id));

export function engineDescriptor(name) {
  const value = String(name || '').trim().toLowerCase().replace(/[- ]/g, '_');
  return ENGINE_REGISTRY.find(item => item.id === value) || null;
}

/**
 * Nova CLI always starts with planning/reasoning/model routing and learning;
 * the rest is selected by the job's words. Memory and recovery are included
 * for every real job because they preserve continuity and safe retry state.
 */
export function selectEnginePlan(objective = '', { mcpAvailable = true } = {}) {
  const text = String(objective || '').trim();
  const selected = new Set(['planning', 'reasoning', 'router', 'learning', 'memory', 'recovery']);
  for (const descriptor of ENGINE_REGISTRY) {
    if (descriptor.trigger?.test(descriptor.id === 'firefox' ? text.replace(/\bsystem firefox\b/gi, '') : text)) selected.add(descriptor.id);
  }
  if (mcpAvailable && /\b(mcp|resource|server|tool)\b/i.test(text)) selected.add('plugin');
  const engines = ENGINE_REGISTRY.filter(item => selected.has(item.id));
  const tools = [...new Set(engines.flatMap(item => item.route.split(', ')))];
  return {
    engines: engines.map(item => item.id),
    tools,
    mcp: mcpAvailable && (selected.has('api') || selected.has('plugin')),
    registrySize: ENGINE_REGISTRY.length,
  };
}

export function engineRegistryPrompt(objective = '') {
  const plan = selectEnginePlan(objective);
  return `ENGINE REGISTRY PLAN: ${plan.engines.join(', ')}. Relevant routes: ${plan.tools.join(', ')}. MCP route ${plan.mcp ? 'available when a relevant server/tool exists' : 'not required'}. Use the existing tools directly or specify routeTool for a named engine, skip unrelated engines, and report only engines that actually ran.`;
}

const backends = new Set(['chromium', 'firefox', 'webkit', 'chrome', 'edge', 'brave', 'system_firefox']);

// Pure normalization. Route through the ordinary tool policy, never call a tool here.
export function resolveEngineAction(act, resolveWorkflow) {
  if (act?.tool !== 'engine' && act?.tool !== 'engines') return { action: act };
  const { name, engine, workflow, routeTool, args = {}, ...base } = act;
  const key = name || engine || workflow || act.task || '';
  const descriptor = engineDescriptor(key);
  const id = descriptor?.id ?? key;
  const fail = (error, choices = []) => ({ error: { ok: false, state: 'BLOCKED', error, choices } });
  if (!descriptor && !resolveWorkflow(key)) return fail('Unknown Powers engine');
  if (!args || typeof args !== 'object' || Array.isArray(args)) return fail('Invalid engine arguments');
  const restricted = /^(?:_|approved|confirm|authorized|autoApprove|permission|approval|executionTarget|target|guestId|tool|routeTool|__proto__|constructor|prototype)/i;
  if (Object.keys(args).some(k => restricted.test(k) && k !== 'target'))
    return fail('Engine arguments cannot change dispatch policy');
  if ('target' in args && 'target' in base && args.target !== base.target)
    return fail('Conflicting targets');
  if (!routeTool && resolveWorkflow(id)) return { action: { ...act, name: id } };
  const choices = descriptor?.route.split(', ').filter(t => t !== 'engine') ?? [];
  const backend = backends.has(id) ? id.replace('_', '-') : '';
  const tool = routeTool || (backend ? 'browser' : '');
  if (!tool || !choices.includes(tool)) return fail('Choose an allowed routeTool for ' + id, choices);
  // A generic engine approval cannot authorize a different tool.
  const action = { ...base, ...args, tool };
  for (const key of ['approved', 'confirm', 'authorized', '_autoApproved']) delete action[key];
  if (tool === 'browser') {
    const target = action.url || action.text;
    if (target && typeof target !== 'string') return fail('Browser input must be text');
    if (!action.action && !target) return fail('Specify a browser action or URL');
  }
  if (backend) {
    if ([action.browser, action.engine].some(v => v && String(v).replace('_', '-') !== backend))
      return fail('Conflicting browser backend');
    if (String(action.action).toLowerCase() === 'engine' &&
        [action.name, action.value].some(v => v && v !== backend))
      return fail('Conflicting browser selection');
    action.browser = backend;
  }
  return { action };
}
