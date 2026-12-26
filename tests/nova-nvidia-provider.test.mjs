import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_NVIDIA_MODEL, nvidiaChatPayload, normalizeNvidiaModel, isNvidiaProvider,
  fetchNvidiaModels, NVIDIA_MODELS, nvidiaApiKeyFromEnvAndConfig,
} from '../nova-nvidia-provider.mjs';

test('nvidia provider helpers normalize model and payload', async () => {
  assert.equal(isNvidiaProvider('nvidia'), true);
  assert.equal(normalizeNvidiaModel(''), DEFAULT_NVIDIA_MODEL);
  assert.equal(normalizeNvidiaModel('some/other-model'), DEFAULT_NVIDIA_MODEL);
  assert.equal(nvidiaApiKeyFromEnvAndConfig({}, { apiKeyOverride: 'or-key' }), process.env.NVIDIA_API_KEY || process.env.NOVA_NVIDIA_API_KEY || '');
  assert.equal(NVIDIA_MODELS.length, 1);
  assert.equal((await fetchNvidiaModels('')).length, 1);
  assert.equal((await fetchNvidiaModels(''))[0].id, DEFAULT_NVIDIA_MODEL);
  const p = nvidiaChatPayload({
    model: 'some/other-model',
    messages: [{ role: 'user', content: 'hi' }],
    maxTokens: 1024,
    level: 'low',
  });
  assert.equal(p.model, 'moonshotai/kimi-k3.1-pro');
  assert.equal(p.reasoning_effort, 'low');
  assert.equal(p.stream, true);
  assert.equal(p.reasoning, undefined);
});