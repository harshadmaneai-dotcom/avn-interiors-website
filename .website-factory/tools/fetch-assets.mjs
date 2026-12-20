// Collect public image URLs from avninteriors.com pages and download originals.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const BASE = 'https://www.avninteriors.com';
const pages = ['/', '/about', '/portfolio', '/contact', '/h-house', '/ls-office', '/digital-features', '/magzine-features',
  '/juhu', '/v-house', '/a-house', '/k-house', '/m-house', '/l-house', '/avn-house', '/level-the-residence',
  '/khar', '/l-w-c', '/tt-house', '/india-bulls-blu', '/n-house', '/4th-project', '/5th-project', '/6th-project'];

const outDir = path.resolve('.website-factory/assets/originals');
const pageDir = path.resolve('.website-factory/research/pages');
await fs.mkdir(outDir, { recursive: true });
await fs.mkdir(pageDir, { recursive: true });

const inventory = [];
const seen = new Map();

for (const p of pages) {
  const url = BASE + p;
  let html = '';
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AVN-Website-Research' } });
    if (!res.ok) { console.error('FAIL', url, res.status); continue; }
    html = await res.text();
  } catch (e) { console.error('ERR', url, e.message); continue; }
  const slug = p === '/' ? 'home' : p.slice(1);
  await fs.writeFile(path.join(pageDir, slug + '.html'), html);
  // Extract img tags with src + alt
  const imgs = [...html.matchAll(/<img[^>]+>/g)].map(m => m[0]);
  const found = [];
  for (const tag of imgs) {
    const src = (tag.match(/src="([^"]+)"/) || [])[1] || '';
    const alt = (tag.match(/alt="([^"]*)"/) || [])[1] || '';
    const m = src.match(/static\.wixstatic\.com\/media\/([^/?"]+)/);
    if (!m) continue;
    let mediaId = decodeURIComponent(m[1]);
    if (mediaId.startsWith('11062b_')) continue; // Wix UI icons
    found.push({ mediaId, alt, page: p });
  }
  // also raw media refs
  for (const m of html.matchAll(/static\.wixstatic\.com\/media\/([^/"\\?]+)/g)) {
    let mediaId = decodeURIComponent(m[1]);
    if (mediaId.startsWith('11062b_')) continue;
    found.push({ mediaId, alt: '', page: p });
  }
  for (const f of found) {
    if (!seen.has(f.mediaId)) seen.set(f.mediaId, { mediaId: f.mediaId, pages: new Set(), alt: new Set() });
    const e = seen.get(f.mediaId);
    e.pages.add(p);
    if (f.alt) e.alt.add(f.alt);
  }
  console.log(p, 'imgs', imgs.length, 'media', new Set(found.map(f => f.mediaId)).size);
  await new Promise(r => setTimeout(r, 300));
}

let i = 0;
for (const [mediaId, e] of seen) {
  const dlUrl = `https://static.wixstatic.com/media/${encodeURIComponent(mediaId)}`;
  try {
    const res = await fetch(dlUrl, { headers: { 'user-agent': 'Mozilla/5.0 AVN-Website-Research' } });
    if (!res.ok) { console.error('DL FAIL', mediaId, res.status); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    const ct = res.headers.get('content-type') || '';
    let ext = '.bin';
    if (ct.includes('jpeg')) ext = '.jpg'; else if (ct.includes('png')) ext = '.png'; else if (ct.includes('webp')) ext = '.webp'; else if (ct.includes('avif')) ext = '.avif';
    const name = mediaId.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/(\.(jpg|png|webp|avif))?$/, '') + ext;
    // cleaner: keep wix id base
    const base = mediaId.split('~')[0];
    const fileName = base + ext;
    await fs.writeFile(path.join(outDir, fileName), buf);
    inventory.push({
      file: fileName,
      mediaId,
      source: dlUrl,
      retrievedAt: new Date().toISOString(),
      bytes: buf.length,
      sha256: crypto.createHash('sha256').update(buf).digest('hex'),
      pages: [...e.pages],
      alt: [...e.alt],
    });
    i++;
  } catch (err) { console.error('DL ERR', mediaId, err.message); }
  await new Promise(r => setTimeout(r, 120));
}
await fs.writeFile('.website-factory/asset-inventory.json', JSON.stringify({ source: BASE, retrievedAt: new Date().toISOString(), assets: inventory }, null, 2));
console.log('downloaded', i, 'of', seen.size);
