import { chromium } from 'playwright';

const url = 'http://127.0.0.1:8767/?spot=reduced-proof';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'load' });

const mediaCheck = await page.evaluate(() => ({
  reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  noPreference: window.matchMedia('(prefers-reduced-motion: no-preference)').matches,
}));
console.log('MEDIA', JSON.stringify(mediaCheck));

async function sample(label) {
  return page.evaluate(() => {
    const out = {};
    for (const [key, sel] of [['blue', '.skyline-beam-blue'], ['purple', '.skyline-beam-purple']]) {
      const el = document.querySelector(sel);
      if (!el) { out[key] = 'MISSING'; continue; }
      const cs = getComputedStyle(el);
      const anims = el.getAnimations().map(a => ({
        name: a.animationName,
        playState: a.playState,
        currentTime: a.currentTime,
      }));
      out[key] = { transform: cs.transform, animDur: cs.animationDuration, iter: cs.animationIterationCount, animations: anims };
    }
    // control: a non-beam animated element should still be frozen by motion.css
    const ctrl = document.querySelector('.tape-track');
    out.control_tape = ctrl ? { animDur: getComputedStyle(ctrl).animationDuration } : 'none';
    return out;
  }).then(r => { console.log(label, JSON.stringify(r)); return r; });
}

await page.waitForTimeout(800);
const s1 = await sample('R-SAMPLE1');
await page.screenshot({ path: '/tmp/reduced-a.png' });
await page.waitForTimeout(3200);
const s2 = await sample('R-SAMPLE2');
await page.screenshot({ path: '/tmp/reduced-b.png' });
await browser.close();
console.log('REDUCED=' + mediaCheck.reduced);
console.log('BLUE_MOVED_UNDER_REDUCE=' + (s1.blue.transform !== s2.blue.transform));
console.log('PURPLE_MOVED_UNDER_REDUCE=' + (s1.purple.transform !== s2.purple.transform));
console.log('BLUE_ANIM=' + s1.blue.animDur + '/' + s1.blue.iter);
console.log('PURPLE_ANIM=' + s1.purple.animDur + '/' + s1.purple.iter);
console.log('CONTROL_TAPE_DUR=' + JSON.stringify(s1.control_tape));
