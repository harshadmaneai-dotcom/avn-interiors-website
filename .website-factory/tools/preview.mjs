import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/harsh/Work/Nudge AI/06. Skills/website-recreation/node_modules/playwright');
const sharp = require('C:/Users/harsh/Work/Nudge AI/06. Skills/website-recreation/node_modules/sharp');

const out = 'C:/Users/harsh/AppData/Local/Temp/avnprev';
const pages = process.argv.slice(2);
const browser = await chromium.launch();
for (const spec of pages) {
  const [path, name, w = '1440', h = '900', full = 'full'] = spec.split('|');
  const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:3000' + path, { waitUntil: 'networkidle', timeout: 60000 });
  // scroll through page to trigger reveals/lazy images
  await page.evaluate(async () => {
    const step = 360;
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
    await new Promise(r => setTimeout(r, 700));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
  const buf = await page.screenshot({ fullPage: full === 'full' });
  const png = `${out}/${name}.png`;
  await fs.writeFile(png, buf);
  await sharp(png).resize({ width: 760 }).jpeg({ quality: 68 }).toFile(`${out}/${name}.jpg`);
  console.log(name, 'ok');
  await ctx.close();
}
await browser.close();
