# AXIQOR image library

Photographic marketing images only. Filenames and alt text follow `docs/image-manifest.json`
(supplied by the AXIQOR owner). The `Visual` component (src/components/Visual.astro) loads `<name>.webp`
plus responsive `-640w` / `-1280w` variants, and declares real dimensions.

If a file is missing, the site shows a labelled, correctly proportioned "Image pending" slot. It never
substitutes another image. To fill a slot:

1. Save the approved image as WebP (or JPG/PNG) with the exact name shown in the slot.
2. Run `npm run images:optimize` to create the responsive variants.
3. Run `npm run build`.

Still to supply:
- industries/space-satellite-ground-station.webp (16:9), not in the manifest: only if the deferred Space page returns

Added 2026-12-09 (naela): oil-gas-refinery, manufacturing-robotics, healthcare-medical-imaging,
transportation-container-port, renewable-energy-solar-farm (now the Energy & Utilities image),
platform/intelligence-visual-asset-inspection (nameplate text is illustrative), security/post-quantum-cryptography.
These are AI-generated illustrative images, supplied as 1448x1086 (4:3).

Provisional, with replacements requested (switch `image` to `imageReplacement` in src/data/industries.ts):
- industries/telecom-network-cabinet.webp → industries/telecom-tower-field-infrastructure.webp
- industries/airport-baggage-and-ground-equipment.webp → industries/airport-terminal-ground-operations.webp
- Energy now uses industries/renewable-energy-solar-farm.webp; industries/energy-power-substation.webp is an optional future alternative (utility-electrical-component.webp is unused)

Also supplied but not placed: hero/enterprise-asset-trust-hero.webp (conceptual network illustration),
kept as an alternative hero. Do not hotlink third-party images. Industry images are illustrative of target
markets and must not imply customers or accreditation.
