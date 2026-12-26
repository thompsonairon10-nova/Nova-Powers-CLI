export const DEFAULT_OMNIROUTE_HOST = 'http://127.0.0.1:20128';

export function isOmniRouteProvider(provider) {
  return String(provider || '').toLowerCase() === 'omniroute';
}

/** OpenAI-compatible /v1 base (chat + models). */
export function resolveOmniRouteV1Base(cfg = {}, session = {}) {
  const raw = session.apiBaseOverride
    || process.env.OMNIROUTE_BASE_URL
    || process.env.NOVA_OMNIROUTE_BASE_URL
    || cfg.OmniRouteBase
    || DEFAULT_OMNIROUTE_HOST;
  let base = String(raw).trim().replace(/\/+$/, '');
  if (/\/v1$/i.test(base)) return base;
  if (/\/api\/v1$/i.test(base)) return base;
  if (/\/api$/i.test(base)) return `${base}/v1`;
  return `${base}/v1`;
}

export function omnirouteApiKeyFromEnvAndConfig(cfg = {}, session = {}) {
  return session.apiKeyOverride
    || process.env.OMNIROUTE_API_KEY
    || process.env.ROUTER_API_KEY
    || process.env.NOVA_OMNIROUTE_API_KEY
    || cfg.OmniRouteApiKey
    || '';
}

export async function resolveOmniRouteApiKey({ cfg = {}, session = {}, vaultGet } = {}) {
  const direct = omnirouteApiKeyFromEnvAndConfig(cfg, session);
  if (direct) return direct;
  if (typeof vaultGet !== 'function') return '';
  try {
    const hit = await vaultGet('omniroute_api_key');
    const value = typeof hit === 'string' ? hit : String(hit?.value || hit?.secret || (hit?.ok !== false ? hit?.value : '') || '').trim();
    return value;
  } catch {
    return '';
  }
}

export function normalizeOmniRouteModel(model) {
  return String(model || '').trim();
}

export function omnirouteChatPayload({ model, messages, maxTokens, level, tools }) {
  const id = normalizeOmniRouteModel(model);
  const payload = {
    model: id,
    messages,
    max_tokens: maxTokens,
    stream: true,
  };
  const effort = ['low', 'medium', 'high'].includes(String(level || '').toLowerCase())
    ? String(level).toLowerCase()
    : '';
  if (effort) payload.reasoning = { effort };
  if (Array.isArray(tools) && tools.length) {
    payload.tools = tools;
    payload.tool_choice = 'auto';
  }
  return payload;
}

export async function fetchOmniRouteModels(apiKey, { baseV1, filter = '', signal } = {}) {
  if (!apiKey) throw new Error('No OmniRoute API key configured. Set OMNIROUTE_API_KEY, add OmniRouteApiKey to ~/.nova-cli/config.json, or vault omniroute_api_key.');
  const v1 = String(baseV1 || DEFAULT_OMNIROUTE_HOST + '/v1').replace(/\/+$/, '');
  const res = await fetch(`${v1}/models`, {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: signal || AbortSignal.timeout(20000),
  });
  if (!res.ok) {
    const hint = res.status === 502 || res.status === 503 || res.status === 0
      ? ' Is OmniRoute running? Start with: omniroute serve'
      : '';
    throw new Error(`OmniRoute model list failed (${res.status}): ${(await res.text()).slice(0, 300)}.${hint}`);
  }
  const data = await res.json();
  const items = Array.isArray(data.data) ? data.data : [];
  const q = String(filter || '').trim().toLowerCase();
  return items
    .filter(m => typeof m?.id === 'string' && m.id)
    .filter(m => !q || m.id.toLowerCase().includes(q) || String(m.name || '').toLowerCase().includes(q))
    .map(m => ({ id: m.id, name: String(m.name || m.id) }));
}