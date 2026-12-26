export const NVIDIA_API_BASE = 'https://integrate.api.nvidia.com/v1';
export const DEFAULT_NVIDIA_MODEL = 'moonshotai/kimi-k3.1-pro';
export const NVIDIA_MODELS = Object.freeze([
  { id: DEFAULT_NVIDIA_MODEL, name: 'Kimi K3.1 Pro' },
]);

export function isNvidiaProvider(provider) {
  return String(provider || '').toLowerCase() === 'nvidia';
}

export function normalizeNvidiaModel(_model) {
  return DEFAULT_NVIDIA_MODEL;
}

export function nvidiaApiKeyFromEnvAndConfig(cfg = {}, _session = {}) {
  return process.env.NVIDIA_API_KEY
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

export async function fetchNvidiaModels(_apiKey, { filter = '' } = {}) {
  const q = String(filter || '').trim().toLowerCase();
  return NVIDIA_MODELS.filter(m => !q || m.id.toLowerCase().includes(q) || m.name.toLowerCase().includes(q));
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