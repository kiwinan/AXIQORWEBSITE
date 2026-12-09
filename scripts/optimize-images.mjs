// Prepares photographs in public/images/** for responsive delivery.
//  - jpg/png/tif sources: writes <name>.webp (max 2400px wide) next to the source.
//  - every photo: writes <name>-640w.webp and <name>-1280w.webp variants (skipped if the source is smaller).
// The Visual component picks the variants up automatically. Re-run after adding or replacing a photo.
// Usage: npm run images:optimize   (sharp ships with Astro; nothing extra to install)
import sharp from 'sharp';
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const ROOT = 'public/images';
const RASTER = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff']);
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
let n = 0;
for (const file of walk(ROOT)) {
  const ext = extname(file).toLowerCase();
  const base = file.slice(0, -ext.length);
  if (/-\d+w$/.test(base) || !(RASTER.has(ext) || ext === '.webp') || file.includes('/brand/')) continue;
  if (RASTER.has(ext) && existsSync(`${base}.webp`)) continue; // a WebP master already exists
  const img = sharp(file).rotate();
  const { width } = await img.metadata();
  if (RASTER.has(ext)) await img.clone().resize({ width: Math.min(width, 2400) }).webp({ quality: 82 }).toFile(`${base}.webp`);
  for (const w of [640, 1280]) {
    if (w >= width) continue;
    await img.clone().resize({ width: w }).webp({ quality: 80 }).toFile(`${base}-${w}w.webp`);
  }
  n++; console.log('✓', basename(file));
}
console.log(n ? `Prepared ${n} image(s).` : 'No photos found.');
