#!/usr/bin/env node
/**
 * Builds docs/AXIQOR-Content-Architecture.md: the full deliverable (sections 1–13 + investor summary),
 * generated from the same data files the website uses, so copy never drifts between site and document.
 * Run: npm run export:copy
 */
import { readFileSync, writeFileSync } from 'node:fs';
const R = new URL('..', import.meta.url).pathname;
const D = (f) => import(R + 'src/data/' + f + '.ts');
const doc = (f) => readFileSync(R + 'docs/' + f, 'utf8').trim();

const [{ site, ctas }, { families }, { industries }, { solutions }, { dimensions }, { home }, { technology }, { trust }, { partners, resources, company }, { statusLabel }] =
  await Promise.all(['site', 'families', 'industries', 'solutions', 'dimensions', 'home', 'technology', 'trust', 'company', 'types'].map(D));

const st = (s) => `\`${statusLabel[s].toUpperCase().replace('STATUS: ', '[STATUS: ')}${s === 'TBD' ? ']' : ''}\``;
const li = (a) => a.map((x) => `- ${x}`).join('\n');
const out = [];
const p = (...x) => out.push(...x, '');

p(`# AXIQOR — Website Content Architecture, Copy & Conversion Strategy`,
  `*${site.category} · ${site.legalEntity}*`,
  `> ${site.taglinePrimary} / ${site.taglineSecondary}`,
  `This document is generated from the website's content files (\`src/data\`). Edit copy there, then run \`npm run export:copy\`. Placeholders \`[STATUS: TBD]\` and \`[EVIDENCE: TBD]\` mark facts to confirm before launch.`);

p(doc('01-sitemap-navigation.md'));

// 2. Homepage
p(`## 2. Homepage copy`,
  `**Brand line:** ${site.brandLine}`, `**Supporting lines:**\n${li(site.supportingLines)}`,
  `### 1 · Hero`, `**Category label:** ${home.hero.category.join(' · ')}`, `**Category note (always shown beside the label):** ${home.hero.categoryNote}`, `# ${home.hero.title}`, home.hero.sub,
  `**CTAs:** ${ctas.demo.label} · Explore Platform`, `*${home.hero.proofLine}*`,
  `**Hero visual:** full-bleed photograph (${home.hero.image.name}.webp): ${home.hero.image.alt} A compact illustrative Digital Asset Passport AX-000412 sits over the image.`,
  `### 2 · Trust strip`, li(home.strip.map((x) => x.label + (x.note ? ` (* ${x.note})` : ''))),
  `### 3 · ${home.why.eyebrow}: ${home.why.title}`, `**Visual:** ${home.why.image.alt}`, ...home.why.pillars.map((x) => `- **${x.title}.** ${x.text}`), '',
  `### 4 · ${home.families.eyebrow}: ${home.families.title}`, home.families.sub,
  ...families.map((f) => `- **${f.name}** — ${f.category}: ${f.promise} *(Image: ${home.families.visuals[f.slug].name}.webp)*`), '', `*${home.families.statusNote}*`,
  `### 5 · ${home.environments.eyebrow}: ${home.environments.title}`,
  ...industries.map((i) => `- **${i.name}** — ${i.cardLine}${i.targetSector ? ' *(target sector)*' : ''}`), '', `*${home.environments.note}*`,
  `### 6 · ${home.pq.eyebrow}`, `## ${home.pq.title}`, home.pq.sub,
  `**Visual:** ${home.pq.image.alt}`,
  ...home.pq.items.map((x) => `- **${x.title}:** ${x.text}`), '', home.pq.standards,
  `### 7 · ${home.truth.eyebrow}`, `## ${home.truth.title}`, home.truth.sub,
  `| Dimension | Question | Evidence | Exception example |`, `|---|---|---|---|`,
  ...dimensions.map((d) => `| ${d.name} | ${d.question} | ${d.evidence} | ${d.exception} |`), '',
  `### 8 · ${home.erp.title}`, home.erp.sub, `**Distinction strip:** ` + home.erp.distinction.map((d) => `${d.who} sell${d.who === 'AXIQOR' ? 's' : ''} ${d.sells}.`).join(' '),
  `### 9 · ${home.evidence.eyebrow}: ${home.evidence.title}`, ...home.evidence.items.map((x) => `- **${x.title}.** ${x.text}`), '',
  `**${home.evidence.published.title}**`, li(home.evidence.published.items),
  `### 10 · Final CTA`, `## ${home.finalCta.title}`, home.finalCta.sub, `**CTAs:** ${ctas.demo.label} · ${ctas.briefing.label} · ${ctas.expert.label}`);

