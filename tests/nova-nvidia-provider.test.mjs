import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_NVIDIA_MODEL, nvidiaChatPayload, normalizeNvidiaModel, isNvidiaProvider,
} from '../nova-nvidia-provider.mjs';

test('nvidia provider helpers normalize model and payload', () => {
  assert.equal(isNvidiaProvider('nvidia'), true);
  assert.equal(normalizeNvidiaModel(''), DEFAULT_NVIDIA_MODEL);
  const p = nvidiaChatPayload({
    model: 'moonshotai/kimi-k3.1-pro',
    messages: [{ role: 'user', content: 'hi' }],
    maxTokens: 1024,
    level: 'low',
  });
  assert.equal(p.model, 'moonshotai/kimi-k3.1-pro');
  assert.equal(p.reasoning_effort, 'low');
  assert.equal(p.stream, true);
  assert.equal(p.reasoning, undefined);
});