// Build ordered media map from saved AVN pages, optimize originals into public/images.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = require('C:/Users/harsh/Work/Nudge AI/06. Skills/website-recreation/node_modules/sharp');

const SRC = path.resolve('.website-factory/research/pages');
const ORIG = path.resolve('.website-factory/assets/originals');
const OUT = path.resolve('public/images');
const INV = JSON.parse(await fs.readFile('.website-factory/asset-inventory.json', 'utf8'));

const skip = new Set([
  '0a0f8f_8c0dab294c0e43a6a9bfa54cce0f12ce', // AVN logo lockup
  '0a0f8f_6569583d51bd4b75b0e96b545405ce27', // site icon
]);

const slugFor = {
  'juhu': 'tranquility', 'h-house': 'h-house', 'v-house': 'v-house', 'a-house': 'a-house',
  'ls-office': 'ls-office', 'k-house': 'k-house', 'm-house': 'm-house', 'l-house': 'l-house',
  'avn-house': 'avn-house', 'level-the-residence': 'level-the-residences', 'khar': 'aikyam',
  'l-w-c': 'lwc', 'tt-house': 'tt-house', 'india-bulls-blu': 'indiabulls-blu', 'n-house': 'n-house',
};

const origByBase = new Map();
for (const a of INV.assets) {
  const base = a.mediaId.split('~')[0];
  origByBase.set(base, a);
}

async function pageMedia(page) {
  const html = await fs.readFile(path.join(SRC, page + '.html'), 'utf8');
  // img tags: src + alt
  const entries = [];
  const seen = new Set();
  for (const m of html.matchAll(/<img[^>]+>/g)) {
    const tag = m[0];
    const src = (tag.match(/src="([^"]+)"/) || [])[1] || '';
    const alt = (tag.match(/alt="([^"]*)"/) || [])[1] || '';
    const mm = src.match(/static\.wixstatic\.com\/media\/([^/?"]+)/);
    if (!mm) continue;
    const id = decodeURIComponent(mm[1]);
    if (id.startsWith('11062b_')) continue;
    const base = id.split('~')[0];
    if (skip.has(base) || seen.has(base)) continue;
    seen.add(base);
    entries.push({ base, mediaId: id, alt });
  }
  return entries;
}

const report = {};
async function optimize(base, outRel, maxW = 1800) {
  const a = origByBase.get(base);
  if (!a) return null;
  const srcPath = path.join(ORIG, a.file);
  const outPath = path.join(OUT, outRel);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const img = sharp(srcPath, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  await img.resize({ width: Math.min(maxW, meta.width || maxW), withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(outPath);
  const st = await fs.stat(outPath);
  return { path: '/images/' + outRel.replace(/\\/g, '/'), width: Math.min(maxW, meta.width || maxW), height: Math.round((meta.height || maxW) * Math.min(maxW, meta.width || maxW) / (meta.width || maxW)), bytes: st.size, source: a.source };
}

// Projects
const projects = {};
for (const [page, slug] of Object.entries(slugFor)) {
  const entries = await pageMedia(page);
  const out = [];
  let i = 0;
  for (const e of entries) {
    i++;
    const r = await optimize(e.base, `projects/${slug}/${String(i).padStart(2, '0')}.jpg`);
    if (r) out.push({ ...r, alt: e.alt, base: e.base });
  }
  projects[slug] = out;
  console.log('project', slug, out.length);
}
report.projects = projects;

// Other pages
for (const page of ['home', 'about', 'contact', 'portfolio', 'digital-features', 'magzine-features']) {
  const entries = await pageMedia(page);
  const out = [];
  let i = 0;
  for (const e of entries) {
    i++;
    const r = await optimize(e.base, `site/${page}/${String(i).padStart(2, '0')}.jpg`);
    if (r) out.push({ ...r, alt: e.alt, base: e.base });
  }
  report[page] = out;
  console.log('page', page, out.length);
}

await fs.writeFile('.website-factory/research/media-map.json', JSON.stringify(report, null, 2));
console.log('done. originals known:', origByBase.size, 'inventory:', INV.assets.length);
