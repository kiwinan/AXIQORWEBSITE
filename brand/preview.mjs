// Renders transparent PNG previews and a review board for the logo concepts. Run: node brand/preview.mjs
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
const IN = 'brand/concepts', OUT = 'brand/concepts/png';
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(IN).filter((f) => f.endsWith('.svg'))) {
  const isMark = f.includes('-mark-');
  await sharp(`${IN}/${f}`, { density: isMark ? 600 : 400 }).resize(isMark ? { width: 512 } : { height: 160 }).png().toFile(`${OUT}/${f.replace('.svg', '.png')}`);
}
// Board: each concept row on dark and light, with favicon sizes.
const rows = [];
const W = 1600, RH = 300;
const comps = [];
for (const [i, c] of ['A', 'B', 'C'].entries()) {
  for (const [j, tone] of ['dark', 'light'].entries()) {
    const x = j * (W / 2), y = i * RH;
    const lock = await sharp(`${IN}/concept-${c}-lockup-${tone}.svg`, { density: 400 }).resize({ height: c === 'C' ? 56 : 90 }).png().toBuffer();
    const meta = await sharp(lock).metadata();
    comps.push({ input: lock, left: Math.round(x + 60), top: Math.round(y + 70) });
    let fx = x + 60;
    for (const s of [64, 32, 16]) {
      const m = await sharp(`${IN}/concept-${c}-mark-${tone}.svg`, { density: 300 }).resize(s, s).png().toBuffer();
      comps.push({ input: m, left: Math.round(fx), top: Math.round(y + 200 + (64 - s) / 2) });
      fx += s + 28;
    }
  }
}
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${RH * 3}"><rect width="${W / 2}" height="${RH * 3}" fill="#0A1020"/><rect x="${W / 2}" width="${W / 2}" height="${RH * 3}" fill="#F5F8FC"/>${[1, 2].map((k) => `<line x1="0" x2="${W}" y1="${k * RH}" y2="${k * RH}" stroke="#7f8a99" stroke-opacity="0.35"/>`).join('')}${['A', 'B', 'C'].map((c, i) => `<text x="${W / 2 - 40}" y="${i * RH + 36}" font-family="sans-serif" font-size="18" fill="#a5adb8" text-anchor="end">Concept ${c}</text>`).join('')}</svg>`);
await sharp(bg).composite(comps).png().toFile('brand/concepts/png/concepts-board.png');
console.log('done');
