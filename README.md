# AXIQOR website

Marketing and sales website for **AXIQOR — Enterprise Asset Intelligence & Assurance** (Allure Essence LLC).
Static site built with [Astro](https://astro.build). Fast, SEO-ready, no server required.

## Quick start
```bash
npm install
npm run dev            # http://localhost:4321
SITE_URL=https://www.axiqor.com PUBLIC_FORM_ENDPOINT=https://… npm run build   # → dist/
npm run preview        # serve dist/ locally
```
Requires Node 22.12 or newer.

## Where things live
| What | Where |
|---|---|
| All page copy | `src/data/*.ts` (one file per area: `home`, `families`, `industries`, `solutions`, `technology`, `trust`, `company`, `dimensions`) |
| Navigation, footer, CTAs, contact details, brand facts | `src/data/site.ts` |
| Capability status labels | `status:` fields in `src/data/*.ts` (`RELEASED` · `VALIDATED` · `FORTHCOMING` · `TBD`) |
| Page templates | `src/pages/` (industry, family and solution pages are generated from data) |
| Components | `src/components/` (Asset Truth diagram, evidence-chain demo, lead form, passport card…) |
| Design tokens (colors, type, spacing) | top of `src/styles/global.css` |
| Strategy documents | `docs/` and the generated master `docs/AXIQOR-Content-Architecture.md` |

**To change copy:** edit the data file, save, done. Adding an industry, family or solution = adding one object to its array; the page, nav, footer, sitemap and cross-links update automatically.

## Quality gates (run on every build)
- `npm run check` — brand guardrails: fails on banned words (seamless, leverage, …), "blockchain" or "quantum-safe" claims, and unsupported certification claims.
- `npm run report:placeholders` — lists every `[STATUS: TBD]` / `[EVIDENCE: TBD]` still to resolve.
- `check-seo` (after build) — one `<h1>`, title, description, canonical on every page; no duplicate titles.
- `npm run export:copy` — regenerates `docs/AXIQOR-Content-Architecture.md` from the data files.
- `npm run make:og` — regenerates the Open Graph image.

## Configuration
Copy `.env.example` to `.env`:
- `SITE_URL` — production domain (canonical URLs, sitemap, robots, Open Graph).
- `PUBLIC_FORM_ENDPOINT` — where the lead form POSTs (CRM webhook, HubSpot/Salesforce middleware, Formspree, a serverless function…). Fields are documented in `docs/12-conversion-seo.md`.

Set `highlightPlaceholders: false` in `src/data/site.ts` only after all placeholders are resolved.

## Deployment
Any static host: Cloudflare Pages, Netlify, Vercel, Azure Static Web Apps, AWS S3 + CloudFront, or an in-Kingdom host for data-residency reasons. Build command `npm run build`, output directory `dist`. `public/_headers` sets security headers on Netlify/Cloudflare; replicate them on other hosts.

## Arabic / RTL (planned)
Prepared, not yet switched on: logical CSS properties throughout, `dir`/`lang` set from `site.ts`, IBM Plex Sans Arabic installed, UI strings in `src/i18n/ui.ts`. To launch: add Arabic data files (e.g. `src/data/ar/…`), mirror pages under `src/pages/ar/`, enable Astro `i18n` in `astro.config.mjs`, and add `hreflang` links in `src/layouts/Base.astro`.

## Analytics
No tracking is installed. Two browser events are emitted for whichever tool you add: `axiqor:cta` (every CTA click, with `cta` and `page`) and `axiqor:lead` (successful form submission). Add your tag in `src/layouts/Base.astro` and update the cookie notice.

## Pre-launch checklist
1. Replace every placeholder (`npm run report:placeholders`), including contact emails, HQ, leadership and legal pages.
2. Confirm each capability status with evidence. Never mark RELEASED/VALIDATED without it.
3. Set `SITE_URL` and `PUBLIC_FORM_ENDPOINT`; submit a test lead end to end.
4. Final logo files (current mark is an original placeholder in `src/components/Logo.astro` and `public/favicon.svg`).
5. Legal review of privacy, terms, cookies and responsible-disclosure text.
6. Submit `sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
