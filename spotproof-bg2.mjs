import { chromium } from 'playwright';
const url = 'http://127.0.0.1:8767/?spot=bg-proof2';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport:{width:1400,height:900}, reducedMotion:'reduce' });
await page.goto(url, { waitUntil:'load' });
await page.waitForTimeout(800);
const info = await page.evaluate(() => {
  const beams = document.querySelector('.skyline-beams');
  const art = document.querySelector('.skyline-art');
  const banner = document.querySelector('.graffiti-banner');
  const b = banner.getBoundingClientRect();
  const cs = (el,p)=>getComputedStyle(el)[p];
  return {
    beamsZ: cs(beams,'zIndex'), artZ: cs(art,'zIndex'),
    banner:{x:b.x,y:b.y,width:b.width,height:b.height},
    blue: (()=>{const e=document.querySelector('.skyline-beam-blue'); const s=getComputedStyle(e); return {dur:s.animationDuration, iter:s.animationIterationCount, tf:s.transform}})(),
    purple: (()=>{const e=document.querySelector('.skyline-beam-purple'); const s=getComputedStyle(e); return {dur:s.animationDuration, iter:s.animationIterationCount, tf:s.transform}})(),
  };
});
console.log('INFO', JSON.stringify(info));
const clip = { x: info.banner.x, y: info.banner.y, width: info.banner.width, height: info.banner.height };
await page.screenshot({ path:'/tmp/bg2-a.png', clip });
await page.waitForTimeout(3200);
const info2 = await page.evaluate(() => {
  const blue=document.querySelector('.skyline-beam-blue'); const purple=document.querySelector('.skyline-beam-purple');
  return { blueTf:getComputedStyle(blue).transform, purpleTf:getComputedStyle(purple).transform };
});
console.log('INFO2', JSON.stringify(info2));
console.log('BLUE_MOVED=' + (info.blue.tf !== info2.blueTf));
console.log('PURPLE_MOVED=' + (info.purple.tf !== info2.purpleTf));
await page.screenshot({ path:'/tmp/bg2-b.png', clip });
await browser.close();
