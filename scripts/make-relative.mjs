#!/usr/bin/env node
/** Copies dist/ to a folder with relative links, so the site can be previewed from a file host or subpath. Usage: node scripts/make-relative.mjs <outDir> */
import { cpSync, readFileSync, writeFileSync, readdirSync, statSync, rmSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
const SRC = new URL('../dist', import.meta.url).pathname;
const OUT = process.argv[2];
if (!OUT) { console.error('Usage: make-relative.mjs <outDir>'); process.exit(1); }
rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } };
walk(OUT);
for (const f of files.filter((x) => /\.(html|css|js)$/.test(x))) {
  const dir = dirname(relative(OUT, f));
  const rel = (abs) => {
    let [path, rest = ''] = abs.split(/(?=[?#])/);
    if (path.endsWith('/')) path += 'index.html';
    let r = posix.relative(dir === '.' ? '' : dir.split('\\').join('/'), path.slice(1)) || 'index.html';
    if (!r.startsWith('.')) r = './' + r;
    return r + rest;
  };
  let s = readFileSync(f, 'utf8');
  s = s.replace(/((?:href|src|action)=["'])(\/(?!\/)[^"']*)/g, (_, a, u) => a + rel(u));
  s = s.replace(/(srcset=["'])([^"']*)/g, (_, a, list) => a + list.split(',').map((part) => { const t = part.trim(); const [u, ...d] = t.split(/\s+/); return u.startsWith('/') && !u.startsWith('//') ? [rel(u), ...d].join(' ') : t; }).join(', '));
  s = s.replace(/url\((["']?)(\/(?!\/)[^)"']*)\1\)/g, (_, q, u) => `url(${q}${rel(u)}${q})`);
  s = s.replace(/(from\s*["']|import\(["'])(\/_astro\/[^"']*)/g, (_, a, u) => a + rel(u));
  s = s.replace(/location\.href = `\/thank-you\/\?/g, 'location.href = `../thank-you/index.html?');
  writeFileSync(f, s);
}
console.log(`✓ Relative copy written to ${OUT} (${files.length} files)`);
