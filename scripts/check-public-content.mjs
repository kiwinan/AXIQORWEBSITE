#!/usr/bin/env node
/**
 * Production-content check (naela, 2026-12-09). Runs after every build (npm run build).
 * Scans the built public website (dist/**.html): visible text, alt/title/aria-label attributes,
 * meta tags and structured data. Fails the build if internal development markers, placeholder text,
 * prohibited claims or competitor names reach public output.
 * Internal engineering records (status fields in src/data, docs/) are not affected.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const RULES = [
  { re: /\bTBD\b/, msg: 'placeholder "TBD"' },
  { re: /\[(?:[A-Z][A-Za-z ]*):[^\]]*\]/, msg: 'bracketed placeholder such as [STATUS: ...] or [EVIDENCE: ...]' },
  { re: /\bforthcoming\b/i, msg: 'development status "Forthcoming"' },
  { re: /status not yet confirmed|not yet generally available|do not rely on this capability/i, msg: 'development status wording' },
  { re: /pending validation|awaiting acceptance|implementation pending|subject to validation/i, msg: 'validation qualifier' },
  { re: /validation results will be published|evidence we will publish|as it becomes available|how to read status labels/i, msg: 'evidence-publication wording' },
  { re: /\bstatus key\b|acceptance gate|engineering phase/i, msg: 'internal engineering terminology' },
  { re: /\b(SAP|Oracle|IFS|Maximo|Workday|ServiceNow)\b/, msg: 'competitor or third-party platform name (only allowed for documented integrations)' },
  { re: /quantum[- ](safe|proof)/i, msg: 'prohibited post-quantum claim' },
  { re: /\bblockchain\b/i, ok: /not a blockchain/i, msg: 'blockchain wording' },
  { re: /\b(ISO\/IEC 27001|SOC 2)\b/, msg: 'certification reference (publish only when held and approved)' },
  { re: /\b(certified|accredited)\b/i, msg: 'certification claim' },
  { re: /\bschema \d+|\bDT-\d+/i, msg: 'internal engineering reference (schema number or acceptance label)' },
  { re: /\bIoT\b|real[- ]time sync|LiDAR|point[- ]cloud|predictive simulation|manufacturer[- ]accurate/i, msg: 'digital twin capability not established (IoT sync, LiDAR, simulation, manufacturer models)' },
  { re: /Image pending/, msg: 'empty image slot on a public page' },
];

const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } };
walk(DIST);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
function publicText(html) {
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|content|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const body = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, '\n');
  return decode([body, ...attrs, ...ld].join('\n')).split('\n').map((l) => l.trim()).filter(Boolean);
}

let errors = 0;
for (const f of files) {
  const rel = relative(DIST, f);
  for (const line of publicText(readFileSync(f, 'utf8'))) {
    for (const r of RULES) {
      if (r.re.test(line) && !(r.ok && r.ok.test(line))) { console.error(`✗ ${rel}  ${r.msg}\n    ${line.slice(0, 160)}`); errors++; }
    }
  }
}
if (errors) { console.error(`\nPublic content check failed: ${errors} issue(s) in ${files.length} pages.`); process.exit(1); }
console.log(`✓ Public content check: ${files.length} pages, no placeholders, status markers or prohibited claims.`);