// 3. Platform
p(`## 3. Platform page`, `**H1:** Seven product families. One source of asset truth.`,
  `Status key: RELEASED = generally available · VALIDATED = acceptance-tested, not yet GA · FORTHCOMING = roadmap · TBD = not yet confirmed.`);
for (const f of families) {
  p(`### ${f.name} — ${f.category}  ${st(f.status)}`, `**Promise:** ${f.promise}`, f.summary,
    f.bullets.map((b) => `- ${b.text}${b.status ? ' ' + st(b.status) : ''}`).join('\n'),
    `**Buyer:** ${f.buyers.join(', ')}  \n**Replaces:** ${f.replaces}  \n**Enables:** ${f.enables}`);
}

// 4. Industries
p(`## 4. Industry pages`);
for (const i of industries) {
  p(`### 4.${industries.indexOf(i) + 1} ${i.name}`, `\`/industries/${i.slug}/\` · Buyers: ${i.buyers.join(', ')}`,
    `**Hero:** ${i.heroTitle}  \n${i.heroSub}`, `**The asset truth problem — ${i.problemTitle}**  \n${i.problem}`,
    `**Asset reality**\n${li(i.realities)}`, `**Regulatory and market pressure**\n` + i.pressures.map((x) => `- **${x.title}.** ${x.text}`).join('\n'),
    `**Use cases**\n` + i.useCases.map((u, n) => `${n + 1}. **${u.title}.** *Problem:* ${u.problem} *Approach:* ${u.approach} *Outcome:* ${u.outcome}`).join('\n'),
    `**Buyer value statements**\n` + i.values.map((v) => `- **${v.buyer}:** "${v.statement}"`).join('\n'),
    `**Relevant suites:** ${i.suites.map((s) => families.find((f) => f.slug === s).name).join(', ')}`,
    `**CTA:** ${ctas.demo.label} · ${ctas.expert.label} · ${ctas.briefing.label}`);
}

// 5. Solutions
p(`## 5. Solutions pages`);
for (const s of solutions) {
  p(`### ${s.name}`, `\`/solutions/${s.slug}/\` · **H1:** ${s.heroTitle}  \n${s.heroSub}`,
    `**Problem — ${s.problem.title}** ${s.problem.text}\n${li(s.problem.points)}`,
    `**Approach**\n` + s.approach.map((a, n) => `${n + 1}. **${a.step}.** ${a.text}`).join('\n'),
    `**Outcome**\n${li(s.outcomes)}`, `**Proof**\n${li(s.proof)}`, `**CTA:** ${ctas[s.cta].label}`);
}

// 6. Technology
p(`## 6. Technology page`, `**H1:** ${technology.hero.title}  \n${technology.hero.sub}`);
for (const l of technology.layers) p(`### ${l.name}  ${st(l.status)}`, `*${l.lead}*`, l.text, li(l.points), l.note || '');
p(`### Diagram description: ${technology.diagram.title}`, technology.diagram.description,
  `### Interactive: ${technology.demo.title}`, technology.demo.sub);

// 7. Trust Center
p(`## 7. Trust Center`, `**H1:** ${trust.hero.title}  \n${trust.hero.sub}`);
for (const s of trust.sections) p(`### ${s.title}`, s.intro, `| Item | Detail | Status |\n|---|---|---|\n` + s.rows.map((r) => `| ${r.item} | ${r.detail} | ${st(r.status)} |`).join('\n'));
p(`### Security documents`, li(trust.documents), `### ${trust.disclosure.title}`, trust.disclosure.text, li(trust.disclosure.points));

