## 13. Visual and UX system

### 13.1 Character
Dark luxury enterprise security: Palantir-level seriousness, Apple-level cleanliness, deep-tech restraint. Quiet, confident, disciplined, expensive. Not startup-cute, not cheap SaaS blue, not cyberpunk, not old ERP.
Design language: clean grid, generous space, large type, few words per block, glass-like dark panels, fine lines, one strong visual per section.

### 13.2 Typography
| Role | Typeface | Use |
|---|---|---|
| Headlines | Space Grotesk Variable (self-hosted) | 500–600 weight, tight tracking (−0.02 to −0.035em) |
| Body and UI | Inter Variable (self-hosted) | 400–500, 1.6 line height |
| Labels and data | IBM Plex Mono 400/500 | Eyebrows, badges, identifiers, table headers; uppercase, 0.1–0.16em tracking |
| Arabic | IBM Plex Sans Arabic (in font stack) | Arabic pages |

### 13.3 Palette
| Token | Name | Hex | Role |
|---|---|---|---|
| `--obsidian` | Obsidian Navy | `#0A1020` | Main background |
| `--midnight` | Midnight Blue | `#11192E` | Alternate sections, panels |
| `--graphite` | Graphite Slate | `#1C2638` | Elevated shells |
| `--line` | | `#2C3A52` | Secondary-button borders |
| `--ice` | Ice White | `#F5F8FC` | Primary text; light sections (`.light`) |
| `--silver` | Soft Silver | `#A9B4C6` | Secondary text, metadata |
| `--platinum` | Platinum Mist | `#D8E1EC` | Fine lines, icon strokes, separators |
| `--cyan` | Quantum Cyan | `#39D6FF` | Main accent: primary CTA, active and hover states, glows |
| `--violet` | Signal Violet | `#6C63FF` | Post-quantum, cryptography and intelligence highlights |
| `--emerald` | Secure Emerald | `#1FD38A` | Verified / consistent / released states only |
| `--amber` | Alert Amber | `#FFB84D` | Warnings, TBD placeholders and badges |
| `--critical` | Critical Red | `#FF5E73` | Asset Integrity Exceptions only |

Gradients, used sparingly: **Quantum** `#39D6FF → #6C63FF` (post-quantum headline, logo core, icon strokes, AXIQOR highlight); **Deep trust** `#0A1020 → #11192E → #1C2638` (post-quantum section); **Assurance glow** `rgba(57,214,255,0.18)` behind the hero mesh and key diagrams.

Components: primary button cyan with navy text, pill shape, hover glow and a one-pass shimmer; secondary button transparent with `#2C3A52` border, cyan border on hover. Cards: `rgba(17,25,46,0.72)` glass, `1px rgba(169,180,198,0.12)` border, 20px radius, soft shadow. Section dividers: ultra-thin platinum gradient lines.

### 13.4 Imagery
- **Do:** original line-art and data visuals (built in), and commissioned photography of real infrastructure: tower lattices at dusk, substations, data-centre aisles, terminal baggage halls, hospital imaging suites, plant floors. Cool, desaturated grade; people only as operators at work, never posing.
- **Don't:** handshakes, stock smiling teams, glowing brains, padlocks, floating blockchain cubes, quantum "particles", competitor or customer logos without written approval.
- All third-party images must be licensed. Do not hotlink.

### 13.5 Motion principles
1. Motion is slow and structural: the hero mesh rotates once every 110–160 seconds; the hero grid drifts; the post-quantum glow pulses over 9 seconds; primary buttons shimmer once on hover.
2. State changes (consistent → exception) animate in 180–600 ms, ease-out `cubic-bezier(0.2, 0.7, 0.2, 1)`; reveal-on-scroll moves 12px at most.
3. `prefers-reduced-motion` stops all of it; content is fully visible without JavaScript.
4. No autoplay video, carousels, parallax, scroll-jacking or neon flicker.

### 13.6 Interactive Asset Truth component (built: `src/components/AssetTruth.astro`)
- Hexagon of six dimension nodes around a central Digital Asset Passport. Spokes show the relationship.
- ARIA tabs pattern: click or arrow keys select a dimension; panel shows the question, the evidence AXIQOR keeps, the families that serve it.
- "Show an exception" turns the selected spoke into a dashed exception line, the centre state to "5 / 6 consistent · 1 exception" and reveals the example exception.
- Without JavaScript: all six panels render as a readable list (good for SEO and accessibility).
- Data-driven from `src/data/dimensions.ts`.

### 13.7 Accessibility
WCAG 2.2 AA target: contrast-checked tokens, visible focus rings, skip link, landmarks, one h1 per page, labelled forms with error states, keyboard-operable menus and widgets, logical CSS properties for RTL.

