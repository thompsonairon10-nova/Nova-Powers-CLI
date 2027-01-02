import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('browser inventory distinguishes installed stock Firefox from verified automation', () => {
  const home = mkdtempSync(join(tmpdir(), 'powers-browser-'));
  try {
    const expected = process.platform === 'darwin' && existsSync('/Applications/Firefox.app/Contents/MacOS/firefox');
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import assert from 'node:assert/strict';
      import { SisterBrowser } from './nova-browser.mjs';
      const output = (await SisterBrowser.engines()).output;
      if (${expected}) assert.match(output, /[?] system-firefox.*Playwright compatibility unverified/);
      assert.equal((await SisterBrowser.engine('chromium')).ok,false);
      assert.equal((await SisterBrowser.status()).engine,'edge');
      process.exit(0);
    `], {cwd:new URL('..',import.meta.url),encoding:'utf8',
      env:{HOME:home, USERPROFILE:home, PATH:process.env.PATH,
        NOVA_LINK_HOME:join(home,'.nova-cli'), NOVA_BROWSER_ENGINE:'edge',
        PLAYWRIGHT_BROWSERS_PATH:join(home,'empty-browsers')}});
    assert.equal(r.status,0,r.stderr);
  } finally { rmSync(home,{recursive:true,force:true}); }
});
