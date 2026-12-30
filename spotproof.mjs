import { chromium } from 'playwright';

const url = 'http://127.0.0.1:8767/?spot=proof-real';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.goto(url, { waitUntil: 'load' });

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
        effect: a.effect ? { duration: a.effect.getTiming().duration, iterations: a.effect.getTiming().iterations } : null,
      }));
      out[key] = { transform: cs.transform, opacity: cs.opacity, animations: anims };
    }
    return out;
  }).then(r => { console.log(label, JSON.stringify(r, null, 2)); return r; });
}

await page.waitForTimeout(800);
const s1 = await sample('SAMPLE1');
await page.screenshot({ path: '/tmp/real-a.png' });
await page.waitForTimeout(3200);
const s2 = await sample('SAMPLE2');
await page.screenshot({ path: '/tmp/real-b.png' });
await browser.close();
console.log('BLUE_MOVED=' + (s1.blue.transform !== s2.blue.transform));
console.log('PURPLE_MOVED=' + (s1.purple.transform !== s2.purple.transform));
