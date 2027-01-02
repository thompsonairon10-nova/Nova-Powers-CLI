// Universal Agent Helper profiles for Nova-Powers.
//
// A helper is a specialized execution PROFILE behind Nova, not a new engine,
// worker, or memory store. Profiles map user intent onto the canonical
// 41-engine registry and compile concrete action plans that must be executed
// through resolveEngineAction + executeAction in nova-powers.mjs. Approval
// holds, protected paths, redaction, journaling, and recovery remain owned by
// the canonical dispatcher — helpers never bypass them.

import { ENGINE_IDS, engineDescriptor, selectEnginePlan, resolveEngineAction } from './nova-engine-registry.mjs';

const word = (...terms) => new RegExp(`\\b(?:${terms.join('|')})\\b`, 'i');
const scan = (text, signals = []) => signals.reduce((n, re) => n + (re.test(text) ? 1 : 0), 0);

const PROFILES = [
  {
    id: 'conversation', title: 'Conversation', category: 'everyday', tier: 'agent', priority: 1,
    description: 'Greetings, everyday questions and natural conversation without unnecessary tool execution.',
    intent: word('hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'thanks', 'thank you', 'how are you', "what's up", 'what can you do', 'who are you', 'bye', 'goodbye'),
    signals: [word('hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'), word('thanks', 'thank you'), word('how are you', "what's up", 'how do you feel'), word('what can you do', 'who are you', 'introduce yourself'), word('bye', 'goodbye', 'see you')],
    engines: ['reasoning', 'router', 'memory'],
    routes: [],
    resource: null,
    fastPath: true,
  },
  {
    id: 'research', title: 'Research', category: 'everyday', tier: 'agent', priority: 5,
    description: 'Web research, documentation, GitHub and information retrieval.',
    intent: word('research', 'look up', 'lookup', 'find docs', 'documentation', 'github', 'search the web', 'web search', 'read this url', 'fetch this page', 'investigate', 'sources?'),
    signals: [word('research', 'look up', 'lookup', 'investigate'), word('docs', 'documentation', 'readme', 'spec', 'api reference'), word('github', 'repo', 'repository'), word('search', 'find', 'fetch', 'url', 'website', 'web')],
    engines: ['learning', 'browser', 'api', 'adaptive_rag', 'argos_atlas'],
    routes: ['search_web', 'web_fetch', 'search_resources', 'github', 'browser'],
    resource: 'browser:research',
  },
  {
    id: 'planning', title: 'Planning', category: 'everyday', tier: 'agent', priority: 6,
    description: 'Task decomposition, dependencies and acceptance criteria.',
    intent: word('plan', 'break down', 'breakdown', 'decompose', 'roadmap', 'dependencies', 'acceptance criteria', 'steps to', 'sequence'),
    signals: [word('plan', 'roadmap', 'breakdown', 'break down', 'decompose'), word('dependencies', 'depends on', 'prerequisites', 'order', 'sequence'), word('acceptance', 'criteria', 'milestones', 'steps')],
    engines: ['planning', 'reasoning', 'scheduler', 'multi_agent'],
    routes: ['plan', 'agent'],
    resource: 'plan',
  },
  {
    id: 'memory', title: 'Memory', category: 'everyday', tier: 'agent', priority: 4,
    description: 'Automatic context retrieval, Graphify, previous solutions and project recall.',
    intent: word('remember', 'recall', 'previous', 'earlier', 'last time', 'what did we', 'context', 'graphify', 'knowledge index', 'project recall', 'history'),
    signals: [word('remember', 'recall', 'remind me'), word('previous', 'earlier', 'last time', 'before'), word('what did we', 'history', 'context', 'summary'), word('graphify', 'knowledge', 'learned solution', 'project recall')],
    engines: ['memory', 'learning', 'adaptive_rag', 'shared_consciousness'],
    routes: ['memory', 'project_resume', 'search_skills'],
    resource: 'memory:read',
  },
  {
    id: 'task_management', title: 'Task management', category: 'everyday', tier: 'agent', priority: 6,
    description: 'Scheduling, progress tracking, checkpoints and resuming unfinished work.',
    intent: word('schedule', 'background', 'progress', 'checkpoint', 'resume', 'unfinished', 'task status', 'to-do', 'todo', 'queue'),
    signals: [word('schedule', 'background', 'later', 'queue'), word('checkpoint', 'snapshot', 'save state'), word('resume', 'unfinished', 'continue where'), word('progress', 'status', 'to-do', 'todo', 'tasks')],
    engines: ['scheduler', 'multi_agent', 'recovery', 'router'],
    routes: ['background_run', 'background_jobs', 'project_checkpoint', 'project_resume', 'plan'],
    resource: 'task:state',
  },
  {
    id: 'coding', title: 'Coding', category: 'specialized', tier: 'core', priority: 9,
    description: 'Write, edit, audit and syntax-check real source code.',
    intent: word('code', 'coding', 'implement', 'refactor', 'edit file', 'edit this file', 'write file', 'function', 'syntax', 'audit code', 'compile', 'fix bug', 'fix this'),
    signals: [word('code', 'coding', 'implement', 'function', 'module', 'script'), word('refactor', 'edit', 'write', 'change', 'modify'), word('syntax', 'audit', 'lint', 'compile'), word('file', 'path', 'source')],
    engines: ['codegen', 'grandmaster', 'reasoning', 'execution'],
    routes: ['write_file', 'edit_file', 'surgical_edit', 'verify_syntax', 'audit_code'],
    resource: 'filesystem:write',
  },
  {
    id: 'debugging', title: 'Debugging', category: 'specialized', tier: 'core', priority: 10,
    description: 'Diagnose crashes, errors, logs and failing tests from evidence.',
    intent: word('debug', 'error', 'crash', 'stack trace', 'exception', 'failure', 'failing test', 'diagnose', 'anr', 'logcat'),
    signals: [word('debug', 'diagnose', 'repro', 'reproduce'), word('error', 'exception', 'crash', 'stack trace', 'anr'), word('failing', 'failure', 'broken'), word('log', 'logcat', 'trace')],
    engines: ['debugger', 'grandmaster', 'recovery', 'execution'],
    routes: ['debug_run', 'diagnose_error', 'parse_errors', 'verify'],
    resource: 'debug:run',
  },
  {
    id: 'building_deployment', title: 'Building and deployment', category: 'specialized', tier: 'core', priority: 8,
    description: 'Build, package, release and deploy artifacts.',
    intent: word('build', 'deploy', 'package', 'release', 'ship', 'publish', 'apk', 'scaffold', 'install repo'),
    signals: [word('build', 'compile', 'package', 'scaffold'), word('deploy', 'release', 'ship', 'publish'), word('apk', 'artifact', 'installer'), word('install', 'toolchain')],
    engines: ['deployment', 'building', 'cli_build', 'execution'],
    routes: ['compile_all', 'app_forge', 'verify', 'git'],
    resource: 'filesystem:write',
  },
  {
    id: 'computer_interaction', title: 'Computer interaction', category: 'specialized', tier: 'agent', priority: 7,
    description: 'Desktop control: windows, mouse, keyboard and applications.',
    intent: word('desktop', 'window', 'click', 'keyboard', 'type into', 'open app', 'computer', 'mouse', 'screen control'),
    signals: [word('desktop', 'computer', 'window', 'app'), word('click', 'mouse', 'drag', 'keyboard', 'type into'), word('control', 'interact', 'tap')],
    engines: ['screen', 'native_ui_harness', 'universal_interaction'],
    routes: ['computer', 'read_window', 'shoulder_watch', 'interaction'],
    resource: 'desktop',
  },
  {
    id: 'browser_interaction', title: 'Browser interaction', category: 'specialized', tier: 'agent', priority: 8,
    description: 'Drive a named browser backend or navigate web pages.',
    intent: word('browser', 'open website', 'webpage', 'navigate', 'playwright', 'chromium', 'firefox', 'webkit', 'chrome', 'edge', 'brave', 'system firefox'),
    signals: [word('browser', 'playwright', 'navigate', 'webpage'), word('chromium', 'firefox', 'webkit', 'chrome', 'edge', 'brave'), word('open', 'visit', 'click', 'page')],
    engines: ['browser', 'universal_interaction', 'chromium', 'firefox', 'webkit', 'chrome', 'edge', 'brave', 'system_firefox'],
    routes: ['browser', 'web_fetch', 'search_web'],
    resource: 'browser:session',
  },
  {
    id: 'terminal_execution', title: 'Terminal execution', category: 'specialized', tier: 'agent', priority: 7,
    description: 'Run shell commands and scripts in the terminal.',
    intent: word('run command', 'run this command', 'shell', 'terminal', 'execute', 'npm ', 'node ', 'git status', 'script'),
    signals: [word('run', 'execute', 'shell', 'terminal', 'command'), word('npm', 'node', 'python', 'git', 'bash', 'make', 'script')],
    engines: ['execution', 'cli_build', 'scheduler'],
    routes: ['run_command', 'process_manager', 'verify'],
    resource: 'terminal',
  },
  {
    id: 'vision_screen', title: 'Vision and screen understanding', category: 'specialized', tier: 'agent', priority: 7,
    description: 'Read screenshots, windows and on-screen content.',
    intent: word('screenshot', 'see screen', 'look at the screen', 'read window', 'what is on screen', 'ocr', 'describe this image', 'vision'),
    signals: [word('screenshot', 'screen', 'look at', 'see what'), word('read window', 'ocr', 'describe', 'vision', 'image')],
    engines: ['screen', 'native_ui_harness', 'universal_interaction'],
    routes: ['computer', 'read_window'],
    resource: 'desktop',
  },
  {
    id: 'creative_generation', title: 'Creative generation', category: 'specialized', tier: 'agent', priority: 8,
    description: 'Generate images, video and documents.',
    intent: word('generate', 'create', 'draw', 'logo', 'art', 'video', 'design', 'image', 'picture', 'document', 'creative'),
    signals: [word('generate', 'create', 'draw', 'design', 'make'), word('image', 'picture', 'logo', 'art'), word('video', 'document', 'creative')],
    engines: ['creative', 'learning'],
    routes: ['generate_image', 'build_video', 'generate_document'],
    resource: 'media:generation',
  },
  {
    id: 'independent_verification', title: 'Independent verification', category: 'specialized', tier: 'core', priority: 11,
    description: 'Independently check execution results, artifacts and acceptance criteria.',
    intent: word('independently verify', 'verify result', 'verify the', 'double-check', 'double check', 'confirm it works', 'audit result', 'check the build', 'review the changes', 'red team'),
    signals: [word('verify', 'confirm', 'double-check', 'double check', 'validate'), word('independent', 'audit', 'review', 'red team', 'evidence')],
    engines: ['recovery', 'execution', 'grandmaster', 'adversarial_swarm'],
    routes: ['verify', 'verify_syntax', 'audit_code', 'adversarial_swarm'],
    resource: 'verification',
  },
  {
    id: 'recovery_self_repair', title: 'Recovery and self-repair', category: 'specialized', tier: 'core', priority: 12,
    description: 'Use recovery controller, self_heal, debug_run, checkpoints and rollback.',
    intent: word('recover', 'retry', 'self-heal', 'self heal', 'repair', 'rollback', 'stuck', 'blocked', 'restore checkpoint', 'alternative method'),
    signals: [word('recover', 'retry', 'repair', 'self-heal', 'heal'), word('rollback', 'restore', 'checkpoint'), word('stuck', 'blocked', 'failed', 'alternative')],
    engines: ['recovery', 'recursive_evolution', 'debugger', 'omega'],
    routes: ['self_heal', 'debug_run', 'transaction', 'rerun_last'],
    resource: 'recovery',
  },
].map(p => Object.freeze({
  ...p,
  intent: Object.freeze(p.intent),
  signals: Object.freeze(p.signals),
  engines: Object.freeze(p.engines),
  routes: Object.freeze(p.routes),
}));

export const HELPER_PROFILES = Object.freeze(PROFILES);
export const HELPER_IDS = Object.freeze(PROFILES.map(p => p.id));

// The 15 existing profiles are intent groups. Each canonical engine receives
// exactly one independently addressable helper, automatically derived from
// the registry (including future additions). No duplicate backend or memory.
export const ENGINE_HELPERS = Object.freeze(ENGINE_IDS.map(engine => {
  const descriptor = engineDescriptor(engine);
  return Object.freeze({
    id: 'engine:' + engine, engine, title: descriptor.title,
    category: 'engine', engines: Object.freeze([engine]),
    routes: Object.freeze(descriptor.route.split(', ').filter(route => route !== 'engine')),
    tier: ['reasoning','codegen','debugger','grandmaster','recovery','omega'].includes(engine) ? 'core' : 'agent',
  });
}));
export const ENGINE_HELPER_IDS = Object.freeze(ENGINE_HELPERS.map(profile => profile.id));

// A controller helper is not a new engine. Terminal is the first dedicated
// NOCA controller; browser/computer remain existing qualification routes.
export const CONTROLLER_HELPERS = Object.freeze([
  Object.freeze({
    id: 'controller:terminal', title: 'NVIDIA NOCA terminal controller',
    category: 'controller', controller: 'terminal', engines: Object.freeze(['universal_interaction']),
    routes: Object.freeze(['interaction']), operations: Object.freeze(['status', 'probe']),
    tier: 'agent', resource: 'noca:terminal', qualificationOnly: true,
  }),
  Object.freeze({
    id: 'controller:browser', title: 'NVIDIA NOCA browser controller',
    category: 'controller', controller: 'browser', engines: Object.freeze(['universal_interaction']),
    routes: Object.freeze(['interaction']), operations: Object.freeze(['status', 'probe']),
    tier: 'agent', resource: 'noca:browser', qualificationOnly: true,
  }),
  Object.freeze({
    id: 'controller:computer', title: 'NVIDIA NOCA computer controller',
    category: 'controller', controller: 'computer', engines: Object.freeze(['universal_interaction']),
    routes: Object.freeze(['interaction']), operations: Object.freeze(['status', 'probe']),
    tier: 'agent', resource: 'noca:computer', qualificationOnly: true,
  }),
]);
export const DEDICATED_HELPERS = Object.freeze([...ENGINE_HELPERS, ...CONTROLLER_HELPERS]);
export const DEDICATED_HELPER_IDS = Object.freeze(DEDICATED_HELPERS.map(profile => profile.id));


function routeResource(tool) {
  if (tool === 'browser') return 'browser:session';
  if (tool === 'computer' || tool === 'shoulder_watch') return 'desktop';
  if (['run_command','debug_run','verify','process_manager'].includes(tool)) return 'terminal';
  if (['write_file','edit_file','surgical_edit','compile_all','app_forge','git','clone','self_heal','transaction'].includes(tool)) return 'filesystem:write';
  return 'engine:shared';
}


for (const profile of HELPER_PROFILES) {
  for (const id of profile.engines) {
    if (!ENGINE_IDS.includes(id)) throw new Error(`Helper ${profile.id} references unknown engine ${id}`);
  }
}
// Helper IDs live in a separate profile namespace. Some human-friendly names
// (e.g. "planning", "memory") intentionally match the canonical engine they
// primarily drive; profile IDs are never passed to engineDescriptor/resolveEngineAction.

export function helperDescriptor(id) {
  const key = String(id || '').trim().toLowerCase().replace(/[- ]/g, '_');
  return HELPER_PROFILES.find(p => p.id === key) || DEDICATED_HELPERS.find(p => p.id === key) || null;
}

/** Pure, deterministic intent recognition. No tool calls, no LLM latency. */
export function selectHelpers(input = '', opts = {}) {
  const text = String(input || '').trim();
  const maxHelpers = Math.max(1, Math.min(5, Number(opts.maxHelpers) || 3));
  if (!text) return { fastPath: true, helpers: ['conversation'], engines: [], engineHelpers: [], actions: [], scores: { conversation: 1 }, tier: 'agent', reason: 'empty input' };

  // Treat an explicit NOCA request as a qualification request, never as a
  // generic host-terminal/browser/computer task. Separate controllers can qualify in parallel.
  if (/\bnoca\b/i.test(text)) {
    const mapping = { 'controller:terminal': /\b(?:terminal|shell)\b/i, 'controller:browser': /\bbrowser\b/i, 'controller:computer': /\b(?:computer|desktop)\b/i };
    const helpers = Object.keys(mapping).filter(id => mapping[id].test(text)).slice(0, maxHelpers);
    return { fastPath: false, helpers, engines: helpers.length ? ['universal_interaction'] : [],
      engineHelpers: helpers.length ? ['engine:universal_interaction'] : [],
      controllerHelpers: helpers.filter(id => id.startsWith('controller:')),
      actions: helpers.flatMap(id => helperPlan(id, text).actions),
      tools: helpers.length ? ['interaction'] : [], mcp: false, tier: 'agent',
      reason: 'explicit NOCA controller qualification — no host fallback' };
  }

  const scores = new Map();
  for (const profile of HELPER_PROFILES) {
    if (!profile.intent.test(text)) continue;
    const score = scan(text, profile.signals) + (profile.priority >= 9 ? 1 : 0);
    scores.set(profile.id, score);
  }

  const ranked = [...scores.entries()]
    .sort((a, b) => b[1] - a[1] || helperDescriptor(a[0]).priority - helperDescriptor(b[0]).priority)
    .slice(0, maxHelpers)
    .map(([id]) => id);

  const fastPath = ranked.length === 1 && ranked[0] === 'conversation';
  const helpers = fastPath ? ['conversation'] : ranked.filter(id => id !== 'conversation');
  const engines = fastPath ? [] : [...new Set(helpers.flatMap(id => helperDescriptor(id).engines))];
  const tier = fastPath ? 'agent' : helpers.some(id => helperDescriptor(id).tier === 'core') ? 'core' : 'agent';
  const actions = helpers.flatMap(id => helperPlan(id, text).actions);
  const registry = fastPath ? { engines: [], tools: [], mcp: false } : selectEnginePlan(text);
  return {
    fastPath, helpers, engines, engineHelpers: engines.map(id => 'engine:' + id), actions,
    scoreMap: Object.fromEntries(scores),
    tier,
    tools: [...new Set(helpers.flatMap(id => helperDescriptor(id).routes))],
    mcp: registry.mcp,
    reason: fastPath ? 'simple conversation — no tool execution' : `matched helpers: ${helpers.join(', ')}`,
  };
}

/** Compile a helper's intent into canonical executeAction specs. Returns []
 *  when no concrete, safe action parameters are present — never fabricates work. */
export function helperPlan(helperId, input = '', opts = {}) {
  const profile = helperDescriptor(helperId);
  if (!profile) return { ok: false, error: `Unknown helper: ${helperId}` };
  if (profile.category === 'controller') {
    const base = { helper: profile.id, engines: [...profile.engines], routes: [...profile.routes], actions: [] };
    const reject = error => ({ ...base, ok: false, error });
    if (Object.keys(opts).some(key => !['routeTool','args'].includes(key)))
      return reject('Controller qualification does not accept arbitrary command or policy options.');
    if (opts.routeTool !== undefined && opts.routeTool !== 'interaction')
      return reject('Controller helper only accepts the interaction route.');
    const args = opts.args === undefined ? {} : opts.args;
    if (!args || typeof args !== 'object' || Array.isArray(args) || Object.keys(args).some(key => key !== 'operation'))
      return reject('Controller helper accepts only an operation: status or probe.');
    const operation = args.operation === undefined
      ? (/\b(?:probe|qualify)\b/i.test(String(input || '')) ? 'probe' : 'status')
      : args.operation;
    if (!profile.operations.includes(operation))
      return reject('Live guest command execution is disabled pending deployment verification.');
    // Fix the controller and action here; never forward caller credentials,
    // target, command, environment, or approval flags.
    return { ...base, ok: true, resource: profile.resource, fastPath: false,
      actions: [{ tool: 'interaction', action: 'noca', controller: profile.controller, operation }] };
  }
  if (profile.category === 'engine') {
    const routeTool = opts.routeTool;
    const args = opts.args ?? {};
    const base = { helper: profile.id, engines: [...profile.engines], routes: [...profile.routes], actions: [] };
    if (!routeTool || !profile.routes.includes(routeTool))
      return { ...base, ok: false, error: 'Choose an allowed routeTool for ' + profile.id };
    const action = { tool: 'engine', name: profile.engine, routeTool, args };
    // Preflight using the same canonical policy. Retain the original engine
    // action so the real dispatcher reapplies policy and handles approvals.
    const resolved = resolveEngineAction(action, () => null);
    if (resolved.error) return { ...base, ok: false, error: resolved.error.error };
    return { ...base, ok: true, resource: routeResource(routeTool), actions: [action], fastPath: false };
  }

  const text = String(input || '').trim();
  const actions = [];
  const add = (act) => { if (act && !actions.some(a => JSON.stringify(a) === JSON.stringify(act))) actions.push(act); };

  // Explicit NOCA qualification only; no automatic VM-to-host fallback.
  const noca = { terminal_execution: 'terminal', browser_interaction: 'browser', computer_interaction: 'computer' }[profile.id];
  if (/\bnoca\b/i.test(text)) {
    if (noca === 'terminal') return helperPlan('controller:terminal', text, opts);
    if (noca) add({ tool: 'interaction', action: 'noca', controller: noca, operation: /\b(?:probe|qualify)\b/i.test(text) ? 'probe' : 'status' });
    return { ok: true, helper: profile.id, engines: [...profile.engines], actions, fastPath: false };
  }

  if (profile.id === 'conversation') {
    return { ok: true, helper: profile.id, engines: [...profile.engines], actions: [], fastPath: true };
  }
  if (profile.id === 'research') {
    const url = text.match(/https?:\/\/\S+/)?.[0];
    if (url) add({ tool: 'web_fetch', url });
    else if (text) add({ tool: 'engine', name: 'learning', routeTool: 'research', args: { topic: text } });
  }
  if (profile.id === 'memory') {
    const query = text.replace(/^(?:remember|recall|what did we|previous|earlier|find)\b/i, '').trim();
    add({ tool: 'memory', action: /remember/i.test(text) && query ? 'remember' : 'search', query, key: query || undefined });
  }
  if (profile.id === 'planning') {
    add({ tool: 'plan', action: 'get' });
  }
  if (profile.id === 'task_management') {
    add({ tool: 'background_jobs' });
    if (opts.project) add({ tool: 'project_state', project: opts.project });
  }
  if (profile.id === 'coding' && opts.path) {
    add({ tool: 'verify_syntax', path: opts.path });
  }
  if (profile.id === 'debugging' && opts.cmd) {
    add({ tool: 'debug_run', cmd: opts.cmd });
  }
  if (profile.id === 'terminal_execution' && opts.cmd) {
    add({ tool: 'run_command', cmd: opts.cmd });
  }
  if (profile.id === 'terminal_execution' && !opts.cmd) {
    const cmd = text.match(/\b(npm\s+[a-z]+|node\s+\S+|git\s+status|python3?\s+\S+)\b/i)?.[1];
    if (cmd) add({ tool: 'run_command', cmd });
  }
  if (profile.id === 'independent_verification') {
    const cmd = typeof opts.cmd === 'string' ? opts.cmd.trim() : '';
    if (!cmd) return { ok: false, helper: profile.id, engines: [...profile.engines], actions: [],
      fastPath: false, error: 'Independent verification needs an explicit non-empty check command; no check was inferred.' };
    add({ tool: 'verify', cmd });
  }
  if (profile.id === 'recovery_self_repair') {
    add({ tool: 'self_heal', action: 'inspect' });
  }
  if (profile.id === 'creative_generation') {
    const prompt = text.replace(/^(?:generate|create|draw|design|make)\s+(?:an?\s+)?(?:image|picture|logo|video|document)\s+(?:of|for|about)?\s*/i, '').trim();
    if (prompt && /image|picture|logo|draw|design/i.test(text)) add({ tool: 'generate_image', prompt });
    else if (prompt && /document/i.test(text)) add({ tool: 'engine', name: 'creative', routeTool: 'generate_document', args: { topic: prompt } });
  }
  if (profile.id === 'browser_interaction') {
    const url = text.match(/https?:\/\/\S+/)?.[0];
    const backend = profile.engines.find(id => ['chromium', 'firefox', 'webkit', 'chrome', 'edge', 'brave', 'system_firefox'].includes(id));
    if (backend) add({ tool: 'engine', name: backend, routeTool: 'browser', args: { action: 'open', ...(url ? { url } : {}) } });
    else if (url) add({ tool: 'browser', action: 'open', url });
  }
  if (profile.id === 'vision_screen') {
    add({ tool: 'computer', action: 'screenshot' });
  }
  if (profile.id === 'computer_interaction') {
    add({ tool: 'computer', action: 'status' });
  }
  if (profile.id === 'building_deployment' && opts.path) {
    add({ tool: 'compile_all', path: opts.path });
  }

  return { ok: true, helper: profile.id, engines: [...profile.engines], actions, fastPath: false };
}

// Only recognize explicit qualification commands; ordinary conversation and
// general terminal work must not be accidentally treated as a NOCA command.
export function parseNocaComputerQualification(input = '') {
  const text = String(input || '').trim();
  const match = text.match(/^(?:noca computer(?: controller)? (status|probe|qualify)|(status|probe|qualify)(?: the)? noca computer(?: controller)?)$/i);
  if (!match) return null;
  const verb = (match[1] || match[2]).toLowerCase();
  return helperPlan('controller:computer', '', { routeTool: 'interaction', args: { operation: verb === 'status' ? 'status' : 'probe' } });
}

export function parseNocaBrowserQualification(input = '') {
  const text = String(input || '').trim();
  const match = text.match(/^(?:noca browser(?: controller)? (status|probe|qualify)|(status|probe|qualify)(?: the)? noca browser(?: controller)?)$/i);
  if (!match) return null;
  const verb = (match[1] || match[2]).toLowerCase();
  return helperPlan('controller:browser', '', { routeTool: 'interaction', args: { operation: verb === 'status' ? 'status' : 'probe' } });
}

export function parseNocaTerminalQualification(input = '') {
  const text = String(input || '').trim();
  const match = text.match(/^(?:noca terminal(?: controller)? (status|probe|qualify)|(status|probe|qualify)(?: the)? noca terminal(?: controller)?)$/i);
  if (!match) return null;
  const verb = (match[1] || match[2]).toLowerCase();
  return helperPlan('controller:terminal', '', { routeTool: 'interaction', args: { operation: verb === 'status' ? 'status' : 'probe' } });
}

/** Metadata only: the conversation router may choose a concrete engine helper
 * through the existing engine action; never execute every candidate. */
export function engineHelperPrompt(input = '') {
  const selected = selectHelpers(input);
  if (selected.controllerHelpers?.includes('controller:computer'))
    return 'NOCA COMPUTER HELPER: controller:computer is qualification-only. Use interaction action noca, controller computer, operation status or probe. No host-desktop fallback.';
  if (selected.controllerHelpers?.includes('controller:browser'))
    return 'NOCA BROWSER HELPER: controller:browser is qualification-only. Use interaction action noca, controller browser, operation status or probe. No host-browser fallback.';
  if (selected.controllerHelpers?.includes('controller:terminal'))
    return 'NOCA TERMINAL HELPER: controller:terminal is qualification-only. Use interaction action noca, controller terminal, operation status or probe. Never use host run_command as a fallback or claim that guest execution is enabled.';
  if (selected.fastPath || !selected.engineHelpers?.length) return '';
  return `ENGINE HELPERS: ${selected.engineHelpers.join(', ')}. Each maps to one registered engine. Choose only concrete required work using the existing engine tool (name is the engine ID without engine:, routeTool and args). Do not start all candidates, bypass approval, or claim a helper ran without execution evidence.`;
}

export const AgentHelpers = {
  HELPER_PROFILES, HELPER_IDS, ENGINE_HELPERS, ENGINE_HELPER_IDS, CONTROLLER_HELPERS, DEDICATED_HELPERS, DEDICATED_HELPER_IDS, helperDescriptor, selectHelpers, helperPlan, engineHelperPrompt, parseNocaTerminalQualification, parseNocaBrowserQualification, parseNocaComputerQualification,
  /** Approval policy reconciliation: code-enforced gates always win over prose. */
  policy: Object.freeze({
    canonicalDispatcher: 'executeAction',
    approvalAuthoritative: true,
    noIsolatedMemory: true,
    engineRegistrySize: ENGINE_IDS.length,
    descriptor: (id) => engineDescriptor(id),
  }),
};
