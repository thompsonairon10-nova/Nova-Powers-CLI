import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_OMNIROUTE_HOST,
  isOmniRouteProvider,
  resolveOmniRouteV1Base,
  omnirouteApiKeyFromEnvAndConfig,
  normalizeOmniRouteModel,
  omnirouteChatPayload,
  fetchOmniRouteModels,
} from '../nova-omniroute-provider.mjs';

test('omniroute provider resolves v1 base and payload', () => {
  assert.equal(isOmniRouteProvider('omniroute'), true);
  assert.equal(isOmniRouteProvider('openrouter'), false);
  assert.equal(resolveOmniRouteV1Base({}, {}), `${DEFAULT_OMNIROUTE_HOST}/v1`);
  assert.equal(resolveOmniRouteV1Base({ OmniRouteBase: 'https://edge.example/' }, {}), 'https://edge.example/v1');
  assert.equal(resolveOmniRouteV1Base({ OmniRouteBase: 'http://127.0.0.1:37128/v1' }, {}), 'http://127.0.0.1:37128/v1');
  assert.equal(normalizeOmniRouteModel('  openrouter/free '), 'openrouter/free');
  assert.equal(normalizeOmniRouteModel('[model]'), '');
  assert.equal(normalizeOmniRouteModel('model'), '');
  const p = omnirouteChatPayload({
    model: 'test/model',
    messages: [{ role: 'user', content: 'hi' }],
    maxTokens: 512,
    level: 'medium',
    tools: [{ type: 'function', function: { name: 'x', parameters: {} } }],
  });
  assert.equal(p.model, 'test/model');
  assert.deepEqual(p.reasoning, { effort: 'medium' });
  assert.equal(p.stream, true);
  assert.equal(p.tools.length, 1);
});

test('omniroute api key reads env names without printing values', () => {
  const prev = process.env.OMNIROUTE_API_KEY;
  process.env.OMNIROUTE_API_KEY = 'unit-test-key';
  try {
    assert.equal(omnirouteApiKeyFromEnvAndConfig({}, {}), 'unit-test-key');
  } finally {
    if (prev === undefined) delete process.env.OMNIROUTE_API_KEY;
    else process.env.OMNIROUTE_API_KEY = prev;
  }
});

test('fetchOmniRouteModels parses OpenAI-style list', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /\/v1\/models$/);
    assert.equal(init.headers.Authorization, 'Bearer mock-key');
    return {
      ok: true,
      async json() {
        return { data: [{ id: 'openrouter/free', name: 'Free router' }, { id: 'other/model', name: 'Other' }] };
      },
      async text() { return ''; },
    };
  };
  try {
    const models = await fetchOmniRouteModels('mock-key', { baseV1: 'http://127.0.0.1:20128/v1', filter: 'free' });
    assert.equal(models.length, 1);
    assert.equal(models[0].id, 'openrouter/free');
  } finally {
    globalThis.fetch = original;
  }
});

test('fetchOmniRouteModels falls back to /api/models when /v1/models is empty', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).endsWith('/api/models')) {
      return {
        ok: true,
        async json() {
          return { models: [{ fullModel: 'cfp/zai-org/glm-5.2', name: 'GLM 5.2', available: true }] };
        },
        async text() { return ''; },
      };
    }
    return { ok: true, async json() { return { object: 'list', data: [] }; }, async text() { return ''; } };
  };
  try {
    const models = await fetchOmniRouteModels('mock-key', { baseV1: 'http://localhost:20128/api/v1' });
    assert.equal(models.length, 1);
    assert.equal(models[0].id, 'cfp/zai-org/glm-5.2');
  } finally {
    globalThis.fetch = original;
  }
});