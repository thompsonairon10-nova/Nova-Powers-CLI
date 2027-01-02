// New Powers slash menu. This is not the old slash-command router.
// Paths such as /Users/... never enter this menu.

export const SLASH_PROVIDERS = Object.freeze([
  { id: 'openrouter', aliases: ['or', 'cloud'], label: 'OpenRouter' },
  { id: 'nvidia', aliases: ['nv'], label: 'NVIDIA Integrate' },
  { id: 'omniroute', aliases: ['oroute'], label: 'OmniRoute' },
  { id: 'experiential', aliases: ['exp'], label: 'Experiential Labs' },
  { id: 'local', aliases: [], label: 'Local Mac model' },
]);

const PROVIDER_BY_TOKEN = new Map();
for (const provider of SLASH_PROVIDERS) {
  PROVIDER_BY_TOKEN.set(provider.id, provider.id);
  for (const alias of provider.aliases) PROVIDER_BY_TOKEN.set(alias, provider.id);
}

const MENU_WORDS = new Set([
  'commands', 'providers', 'provider', 'models', 'model', 'mode', 'auto', 'review',
  'skill', 'skills', 'save', 'status', 'help', 'engine', 'helper',
  ...PROVIDER_BY_TOKEN.keys(),
]);

export const SLASH_COMMANDS = Object.freeze([
  { id: '/helper', label: '/helper      list or run an engine helper' },
  { id: '/engine', label: '/engine      list or run a Powers engine' },
  { id: '/providers', label: '/providers   choose a provider' },
  { id: '/models', label: '/models      choose a model' },
  { id: '/openrouter', label: '/openrouter  use OpenRouter' },
  { id: '/nvidia', label: '/nvidia      use NVIDIA' },
  { id: '/omniroute', label: '/omniroute   use OmniRoute' },
  { id: '/experiential', label: '/experiential  use Experiential Labs' },
  { id: '/local', label: '/local       use the local Mac model' },
  { id: '/mode', label: '/mode        choose auto or review' },
  { id: '/skill', label: '/skill       choose a skill' },
  { id: '/save', label: '/save        keep the current provider and model' },
  { id: '/status', label: '/status      show the current provider and model' },
]);

export function isFilesystemSlash(text) {
  const value = String(text || '').trim();
  if (!value.startsWith('/')) return false;
  if (/^\/(Users|users|Volumes|volumes|Applications|applications|private|tmp|var|opt|home|etc)\b/.test(value)) return true;
  if (value.includes('/', 1) && !/\s/.test(value)) return true;
  return false;
}

export function parseSlashMenu(text) {
  const raw = String(text || '').trim();
  if (!raw.startsWith('/') || raw.includes('\n')) return null;
  if (isFilesystemSlash(raw)) return null;
  if (raw === '/') return { kind: 'commands' };
  const match = raw.match(/^\/([A-Za-z][A-Za-z0-9_-]*)(?:\s+([\s\S]+))?$/);
  if (!match) return null;
  const word = match[1].toLowerCase();
  const rest = String(match[2] || '').trim();
  if (!MENU_WORDS.has(word)) return { kind: 'unknown', word, rest };
  if (PROVIDER_BY_TOKEN.has(word)) {
    return { kind: 'provider', provider: PROVIDER_BY_TOKEN.get(word), rest };
  }
  if (word === 'engine' || word === 'helper') return { kind: word, rest };
  if (word === 'commands') return { kind: 'commands' };
  if (word === 'providers' || word === 'help') return { kind: 'providers', rest };
  if (word === 'provider') {
    const [id, ...tail] = rest.split(/\s+/).filter(Boolean);
    const provider = PROVIDER_BY_TOKEN.get(String(id || '').toLowerCase());
    if (!id) return { kind: 'providers', rest: '' };
    if (!provider) return { kind: 'unknown', word: id, rest: tail.join(' ') };
    return { kind: 'provider', provider, rest: tail.join(' ') };
  }
  if (word === 'models') {
    const parts = rest.split(/\s+/).filter(Boolean);
    const maybeProvider = PROVIDER_BY_TOKEN.get(String(parts[0] || '').toLowerCase());
    if (parts[0] && (parts[0].toLowerCase() === 'all' || maybeProvider)) {
      return {
        kind: 'models',
        provider: parts[0].toLowerCase() === 'all' ? 'all' : maybeProvider,
        filter: parts.slice(1).join(' '),
      };
    }
    return { kind: 'models', provider: 'all', filter: rest };
  }
  if (word === 'model') return { kind: 'model', rest };
  if (word === 'mode') return { kind: 'mode', rest: rest.toLowerCase() };
  if (word === 'auto') return { kind: 'mode', rest: 'auto' };
  if (word === 'review') return { kind: 'mode', rest: 'review' };
  if (word === 'skill' || word === 'skills') {
    const [name, ...tail] = rest.split(/\s+/).filter(Boolean);
    return { kind: 'skill', name: name || '', request: tail.join(' ') };
  }
  if (word === 'save') return { kind: 'save' };
  if (word === 'status') return { kind: 'status' };
  return { kind: 'unknown', word, rest };
}

export function slashMenuHelp() {
  return [
    'Powers slash menu',
    '  /helper list|show|run              access every engine helper',
    '  /engine list|show|run              access all registered engines',
    '  /commands                          choose a slash command',
    '  /providers                         list providers',
    '  /openrouter                        use OpenRouter, then choose a model',
    '  /nvidia                            use NVIDIA (moonshotai/kimi-k3.1-pro)',
    '  /omniroute                         use OmniRoute, then choose a model',
    '  /experiential                      use Experiential Labs, then choose a model',
    '  /local                             use the local Mac model, then choose a model',
    '  /models [provider|all] [filter]    click a model',
    '  /model [id]                        click or set the current provider model',
    '  /mode auto                         full access',
    '  /mode review                       ask before consequential actions',
    '  /skill                             click a skill',
    '  /skill <name> [request]            load a skill',
    '  /save                              keep the current provider and model',
    '  /status                            show the current provider and model',
  ].join('\n');
}

export async function listProviderModels(provider, filter, deps) {
  const q = String(filter || '').trim();
  if (provider === 'nvidia') return deps.fetchNvidiaModels('', { filter: q });
  if (provider === 'openrouter') return deps.fetchOpenRouterModels({ filter: q });
  if (provider === 'omniroute') {
    const apiKey = await deps.resolveOmniRouteApiKey();
    return deps.fetchOmniRouteModels(apiKey, { baseV1: deps.omniRouteBase(), filter: q });
  }
  if (provider === 'experiential') return deps.fetchExperientialModels(q);
  if (provider === 'local') return deps.fetchLocalModels(q);
  throw new Error(`Unknown provider: ${provider}`);
}
