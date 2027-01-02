import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('engine dispatch returns a structured envelope for plugin list_skills', () => {
  const home = mkdtempSync(join(tmpdir(), 'powers-plugin-'));
  try {
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import assert from 'node:assert/strict';
      import { executeAction } from './nova-powers.mjs';
      const result = await executeAction({ tool: 'engine', name: 'plugin', routeTool: 'list_skills', args: {} });
      assert.equal(result.ok, true);
      assert.ok(Array.isArray(result.skills), 'skills array present');
      assert.equal(result.count, result.skills.length);
      process.exit(0);
    `], { cwd: new URL('..', import.meta.url), encoding: 'utf8',
      env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
        NOVA_LINK_HOME: join(home, '.nova-cli'), NOVA_JOB_AWAKEN: '0' } });
    assert.equal(r.status, 0, r.stderr);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('system-firefox uses the Playwright Firefox build, not the unpatchable stock app', () => {
  const home = mkdtempSync(join(tmpdir(), 'powers-sysff-'));
  try {
    const cache = join(home, 'playwright-browsers');
    mkdirSync(join(cache, 'firefox-1589'), { recursive: true });
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import assert from 'node:assert/strict';
      import { SisterBrowser } from './nova-browser.mjs';
      const out = (await SisterBrowser.engines()).output;
      assert.match(out, /✓ system-firefox — .*Playwright/);
      assert.doesNotMatch(out, /Playwright compatibility unverified/);
      const switched = await SisterBrowser.engine('system-firefox');
      assert.equal(switched.ok, true);
      assert.equal(switched.engine, 'system-firefox');
      process.exit(0);
    `], { cwd: new URL('..', import.meta.url), encoding: 'utf8',
      env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
        NOVA_LINK_HOME: join(home, '.nova-cli'), NOVA_JOB_AWAKEN: '0',
        PLAYWRIGHT_BROWSERS_PATH: cache } });
    assert.equal(r.status, 0, r.stderr);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});

test('Chrome for Testing discovery does not impersonate Edge or Brave', () => {
  const home = mkdtempSync(join(tmpdir(), 'powers-chrome-'));
  try {
    const fake = join(home, '.agent-browser', 'browsers', 'chrome-159.0.8154.112', 'Google Chrome for Testing.app', 'Contents', 'MacOS');
    if (process.platform === 'darwin') {
      mkdirSync(fake, { recursive: true });
      const bin = join(fake, 'Google Chrome for Testing');
      writeFileSync(bin, '#!/bin/sh\nexit 0\n');
      chmodSync(bin, 0o755);
    }
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import assert from 'node:assert/strict';
      import { SisterBrowser } from './nova-browser.mjs';
      const out = (await SisterBrowser.engines()).output;
      const line = name => out.split('\\n').find(l => new RegExp('^[?✓↓✗] ' + name + ' —').test(l.trim())) || '';
      if (process.platform === 'darwin') assert.match(line('chrome'), /✓ chrome/);
      assert.doesNotMatch(line('edge'), /✓ edge/);
      assert.doesNotMatch(line('brave'), /✓ brave/);
      process.exit(0);
    `], { cwd: new URL('..', import.meta.url), encoding: 'utf8',
      env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH,
        NOVA_LINK_HOME: join(home, '.nova-cli'), NOVA_JOB_AWAKEN: '0',
        PLAYWRIGHT_BROWSERS_PATH: join(home, 'empty-browsers') } });
    assert.equal(r.status, 0, r.stderr);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
});
