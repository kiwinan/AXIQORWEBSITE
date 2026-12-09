#!/usr/bin/env node
/**
 * Generates public/og/axiqor-default.png (1200x630) and public/apple-touch-icon.png (180x180)
 * from the approved AXIQOR logo (concept A). Re-run after brand changes: npm run make:og
 */
import sharp from 'sharp';
import { mkdirSync, readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url).pathname;
mkdirSync(root + 'public/og', { recursive: true });
const lockup = readFileSync(root + 'brand/final/axiqor-lockup-dark.svg', 'utf8')
  .replace(/<\?xml[^>]*>/, '').replace(/<title>.*?<\/title>/, '')
  .replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><radialGradient id="g" cx="85%" cy="0%" r="95%"><stop offset="0" stop-color="#1b2740"/><stop offset="1" stop-color="#0a1020"/></radialGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g transform="translate(84 84) scale(0.9)">${lockup}</g>
<rect x="84" y="226" width="48" height="2" fill="#39d6ff"/>
<text x="84" y="270" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="600" letter-spacing="2.5" fill="#a5adb8">ENTERPRISE ASSET INTELLIGENCE &amp; ASSURANCE</text>
<text x="84" y="356" font-family="Helvetica, Arial, sans-serif" font-size="60" font-weight="600" fill="#f5f8fc">Secure the future of</text>
<text x="84" y="428" font-family="Helvetica, Arial, sans-serif" font-size="60" font-weight="600" fill="#f5f8fc">high-value assets.</text>
<text x="84" y="550" font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="600" letter-spacing="2" fill="#a5adb8">BY ALLURE ESSENCE LLC</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(root + 'public/og/axiqor-default.png');
await sharp(readFileSync(root + 'public/favicon.svg'), { density: 600 }).resize(180, 180).png().toFile(root + 'public/apple-touch-icon.png');
await sharp(readFileSync(root + 'public/favicon.svg'), { density: 300 }).resize(32, 32).png().toFile(root + 'public/favicon-32.png');
console.log('✓ public/og/axiqor-default.png, public/apple-touch-icon.png, public/favicon-32.png');
