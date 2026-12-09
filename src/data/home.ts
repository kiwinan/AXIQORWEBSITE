/**
 * Homepage copy. Section order matches the homepage wireframe in docs/13-visual-ux.md.
 * Commercial messaging override (naela, 2026-12-09): no public status or validation language.
 * Post-quantum: "Post-Quantum Ready" wording is approved. Never say "quantum-proof" or claim certification.
 * The precise scope of implemented cryptography lives in the Trust Center.
 */
export const home = {
  metaTitle: 'AXIQOR | Asset Intelligence & Assurance for the Post-Quantum Era',
  metaDescription:
    'AXIQOR unifies asset intelligence, financial assurance and cryptographic trust for high-value, sensitive enterprise assets and critical infrastructure.',
  hero: {
    eyebrow: 'Enterprise asset assurance for the post-quantum era',
    category: ['Post-Quantum Ready', 'Enterprise Asset Intelligence & Assurance'],
    categoryNote:
      'Post-Quantum Ready Architecture built around NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA). Cryptographic standards are detailed in the Trust Center.',
    title: 'Secure the future of high-value assets.',
    sub: 'AXIQOR unifies artificial intelligence, interactive spatial digital twins, financial intelligence and cryptographic trust for sensitive, high-value and mission-critical enterprise assets.',
    // Hero photograph. The directive's preferred concept (aerospace maintenance facility, aircraft, engineer
    // performing asset inspection) matches the defense hangar image. naela's manifest also supplies
    // hero/enterprise-asset-trust-hero (conceptual network illustration) as an alternative.
    image: { name: 'industries/defense-aircraft-asset-inspection', alt: 'Technician inspecting an open equipment compartment on a military aircraft inside a hangar.' },
    proofLine: 'Beyond Asset Management. Engineering Enterprise Trust.',
  },
  strip: [
    { label: 'Post-Quantum Ready Architecture' },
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
  flagship: {
    eyebrow: 'Flagship technologies',
    title: 'Four Technologies. One Enterprise Platform.',
    sub: 'From individual equipment to entire enterprise facilities, AXIQOR connects physical infrastructure with digital identity, financial records, spatial intelligence and verifiable evidence.',
    items: [
      { n: '01', title: 'Post-Quantum Security', text: 'Cryptographic trust for sensitive enterprise assets.', href: '/platform/trust/', image: { name: 'flagship/post-quantum-processor-lattice', alt: 'Conceptual close-up of a titanium-framed processor on a circuit board, with a cyan mathematical lattice across the die. Editorial image, not AXIQOR hardware.' } },
      { n: '02', title: 'Artificial Intelligence', text: 'Intelligent asset identification and evidence analysis.', href: '/platform/intelligence/', image: { name: 'flagship/ai-machine-vision-nameplate', alt: 'Machine-vision camera inspecting the nameplate of an industrial induction motor, with cyan detection corners framing the plate (illustrative nameplate).' } },
      { n: '03', title: 'Spatial Digital Twins', text: 'Interactive, asset-linked digital environments.', href: '/solutions/digital-twin/', shot: 'building' },
      { n: '04', title: 'Financial & Mathematical Intelligence', text: 'Reproducible financial calculations and enterprise reconciliation.', href: '/platform/capital/', image: { name: 'flagship/financial-analytics-workstation', alt: 'Enterprise workstation displaying asset valuation charts, depreciation curves and reconciliation tables, beside a tagged industrial component.' } },
    ],
  },
  families: {
    eyebrow: 'Platform',
    title: 'Seven modules. One platform.',
    sub: 'One Digital Asset Passport, one evidence chain and one governance model beneath every module.',
    statusNote: 'Every module shares one Digital Asset Passport, one evidence chain and one governance model.',
    /** Module photographs from docs/image-manifest.json. */
    visuals: {
      intelligence: { name: 'flagship/ai-machine-vision-nameplate', alt: 'Machine-vision camera inspecting the nameplate of an industrial induction motor, with cyan detection corners framing the plate (illustrative nameplate).' },
      assets: { name: 'platform/assets-tagged-precision-components', alt: 'Machined actuator-like component, rugged electronic module, metal identification tag and fasteners on a dark surface.' },
      capital: { name: 'flagship/financial-analytics-workstation', alt: 'Enterprise workstation displaying asset valuation charts, depreciation curves and reconciliation tables, beside a tagged industrial component.' },
      assurance: { name: 'platform/assurance-field-verification-kit', alt: 'Rugged tablet, handheld scanner, sealed transport case and industrial valve on a dark surface.' },
      spatial: { name: 'flagship/digital-twin-building-cutaway', alt: 'Conceptual cutaway of a multi-storey building showing offices, a server room and a pump plant, with location markers on individual assets. Marketing illustration, not a product screenshot.' },
      trust: { name: 'platform/trust-enterprise-security-hardware', alt: 'Server chassis, expansion card, network transceiver and fiber-optic cable arranged on a dark surface.' },
      connect: { name: 'platform/connect-fiber-network-integration', alt: 'Network switch, open fiber distribution enclosure with yellow cables and a tagged compact device.' },
    } as Record<string, { name: string; alt: string }>,
  },
  environments: {
    eyebrow: 'High-security environments',
    title: 'Built for organizations that cannot afford uncertainty.',
    note: '',
  },
  pq: {
    eyebrow: 'Post-Quantum Ready Architecture',
    title: 'Post-Quantum Ready by Design.',
    sub: 'Long-Lived Assets. Long-Lived Trust. AXIQOR brings together cryptographic agility, verifiable asset evidence and security-focused architecture for enterprises managing sensitive and mission-critical assets.',
    image: { name: 'flagship/post-quantum-processor-lattice', alt: 'Conceptual close-up of a titanium-framed processor on a circuit board, with a cyan mathematical lattice across the die. Editorial image, not AXIQOR hardware.' },
    imageNote: '',
    items: [
      { title: 'Cryptographic Agility', text: 'Designed so algorithms can be replaced as standards evolve, without re-architecting stored records.' },
      { title: 'Protected Evidence Integrity', text: 'Asset history is hash-linked and append-only, so an alteration is detectable.' },
      { title: 'Long-Term Record Trust', text: 'Asset records outlive the cryptography that protects them today. The architecture plans for that transition.' },
      { title: 'Sensitive Asset Governance', text: 'Custody, approvals and access for sensitive assets are recorded on the same evidence chain.' },
      { title: 'Standards-Based Architecture', text: 'Built around NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), not proprietary cryptography.' },
    ],
    standards: 'Engineered for the Post-Quantum Era: cryptographic agility, protected asset evidence and a standards-based security architecture built around NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA).',
  },
  truth: {
    eyebrow: 'The Asset Truth Architecture',
    title: 'An asset is not a database record.',
    sub: 'Six dimensions must agree. When one does not, AXIQOR raises an Asset Integrity Exception.',
  },
  erp: {
    eyebrow: 'Enterprise Interoperability',
    title: 'Intelligence Across Your Enterprise Ecosystem.',
    sub: 'Unify asset intelligence across your enterprise ecosystem. AXIQOR is designed to complement existing ERP, financial, operational and asset management environments through structured enterprise integration.',
    points: [
      { title: 'ERP and finance', text: 'Structured exchange with the general ledger, fixed-asset and procurement systems.' },
      { title: 'Asset and operations', text: 'Maintenance, inventory and operational data reconciled to the register.' },
      { title: 'Field capture', text: 'Mobile devices, scanners, cameras and label printers.' },
      { title: 'Enterprise APIs', text: 'Asset, financial and evidence data available to the wider enterprise.' },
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
      title: 'Technical Documentation',
      items: [
        'Security architecture overview',
        'Cryptographic standards and Post-Quantum Ready Architecture',
        'Deployment and data residency options',
        'Enterprise integration architecture',
        'Visual asset intelligence and governed verification',
      ],
      note: 'Available to qualified organizations through the enterprise technical briefing.',
    },
  },
  finalCta: {
    title: 'See the platform in action.',
    sub: 'A strategic briefing on your highest-value assets: where records diverge, and how to prove them.',
  },
};
