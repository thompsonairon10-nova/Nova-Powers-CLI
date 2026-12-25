export const NVIDIA_API_BASE = 'https://integrate.api.nvidia.com/v1';
export const DEFAULT_NVIDIA_MODEL = 'moonshotai/kimi-k3.1-pro';

export function isNvidiaProvider(provider) {
  return String(provider || '').toLowerCase() === 'nvidia';
}

export function normalizeNvidiaModel(model) {
  const id = String(model || '').trim();
  return id || DEFAULT_NVIDIA_MODEL;
}

export function nvidiaApiKeyFromEnvAndConfig(cfg = {}, session = {}) {
  return session.apiKeyOverride
    || process.env.NVIDIA_API_KEY
    || process.env.NOVA_NVIDIA_API_KEY
    || cfg.NvidiaApiKey
    || '';
}

export async function resolveNvidiaApiKey({ cfg = {}, session = {}, vaultGet } = {}) {
  const direct = nvidiaApiKeyFromEnvAndConfig(cfg, session);
  if (direct) return direct;
  if (typeof vaultGet !== 'function') return '';
  try {
    const hit = await vaultGet('nvidia_api_key');
    const value = typeof hit === 'string' ? hit : String(hit?.value || hit?.secret || (hit?.ok !== false ? hit?.value : '') || '').trim();
    return value;
  } catch {
    return '';
  }
}

export async function fetchNvidiaModels(apiKey, { filter = '', signal } = {}) {
  if (!apiKey) throw new Error('No NVIDIA API key configured. Store nvidia_api_key in the vault, set NVIDIA_API_KEY, or add NvidiaApiKey to config (never paste keys in chat).');
  const base = NVIDIA_API_BASE.replace(/\/+$/, '');
  const res = await fetch(`${base}/models`, {
    headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' },
    signal: signal || AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`NVIDIA model list failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  const items = Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
  const q = String(filter || '').trim().toLowerCase();
  return items
    .filter(m => typeof m?.id === 'string' && m.id)
    .filter(m => !q || m.id.toLowerCase().includes(q) || String(m.name || '').toLowerCase().includes(q))
    .map(m => ({ id: m.id, name: String(m.name || m.id) }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function nvidiaChatPayload({ model, messages, maxTokens, level, tools }) {
  const payload = {
    model: normalizeNvidiaModel(model),
    messages,
    max_tokens: maxTokens,
    stream: true,
  };
  const effort = ['low', 'medium', 'high'].includes(String(level || '').toLowerCase())
    ? String(level).toLowerCase()
    : '';
  if (effort) payload.reasoning_effort = effort;
  if (Array.isArray(tools) && tools.length) {
    payload.tools = tools;
    payload.tool_choice = 'auto';
  }
  return payload;
}