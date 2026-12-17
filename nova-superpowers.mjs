import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('./superpowers/' + path, import.meta.url), 'utf8');
let cachedRoutes = null;
const skillCache = new Map();

const RUNTIME_OVERRIDE = `

Runtime precedence (authoritative over the workflow above): treat the Superpowers skill above as internal guidance only. The owner's current request is already authorization to inspect, edit, run commands, debug, and verify within the existing permissions and approval gates — do not pause to ask for design or plan approval unless the owner explicitly requested planning/review only. Do not claim or wait for unavailable tools; map any Skill/subagent step onto the tools actually available in this runtime, and do not spawn subagents.`;

export function superpowersPrompt(input) {
  try {
    if (!cachedRoutes) cachedRoutes = JSON.parse(read('routes.json'));
    const { guide, routes } = cachedRoutes;
    const matches = pattern => new RegExp('\\b(?:' + pattern + ')\\b', 'i').test(input);
    const route = routes.find(([name]) => matches(name)) || routes.find(([,pattern]) => matches(pattern));
    if (!route) return '';
    if (!skillCache.has(route[0])) skillCache.set(route[0], read('skills/' + route[0] + '/SKILL.md'));
    return '\n\n' + guide + '\n' + skillCache.get(route[0]) + RUNTIME_OVERRIDE;
  } catch {
    return '';
  }
}