### 13.8 Homepage wireframe (text)
```
┌──────────────────────────────────────────────────────────────────────┐
│ UTILITY: Asset Intelligence & Assurance for the Post-Quantum Era · links │
│ AXIQOR ⬡   Platform Industries Solutions Technology Trust …  (Request Demo) │
├──────────────────────────────────────────────────────────────────────┤
│ 1 HERO (obsidian, violet/cyan glow, drifting grid)                   │
│ • ENTERPRISE ASSET ASSURANCE FOR THE POST-QUANTUM ERA   ╭ mesh ─────╮ │
│ Secure the future of high-value assets.                 │ Passport  │ │
│ one-sentence sub                                        │ 6/6 ✓     │ │
│ (Request Enterprise Demo) (Explore Platform)            ╰───────────╯ │
├──────────────────────────────────────────────────────────────────────┤
│ 2 TRUST STRIP: PQ security architecture* · Cryptographic evidence ·  │
│   Enterprise reconciliation · Sensitive asset protection · Security  │
│   by architecture        (*subject to validation → Trust Center)     │
├──────────────────────────────────────────────────────────────────────┤
│ 3 WHY AXIQOR: 4 glass pillars (Intelligence, Financial Assurance,    │
│   Cryptographic Trust, Enterprise Governance)                        │
├──────────────────────────────────────────────────────────────────────┤
│ 4 PLATFORM: 7 module cards with status + "Explore the platform"      │
├──────────────────────────────────────────────────────────────────────┤
│ 5 HIGH-SECURITY ENVIRONMENTS: banking, telecom, government, energy   │
│   visuals + links to the other 3 sectors                             │
├──────────────────────────────────────────────────────────────────────┤
│ 6 POST-QUANTUM (deep-trust gradient): "Built for the post-quantum    │
│   security era." 3 cards (agility, evidence integrity, long-term     │
│   trust) + NIST ML-KEM/ML-DSA line, subject to validation            │
├──────────────────────────────────────────────────────────────────────┤
│ 7 ASSET TRUTH ARCHITECTURE: interactive hexagon + exception toggle   │
├──────────────────────────────────────────────────────────────────────┤
│ 8 KEEP YOUR ERP. ADD ASSURANCE: distinction strip                    │
├──────────────────────────────────────────────────────────────────────┤
│ 9 EVIDENCE: 4 proofs + collapsible "Evidence we will publish"        │
├──────────────────────────────────────────────────────────────────────┤
│ 10 CTA: "See the platform in action." Demo · Briefing · Expert       │
├──────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                               │
└──────────────────────────────────────────────────────────────────────┘
```

## Image system and editorial layout (visual quality correction, 2026-12-09)

- Photographic imagery only for marketing content, from the owner's library (`docs/image-manifest.json`). The earlier generated SVG illustrations were removed. SVG is reserved for the logo and functional diagrams.
- `src/components/Visual.astro` renders a named photo with responsive WebP variants and real dimensions, or a labelled "Image pending" slot with the correct ratio when the file is not yet supplied. See `public/images/README.md`.
- Homepage: full-bleed hero photograph with a compact Digital Asset Passport overlay (hidden below 1000px so it never covers the asset); editorial Why AXIQOR split; module explorer (tabs + large product photo); ice-white industry section with two large photographs and an image index; immersive post-quantum section with a subtle lattice pattern and five points; Asset Truth with a photographed asset at its centre; ERP (light) and Evidence (dark, statement + list).
- Corner radii 8px (controls) and 12px (media, cards). No glass blur, glow shadows or shimmer.
- Type: Space Grotesk headings, Inter body and labels, IBM Plex Mono only for identifiers (passport IDs, hashes, filenames). Labels are at least 0.8rem with modest tracking.
- Colour: Obsidian #0A1020, Midnight #11192E, Graphite #293442, Titanium #A5ADB8, Ice #F5F8FC; cyan and violet as accents only; emerald for verified, red for exceptions. Light sections use navy headings (#0A1020) and slate body (#3A4657). All text pairs measured at WCAG AA or better.
- Status badges stay on product pages; marketing sections link to the Trust Center. "Post-Quantum Ready Architecture" always appears with its validation note.
- Logo: three concepts in `brand/concepts/` (generated by `brand/make-logo-concepts.py`), awaiting the owner's choice. The site still uses the placeholder logo.

## Logo (approved 2026-12-09)

naela approved concept A, the AX monogram. `src/components/Logo.astro` draws it inline (colour follows `currentColor`, X slash in cyan, `mono` prop for one-colour use). Final files: `brand/final/` (lockup and mark; dark, light, mono black, mono white; SVG + transparent PNG). `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png` and `public/og/axiqor-default.png` are generated from it by `npm run make:og`. Concepts B and C remain in `brand/concepts/` for reference only.

## Public messaging rule (naela, 2026-12-09, supersedes earlier status-label rules)

The public website is premium enterprise marketing, not a development report. No status badges, status legend, `[STATUS: …]`, `[EVIDENCE: …]`, "TBD", "Forthcoming" or validation qualifiers in public output. Planned capabilities are described in design-oriented language ("designed to…"). Competitor platforms are not named unless an integration is documented. Implementation status stays in the internal `status` fields in `src/data/*.ts`, which are never rendered. `scripts/check-public-content.mjs` runs after every build and fails it if any of this reaches `dist/`.
