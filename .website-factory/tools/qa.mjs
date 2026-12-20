import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/harsh/Work/Nudge AI/06. Skills/website-recreation/node_modules/playwright');

const BASE = 'http://127.0.0.1:3000';
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };

const browser = await chromium.launch();

// ---------- Link crawl ----------
const home = await (await fetch(BASE + '/')).text();
const routes = new Set(['/']);
for (const m of home.matchAll(/href="(\/[^"#]*)"?/g)) {
  const h = m[1];
  if (h.startsWith('/_next') || h.startsWith('/images') || h.endsWith('.png') || h.endsWith('.ico')) continue;
  if (h.startsWith('/projects/')) continue; // only one level from home
  routes.add(h);
}
for (const r of ['/projects/tranquility', '/projects/h-house', '/projects/ls-office', '/projects/n-house']) routes.add(r);
let linkFails = 0;
for (const r of routes) {
  const res = await fetch(BASE + r);
  const html = await res.text();
  const bad = res.status !== 200 || !/<main/i.test(html);
  if (bad) { linkFails++; console.log('  LINK FAIL', r, res.status); }
}
ok('internal links resolve', linkFails === 0, `${routes.size} routes checked`);
const notFound = await fetch(BASE + '/this-page-does-not-exist');
ok('unknown route returns 404', notFound.status === 404, `status=${notFound.status}`);

// ---------- Per-route runtime checks ----------
const checkRoutes = ['/', '/studio', '/projects', '/projects/h-house', '/projects/ls-office', '/process', '/contact', '/features', '/services/residential', '/services/commercial', '/services/workplace'];
for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  for (const r of checkRoutes) {
    errors.length = 0;
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 420) { window.scrollTo(0, y); await new Promise((x) => setTimeout(x, 40)); } });
    await page.waitForTimeout(300);
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).length,
      title: document.title,
      h1: document.querySelectorAll('h1').length,
    }));
    ok(`${r} @${viewport.width}: renders`, info.overflow <= 1 && info.broken === 0 && info.h1 >= 1 && errors.length === 0, `overflow=${info.overflow} broken=${info.broken} h1=${info.h1} errors=${errors.length}${errors.length ? ' ' + errors[0].slice(0, 120) : ''}`);
  }
  await ctx.close();
}

// ---------- Interactions: desktop ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const labelBefore = await page.textContent('.hero__label-name');
  await page.waitForTimeout(4600);
  const labelAfter = await page.textContent('.hero__label-name');
  ok('hero slider auto-advances', labelBefore !== labelAfter, `${labelBefore} -> ${labelAfter}`);

  await page.click('.burger');
  await page.waitForTimeout(650);
  ok('menu opens', await page.locator('.menu.is-open').count() === 1);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  ok('menu closes on Escape', await page.locator('.menu.is-open').count() === 0);

  await page.locator('#process').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.locator('.pnode').nth(4).click();
  await page.waitForTimeout(300);
  const activePanel = await page.locator('.ppanel.is-active').getAttribute('id');
  ok('process step tabs switch panel', activePanel === 'pp-5', `active=${activePanel}`);
  ok('process progress bar updates', (await page.locator('.pbar i').evaluate((el) => el.style.width)) === '50%');

  const firstFaq = page.locator('.faq__item').first();
  await firstFaq.locator('summary').click();
  ok('FAQ accordion opens', await firstFaq.evaluate((el) => el.open));

  await page.locator('.numbers').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  const firstNum = await page.locator('.numbers dt span').first().textContent();
  ok('numbers count up', firstNum === '15', `first=${firstNum}`);
  await ctx.close();
}

// ---------- Interactions: projects filter ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/projects', { waitUntil: 'networkidle' });
  const total = await page.locator('.work__grid .card:not(.is-hidden)').count();
  await page.click('.filter-tab');
  await page.waitForTimeout(400);
  ok('filter panel opens', await page.locator('.filter-panel.is-open').count() === 1);
  await page.click('.filter-panel [data-filter="workplace"]');
  await page.waitForTimeout(400);
  const wp = await page.locator('.work__grid .card:not(.is-hidden)').count();
  await page.click('.filter-tab');
  await page.click('.filter-panel [data-filter="residential"]');
  await page.waitForTimeout(300);
  const res = await page.locator('.work__grid .card:not(.is-hidden)').count();
  await page.click('.filter-tab');
  await page.click('.filter-panel [data-filter="all"]');
  await page.waitForTimeout(300);
  const all = await page.locator('.work__grid .card:not(.is-hidden)').count();
  ok('project filters work', total === 15 && wp === 1 && res === 14 && all === 15, `all=${total} workplace=${wp} residential=${res} reset=${all}`);
  await ctx.close();
}

// ---------- Interactions: project gallery lightbox ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/projects/h-house', { waitUntil: 'networkidle' });
  await page.locator('.gallery figure').first().scrollIntoViewIfNeeded();
  await page.locator('.gallery figure').first().click();
  await page.waitForTimeout(300);
  ok('gallery lightbox opens', await page.locator('.lightbox.is-open').count() === 1);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  ok('lightbox closes on Escape', await page.locator('.lightbox.is-open').count() === 0);
  await ctx.close();
}

// ---------- Interactions: contact form ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await page.click('.form button[type="submit"]');
  await page.waitForTimeout(200);
  const note1 = await page.textContent('.form__note');
  await page.fill('#n', 'Test User');
  await page.fill('#p', '9819690329');
  await page.selectOption('#t', 'Apartment');
  await page.click('.form button[type="submit"]');
  await page.waitForTimeout(300);
  const note2 = await page.textContent('.form__note');
  const waHref = await page.locator('.form__note a').first().getAttribute('href');
  ok('contact form validates name', /enter your name/i.test(note1 || ''), (note1 || '').trim());
  ok('contact form builds WhatsApp + email handoff', /Thank you/i.test(note2 || '') && waHref.startsWith('https://wa.me/919819690329?text='), (waHref || '').slice(0, 60));
  await ctx.close();
}

// ---------- Interactions: mobile menu ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('.burger');
  await page.waitForTimeout(650);
  ok('mobile menu opens', await page.locator('.menu.is-open').count() === 1);
  await page.click('.menu__nav a[href="/projects"]');
  await page.waitForURL('**/projects');
  await page.waitForTimeout(400);
  ok('mobile menu navigates and closes', page.url().endsWith('/projects') && (await page.locator('.menu.is-open').count()) === 0);
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
