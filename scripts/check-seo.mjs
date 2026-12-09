#!/usr/bin/env node
/** Post-build SEO checks on dist/: one h1, title and description present and sized, canonical, unique titles. */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const DIST = new URL('../dist', import.meta.url).pathname;
const pages = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); } };
walk(DIST);
const titles = new Map(); let errs = 0, warns = 0;
for (const p of pages) {
  const h = readFileSync(p, 'utf8'); const rel = '/' + relative(DIST, p).replace(/index\.html$/, '');
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (!title) { console.error(`✗ ${rel} missing <title>`); errs++; }
  if (!desc) { console.error(`✗ ${rel} missing description`); errs++; }
  if (!/rel="canonical"/.test(h)) { console.error(`✗ ${rel} missing canonical`); errs++; }
  if (h1 !== 1) { console.error(`✗ ${rel} has ${h1} <h1>`); errs++; }
  const noindex = /name="robots" content="noindex/.test(h);
  if (noindex) { titles.set(title, [...(titles.get(title) || []), rel]); continue; }
  if (title.length > 70) { console.warn(`! ${rel} title ${title.length} chars (aim ≤ 70)`); warns++; }
  if (desc.length > 165 || desc.length < 70) { console.warn(`! ${rel} description ${desc.length} chars (aim 70–160)`); warns++; }
  titles.set(title, [...(titles.get(title) || []), rel]);
}
for (const [t, ps] of titles) if (ps.length > 1) { console.error(`✗ duplicate title "${t}": ${ps.join(', ')}`); errs++; }
console.log(`${errs ? '✗' : '✓'} SEO check: ${pages.length} pages, ${errs} errors, ${warns} warnings.`);
if (errs) process.exit(1);
