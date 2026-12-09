/**
 * Homepage copy. Section order matches the homepage wireframe in docs/13-visual-ux.md.
 * Post-quantum wording rule: "Post-Quantum Ready Architecture" is approved for the hero category label only
 * (naela, 2026-12-09) and must always appear with categoryNote beside it. Elsewhere, describe an architecture
 * and a direction ("designed for the post-quantum era", "post-quantum security architecture, subject to validation").
 * Do not state that AXIQOR is post-quantum ready as a fact until validation evidence is published.
 */
export const home = {
  metaTitle: 'AXIQOR | Asset Intelligence & Assurance for the Post-Quantum Era',
  metaDescription:
    'AXIQOR unifies asset intelligence, financial assurance and cryptographic trust for high-value, sensitive enterprise assets and critical infrastructure.',
  hero: {
    eyebrow: 'Enterprise asset assurance for the post-quantum era',
    category: ['Post-Quantum Ready Architecture', 'Enterprise Asset Intelligence & Assurance'],
    categoryNote:
      'Post-Quantum Ready Architecture describes the design: cryptographic agility and a direction aligned to NIST FIPS 203 and FIPS 204. Implementation is subject to independent validation; current status is published in the Trust Center.',
    title: 'Secure the future of high-value assets.',
    sub: 'AXIQOR unifies asset intelligence, financial assurance and cryptographic trust for sensitive, high-value and mission-critical enterprise environments.',
    // Hero photograph. The directive's preferred concept (aerospace maintenance facility, aircraft, engineer
    // performing asset inspection) matches the defense hangar image. naela's manifest also supplies
    // hero/enterprise-asset-trust-hero (conceptual network illustration) as an alternative.
    image: { name: 'industries/defense-aircraft-asset-inspection', alt: 'Technician inspecting an open equipment compartment on a military aircraft inside a hangar.' },
    proofLine: 'Beyond Asset Management. Engineering Enterprise Trust.',
  },
  strip: [
    { label: 'Post-quantum security architecture', note: 'Subject to validation' },
    { label: 'Cryptographic evidence' },
    { label: 'Enterprise reconciliation' },
    { label: 'Sensitive asset protection' },
    { label: 'Security by architecture' },
  ],
  why: {
    eyebrow: 'Why AXIQOR',
    title: 'Where physical assets, financial control and cryptographic trust converge.',
    image: { name: 'platform/assurance-field-verification-kit', alt: 'Rugged tablet, handheld scanner, sealed transport case and industrial valve on a dark surface.' },
    pillars: [
      { title: 'Asset Intelligence', text: 'Every asset identified, located and described from evidence.', href: '/platform/intelligence/' },
      { title: 'Financial Assurance', text: 'Values you can reproduce, reconcile and defend.', href: '/solutions/financial-assurance/' },
      { title: 'Cryptographic Trust', text: 'Records whose integrity can be verified, not assumed.', href: '/platform/trust/' },
      { title: 'Enterprise Governance', text: 'Every asset has an owner. Every change has an approver.', href: '/solutions/asset-governance/' },
    ],
  },
  families: {
    eyebrow: 'Platform',
    title: 'Seven modules. One platform.',
    sub: 'One Digital Asset Passport, one evidence chain and one governance model beneath every module.',
    statusNote: 'Module availability and validation status are published in the Trust Center.',
    /** Module photographs from docs/image-manifest.json. intelligence is still to be supplied. */
    visuals: {
      intelligence: { name: 'platform/intelligence-visual-asset-inspection', alt: 'Machine-vision camera reading the identification nameplate of an industrial electric motor (illustrative nameplate).' },
      assets: { name: 'platform/assets-tagged-precision-components', alt: 'Machined actuator-like component, rugged electronic module, metal identification tag and fasteners on a dark surface.' },
      capital: { name: 'platform/capital-financial-ledger', alt: 'Open financial ledger, calculator, tablet displaying charts and compact server on a desk.' },
      assurance: { name: 'platform/assurance-field-verification-kit', alt: 'Rugged tablet, handheld scanner, sealed transport case and industrial valve on a dark surface.' },
      spatial: { name: 'platform/spatial-infrastructure-map', alt: 'Rugged tablet displaying an aerial map beside an industrial valve, binder and metal identification plate.' },
      trust: { name: 'platform/trust-enterprise-security-hardware', alt: 'Server chassis, expansion card, network transceiver and fiber-optic cable arranged on a dark surface.' },
      connect: { name: 'platform/connect-fiber-network-integration', alt: 'Network switch, open fiber distribution enclosure with yellow cables and a tagged compact device.' },
    } as Record<string, { name: string; alt: string }>,
  },
  environments: {
    eyebrow: 'High-security environments',
    title: 'Built for organizations that cannot afford uncertainty.',
    note: 'Sectors listed are the markets AXIQOR is built for. They do not indicate customers, sector accreditations or certifications.',
  },
  pq: {
    eyebrow: 'Post-quantum security architecture',
    title: 'Built for the Post-Quantum Era.',
    sub: 'Long-lived assets demand long-lived trust. AXIQOR is engineered to support cryptographic agility, verifiable asset evidence and the evolving security requirements of sensitive enterprise environments.',
    image: { name: 'security/post-quantum-cryptography', alt: 'Macro view of a processor package on a circuit board, with a faint geometric lattice drawn over the die. Editorial image, not AXIQOR hardware.' },
    imageNote: 'Editorial visual. Not AXIQOR hardware.',
    items: [
      { title: 'Cryptographic Agility', text: 'Designed so algorithms can be replaced as standards evolve, without re-architecting stored records.' },
      { title: 'Protected Evidence Integrity', text: 'Asset history is hash-linked and append-only, so an alteration is detectable.' },
      { title: 'Long-Term Record Trust', text: 'Asset records outlive the cryptography that protects them today. The architecture plans for that transition.' },
      { title: 'Sensitive Asset Governance', text: 'Custody, approvals and access for sensitive assets are recorded on the same evidence chain.' },
      { title: 'Standards-Based Architecture', text: 'Direction aligned to NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), rather than proprietary cryptography.' },
    ],
    standards: 'Direction aligned to NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA). Post-quantum security architecture, subject to validation. Validation results will be published in the Trust Center.',
  },
  truth: {
    eyebrow: 'The Asset Truth Architecture',
    title: 'An asset is not a database record.',
    sub: 'Six dimensions must agree. When one does not, AXIQOR raises an Asset Integrity Exception.',
  },
  erp: {
    eyebrow: 'Enterprise Interoperability',
    title: 'Keep your ERP. Add assurance.',
    sub: 'AXIQOR complements SAP, Oracle and IFS as the assurance layer, or runs standalone. Connector status per platform: [STATUS: TBD]',
    distinction: [
      { who: 'ERP platforms', sells: 'resource control' },
      { who: 'Asset management suites', sells: 'asset performance' },
      { who: 'Industrial operations suites', sells: 'operational performance' },
      { who: 'AXIQOR', sells: 'enterprise asset trust' },
    ],
  },
  evidence: {
    eyebrow: 'Evidence, not assertion',
    title: 'Every number can be checked.',
    items: [
      { title: 'Reproducible mathematics', text: 'Versioned methods, pinned inputs, result digests.' },
      { title: 'Fixed baselines', text: 'Counts verify against frozen register snapshots.' },
      { title: 'Verifiable history', text: 'Hash-linked events. Corrections appended, never overwritten.' },
      { title: 'Balanced postings', text: 'Every financial effect is an attributable journal.' },
    ],
    published: {
      title: 'Evidence we will publish',
      items: [
        'Independent penetration test summary. [EVIDENCE: TBD]',
        'Post-quantum implementation review. [EVIDENCE: TBD]',
        'ERP interoperability demonstrations. [EVIDENCE: TBD]',
        'Performance benchmarks. [EVIDENCE: TBD]',
        'Visual identification accuracy studies. [EVIDENCE: TBD]',
      ],
    },
  },
  finalCta: {
    title: 'See the platform in action.',
    sub: 'A strategic briefing on your highest-value assets: where records diverge, and how to prove them.',
  },
};