// 8. Partners
p(`## 8. Partners page`, `**H1:** ${partners.hero.title}  \n${partners.hero.sub}`, `### Partner types`,
  partners.types.map((t) => `- **${t.name}.** ${t.text} (${t.offers.join(' ')})`).join('\n'), `### Tiers`,
  partners.tiers.map((t) => `- **${t.name}** — ${t.text} Benefits: ${t.benefits.join('; ')}. Requirements: ${t.requirements.join('; ')}.`).join('\n'),
  `*${partners.note}*`, `**CTA:** ${ctas.partner.label}`);

// 9. Resources
p(`## 9. Resources`, `**H1:** ${resources.hero.title}  \n${resources.hero.sub}`, `| # | Title | Type | One-liner | Audience | Status |\n|---|---|---|---|---|---|\n` +
  resources.items.map((r, n) => `| ${n + 1} | ${r.title} | ${r.type} | ${r.text} | ${r.audience} | ${st(r.status)} |`).join('\n'));

// 10. Company
p(`## 10. Company`, `**H1:** ${company.hero.title}  \n${company.hero.sub}`, `### ${company.mission.title}`, company.mission.text,
  `### ${company.origin.title}`, ...company.origin.paragraphs, company.origin.founding, `### Principles`,
  company.principles.map((x) => `- **${x.title}.** ${x.text}`).join('\n'), `### Leadership`,
  company.leadership.map((l) => `- ${l.name} — ${l.role}. ${l.bio}`).join('\n'), `### ${company.gcc.title}`, company.gcc.text, li(company.gcc.points));

p(doc('11-sales-kit.md'));

// 12. Conversion & SEO with generated tables
const seoRows = [
  ['/', home.metaTitle, home.metaDescription, 'Demo'],
  ...families.map((f) => [`/platform/${f.slug}/`, f.metaTitle, f.metaDescription, ['trust', 'connect'].includes(f.slug) ? 'Briefing' : 'Demo']),
  ...industries.map((i) => [`/industries/${i.slug}/`, i.metaTitle, i.metaDescription, 'Demo']),
  ...solutions.map((s) => [`/solutions/${s.slug}/`, s.metaTitle, s.metaDescription, ctas[s.cta].label.split(' ').pop()]),
  ['/technology/', technology.metaTitle, technology.metaDescription, 'Briefing'],
  ['/trust-center/', trust.metaTitle, trust.metaDescription, 'Briefing'],
  ['/partners/', partners.metaTitle, partners.metaDescription, 'Partner'],
  ['/resources/', resources.metaTitle, resources.metaDescription, 'Request paper'],
  ['/company/', company.metaTitle, company.metaDescription, 'Expert'],
];
const seo = doc('12-conversion-seo.md').replace(
  /### 12\.5[\s\S]*?(?=### 12\.6)/,
  `### 12.5 Meta titles, descriptions, primary CTA and keyword clusters\n\n| URL | Meta title | Meta description | Primary CTA |\n|---|---|---|---|\n` +
    seoRows.map((r) => `| \`${r[0]}\` | ${r[1]} | ${r[2]} | ${r[3]} |`).join('\n') +
    `\n\n**Keyword clusters by product family**\n\n` + families.map((f) => `- **${f.name}:** ${f.keywords.join(', ')}`).join('\n') +
    `\n\n**Keyword clusters by industry**\n\n` + industries.map((i) => `- **${i.short}:** ${i.keywords.join(', ')}`).join('\n') +
    `\n\n**Keyword clusters by solution**\n\n` + solutions.map((s) => `- **${s.name}:** ${s.keywords.join(', ')}`).join('\n') + '\n\n',
);
p(seo, doc('13-visual-ux.md'), doc('14-investor-summary.md'));

writeFileSync(R + 'docs/AXIQOR-Content-Architecture.md', out.join('\n').replace(/\n{3,}/g, '\n\n'));
console.log('✓ docs/AXIQOR-Content-Architecture.md written');
