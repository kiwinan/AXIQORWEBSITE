/** Technology page copy. */
export const technology = {
  metaTitle: 'Technology | Reconciliation Engine & Verifiable Evidence | AXIQOR',
  metaDescription:
    'How AXIQOR works: visual asset intelligence, a reproducible reconciliation and depreciation engine, spatial intelligence and verifiable evidence chains.',
  hero: {
    eyebrow: 'Technology',
    title: 'Four engines. One standard of evidence.',
    sub: 'AXIQOR combines visual intelligence, deterministic financial mathematics, spatial context and cryptographic integrity. Each produces evidence the others can check.',
  },
  layers: [
    {
      id: 'visual',
      name: 'Visual Asset Intelligence',
      status: 'TBD' as const,
      lead: 'Identity from evidence, confirmed by people.',
      text: 'Models read photographs and nameplates, propose identity and attributes, and show confidence. A reviewer confirms. The photograph, the model output and the confirmation are all retained.',
      points: [
        'Nameplate and label extraction to structured fields.',
        'Classification against the customer’s taxonomy.',
        'Match suggestions against existing passports, with confidence.',
        'Human confirmation required before any record changes.',
        'Model version recorded with every suggestion.',
      ],
      note: 'Accuracy figures will be published only from documented studies. [EVIDENCE: TBD]',
    },
    {
      id: 'math',
      name: 'Mathematical Reconciliation Engine',
      status: 'TBD' as const,
      lead: 'Deterministic. Versioned. Reproducible.',
      text: 'Financial calculations are deterministic functions of their inputs. Methods are versioned. Inputs are pinned at run time. Each run emits a result digest, a fingerprint of its output. Re-running with the same method version and inputs must produce the same digest.',
      points: [
        'Versioned depreciation methods: a change creates a new version, never an edit.',
        'Pinned inputs: cost, dates, lives, residuals and policy are fixed for each run.',
        'Result digests: a cryptographic fingerprint of every calculation result.',
        'Balanced postings: every financial effect is a double-entry journal.',
        'Reconciliation rules that match physical evidence to financial records and classify differences.',
      ],
      note: '',
    },
    {
      id: 'spatial',
      name: 'Spatial Asset Intelligence',
      status: 'TBD' as const,
      lead: 'Location as evidence, not a text field.',
      text: 'Assets are placed in a spatial hierarchy of region, site, building, floor and room. Verification events capture location. Relationships between assets are recorded explicitly.',
      points: [
        'Spatial hierarchy aligned to the customer’s estate.',
        'Location captured at verification time.',
        'Parent, child, co-located and dependent relationships.',
        'Coverage views by site and region.',
        'Digital twin foundations. [STATUS: FORTHCOMING]',
      ],
      note: '',
    },
    {
      id: 'crypto',
      name: 'Cryptographic Evidence',
      status: 'TBD' as const,
      lead: 'Integrity you can verify independently.',
      text: 'Each asset event is written to an append-only evidence chain. Every entry includes the hash of the entry before it, so any alteration breaks the chain. Periodic checkpoints can be verified independently and, optionally, anchored externally. This is a hash-linked evidence chain. It is not a blockchain and does not depend on one.',
      points: [
        'Append-only: corrections are new entries that reference the original.',
        'Hash-linked entries: changing any past entry breaks every later link.',
        'Independent checkpoint verification.',
        'Optional external anchoring of checkpoints. [STATUS: TBD]',
        'Cryptographic agility and a post-quantum security architecture aligned to NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), subject to validation.',
      ],
      note: '',
    },
  ],
  diagram: {
    title: 'Reference architecture',
    description:
      'Four horizontal layers. At the bottom, Sources: ERP platforms, enterprise asset management, field capture (mobile, scanners, cameras) and spatial data, connected through AXIQOR Connect. Above them, the Engines: Visual Intelligence, the Mathematical Reconciliation Engine and Spatial Intelligence, each writing to the Digital Asset Passport. Above that, the Evidence layer: the hash-linked evidence chain with checkpoints, cutting across every engine. At the top, Outcomes: reconciled registers, Asset Integrity Exceptions and verifiable evidence packages delivered to finance, operations, audit and risk. A vertical band on the right, Governance, spans all layers: identity, roles, separation of duties and approvals.',
  },
  demo: {
    title: 'Try it: how a hash-linked evidence chain detects change',
    sub: 'An illustration of the principle, running in your browser with SHA-256. It is not AXIQOR product code.',
  },
};
