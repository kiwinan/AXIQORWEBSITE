#!/usr/bin/env node
/**
 * Brand and claims guardrails. Runs before every build (npm run build).
 * Fails the build on banned words or prohibited claims. Use --placeholders to list every TBD left to replace.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DIRS = ['src', 'docs'];
const EXT = /\.(astro|ts|md|mjs)$/;

// Banned style words (brief: avoid hype).
const BANNED = ['bank-grade', 'military-grade', 'unhackable', 'unbreakable', 'disruptive', 'all-in-one', 'magical', 'revolutionary', 'game-changing', 'game changing', 'cutting-edge', 'cutting edge', 'seamless', 'seamlessly', 'unlock', 'leverage', 'synergy', 'synergies', 'best-in-class', 'world-class'];
// Prohibited claims unless clearly negated on the same line.
const CLAIMS = [
  { re: /\bblockchain\b/i, ok: /(not a blockchain|not blockchain|isn['’]t a blockchain|is not a blockchain|never call|Is this blockchain|does not depend on one|why this is not|floating blockchain cubes)/i, msg: 'Do not describe the evidence chain as a blockchain.' },
  { re: /quantum[- ](safe|proof|resistant|secure)\b/i, ok: /(never say|not .*quantum[- ](safe|proof)|do not describe|not claim|Are you quantum|we don['’]t say|we do not say|“quantum-safe”|"quantum-safe")/i, msg: 'Say "post-quantum security architecture, subject to validation".' },
  { re: /post[- ]quantum[- ](ready|secure|protected|proof)\b/i, ok: /(subject to validation|Do not state|not .*as a fact|designed for post-quantum readiness|post-quantum readiness planning|"Post-Quantum Ready|“Post-Quantum Ready|softened)/i, okCase: /Post-Quantum Ready Architecture/, msg: 'Qualify post-quantum wording: "post-quantum security architecture, subject to validation" or "designed for the post-quantum era".' },
  { re: /\b(certified|accredited)\b/i, ok: /(not (currently )?(certified|claimed)|certification(s)? we do not hold|Certified practitioners|Everything in Certified|Certified'|name: 'Certified'|Implementation certification|Certified tier|Registered\. Certified|certificate|not claims of certification|claims of certification)/i, msg: 'Certification claims need evidence.' },
];
// Files that legitimately quote banned terms (this script, the style guide).
const SKIP = new Set(['scripts/check-guardrails.mjs', 'docs/00-README-brand-rules.md']);

const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : EXT.test(p) && files.push(p); } };
DIRS.forEach((d) => { try { walk(join(ROOT, d)); } catch {} });

let errors = 0; const placeholders = [];
for (const f of files) {
  const rel = relative(ROOT, f);
  if (SKIP.has(rel)) continue;
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    const loc = `${rel}:${i + 1}`;
    for (const w of BANNED) if (new RegExp(`\\b${w}\\b`, 'i').test(line) && !/BANNED|Avoid:/.test(line)) { console.error(`✗ ${loc}  banned word "${w}"`); errors++; }
    for (const c of CLAIMS) if (c.re.test(line) && !c.ok.test(line) && !(c.okCase && c.okCase.test(line))) { console.error(`✗ ${loc}  ${c.msg}\n    ${line.trim().slice(0, 140)}`); errors++; }
    const m = line.match(/\[(?:[A-Za-z][A-Za-z ]*:\s*)?TBD\]|status: 'TBD'/g);
    if (m) placeholders.push(`${loc}  ${m.join(' ')}`);
  });
}
if (process.argv.includes('--placeholders')) {
  console.log(placeholders.join('\n'));
  console.log(`\n${placeholders.length} lines contain placeholders to resolve before launch.`);
}
if (errors) { console.error(`\nGuardrails failed: ${errors} issue(s).`); process.exit(1); }
console.log(`✓ Guardrails passed (${files.length} files). ${placeholders.length} placeholder lines remain. Run "npm run report:placeholders" to list them.`);
