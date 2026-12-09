import type { Bullet, Status } from './types';

/**
 * The seven AXIQOR modules. One platform.
 * `status` fields are INTERNAL engineering records (naela, 2026-12-09). They are never rendered on the
 * public website. Public copy states implemented capabilities directly and describes the rest in
 * design-oriented language ("designed to...").
 */
export type Family = {
  slug: string;
  name: string;
  short: string;
  category: string;
  status: Status;
  promise: string;
  summary: string;
  bullets: Bullet[];
  buyers: string[];
  /** Public label: Operational advantage. */
  replaces: string;
  /** Public label: Enterprise value. */
  enables: string;
  /** Enterprise benefits shown on the platform overview. */
  benefits: string[];
  dimensions: string[]; // Asset Truth dimension ids
  questions: string[]; // questions this family answers for a buyer
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};

export const families: Family[] = [
  {
    slug: 'intelligence',
    name: 'AXIQOR Intelligence',
    short: 'Intelligence',
    category: 'AI & Visual Asset Intelligence',
    status: 'TBD',
    promise: 'Establish asset identity from visual evidence, not manual transcription.',
    summary:
      'Field teams photograph equipment. AXIQOR Intelligence reads what it sees, proposes an identity and attaches the evidence. A named reviewer confirms. Nothing enters the register on model output alone.',
    bullets: [
      { text: 'AI-driven visual asset intelligence designed to establish equipment identity from photographic evidence.', status: 'TBD' },
      { text: 'Nameplate and label extraction into structured attributes: manufacturer, model, serial and rating.', status: 'TBD' },
      { text: 'Classification against your own asset taxonomy, with confidence shown and confirmation by a named reviewer.', status: 'TBD' },
      { text: 'Intelligent matching between field evidence and existing register records.', status: 'TBD' },
      { text: 'Attribute enrichment in which every change is attributable and reversible.', status: 'TBD' },
    ],
    buyers: ['Asset management director', 'Internal audit', 'Finance operations'],
    replaces: 'Field teams capture evidence once. Serials, models and ratings flow into the register without manual transcription.',
    enables: 'Intelligent identification with human oversight and traceable verification, at the scale of the whole estate.',
    benefits: ['Faster, more consistent asset identification', 'Photographic evidence behind every record', 'Governed decisions, confirmed by people'],
    dimensions: ['visual', 'physical'],
    questions: [
      'Is the asset in the photograph the asset in the register?',
      'Which attributes were read by the model and which were confirmed by a person?',
    ],
    metaTitle: 'AXIQOR Intelligence | AI & Visual Asset Intelligence',
    metaDescription:
      'AI-driven visual asset intelligence: equipment identification, nameplate extraction and classification with human oversight and traceable evidence.',
    keywords: ['visual asset intelligence', 'nameplate extraction', 'AI asset identification', 'asset data enrichment', 'equipment recognition'],
  },
  {
    slug: 'assets',
    name: 'AXIQOR Assets',
    short: 'Assets',
    category: 'Enterprise Fixed Asset Management',
    status: 'TBD',
    promise: 'One governed Digital Asset Passport for every asset you own.',
    summary:
      'Every asset gets a Digital Asset Passport: identity, attributes, custody, location and history in one controlled record. Finance, operations and audit work from the same passport.',
    bullets: [
      { text: 'Digital Asset Passports that hold identity, attributes, custody and full lifecycle history.' },
      { text: 'Enterprise asset registers across legal entities, sites and cost centres.' },
      { text: 'Tagging and labelling for serialized and quantity-based assets.' },
      { text: 'Custody, transfers and assignments under approval controls and separation of duties.' },
      { text: 'Physical inventory against frozen register snapshots, so counts compare to a fixed baseline.' },
    ],
    buyers: ['Asset management director', 'Financial controller', 'Operations director'],
    replaces: 'One governed register across entities, sites and cost centres, in place of fragmented lists and extracts.',
    enables: 'A single accountable record that finance, operations and audit all reference.',
    benefits: ['A Digital Asset Passport for every asset', 'Controlled custody and transfers', 'Inventory against a fixed baseline'],
    dimensions: ['physical', 'operational'],
    questions: ['How many assets do we own, and who is accountable for each?', 'What changed, when, and who approved it?'],
    metaTitle: 'AXIQOR Assets | Enterprise Fixed Asset Management',
    metaDescription:
      'Digital Asset Passports, enterprise registers, tagging, custody and physical inventory under governed controls.',
    keywords: ['enterprise fixed asset management', 'digital asset passport', 'fixed asset register', 'asset tagging', 'physical inventory'],
  },
  {
    slug: 'capital',
    name: 'AXIQOR Capital',
    short: 'Capital',
    category: 'Financial Asset Intelligence',
    status: 'TBD',
    promise: 'Fixed-asset accounting you can re-run, reconcile and defend.',
    summary:
      'A controlled fixed-asset subledger. Depreciation is versioned and reproducible: the same pinned inputs return the same result, and a digest proves it. Every posting balances.',
    bullets: [
      { text: 'Controlled fixed-asset subledger with balanced journal postings.' },
      { text: 'Depreciation engine with versioned methods, pinned inputs and result digests.' },
      { text: 'Component accounting for assets whose parts have different useful lives.' },
      { text: 'Capitalization policies, impairment and derecognition workflows with approvals.' },
      { text: 'Policy configuration by entity, designed for IFRS-based reporting including IAS 16 component requirements.', status: 'TBD' },
    ],
    buyers: ['CFO', 'Financial controller', 'Group reporting'],
    replaces: 'Depreciation runs inside change control, and the subledger reconciles to the general ledger line by line.',
    enables: 'Close cycles where fixed-asset balances arrive reconciled, with the calculation evidence attached.',
    benefits: ['Reproducible depreciation', 'Balanced, attributable postings', 'A defensible fixed-asset balance'],
    dimensions: ['financial'],
    questions: ['Can we reproduce last year’s depreciation exactly?', 'Does the subledger agree to the general ledger, line by line?'],
    metaTitle: 'AXIQOR Capital | Financial Asset Intelligence',
    metaDescription:
      'Fixed-asset subledger, reproducible depreciation, component accounting, impairment and derecognition under control.',
    keywords: ['financial asset intelligence', 'fixed asset subledger', 'depreciation engine', 'component accounting', 'IAS 16 compliance software', 'asset impairment'],
  },
  {
    slug: 'assurance',
    name: 'AXIQOR Assurance',
    short: 'Assurance',
    category: 'Enterprise Reconciliation & Verification',
    status: 'TBD',
    promise: 'Prove that what you own matches what you report.',
    summary:
      'AXIQOR Assurance reconciles the physical estate with the financial register. Differences become Asset Integrity Exceptions with owners, deadlines and evidence. Results are packaged for auditors.',
    bullets: [
      { text: 'Physical-to-financial reconciliation at asset and component level.' },
      { text: 'Detection of Asset Integrity Exceptions: missing, unrecorded, duplicated, misvalued and mislocated assets.' },
      { text: 'Verification campaigns with defined scope, assignments and progress controls.' },
      { text: 'Exception management with ownership, resolution evidence and approval.' },
      { text: 'Verifiable evidence packages that auditors can check independently.' },
    ],
    buyers: ['CFO', 'Chief risk officer', 'Head of internal audit', 'External auditors'],
    replaces: 'Continuous, governed reconciliation in place of annual count-and-chase exercises.',
    enables: 'Evidenced assurance over the fixed-asset balance, ready for the auditor.',
    benefits: ['Every difference owned and resolved', 'Value at risk always visible', 'Evidence packages auditors can verify'],
    dimensions: ['physical', 'financial', 'cryptographic'],
    questions: ['Which recorded assets could not be found, and what are they worth?', 'Which found assets are not recorded at all?'],
    metaTitle: 'AXIQOR Assurance | Enterprise Reconciliation & Verification',
    metaDescription:
      'Reconcile physical assets with financial records. Detect Asset Integrity Exceptions and issue verifiable evidence packages.',
    keywords: ['fixed asset reconciliation', 'physical asset verification', 'asset audit software', 'asset integrity exceptions', 'physical to financial reconciliation'],
  },
  {
    slug: 'spatial',
    name: 'AXIQOR Spatial',
    short: 'Spatial',
    category: 'Spatial Intelligence & Digital Twin Technology',
    status: 'TBD',
    promise: 'Your Physical Enterprise. Digitally Reconstructed.',
    summary:
      'AXIQOR Spatial connects buildings, facilities and physical assets within interactive digital environments, bringing spatial intelligence, asset identity and enterprise governance into a unified platform.',
    bullets: [
      { text: 'Interactive 2D Floor Plan Studio with governed asset placement.', status: 'TBD' },
      { text: 'Multi-storey 3D digital twins, generated automatically from 2D floor plans.', status: 'TBD' },
      { text: 'Exploded, isolated, cutaway, walkthrough, orthographic and directional views.', status: 'TBD' },
      { text: 'Asset selection in the twin, with direct navigation to the Digital Asset Passport.', status: 'TBD' },
      { text: 'Location discrepancy and unplaced-asset detection.', status: 'TBD' },
      { text: 'BIM/IFC building model import and rendering.', status: 'TBD' },
      { text: 'Spatial onboarding that guides each facility into the model.', status: 'TBD' },
    ],
    buyers: ['Infrastructure director', 'Facilities director', 'Operations director'],
    replaces: 'Buildings, floors and equipment become an interactive, asset-linked digital environment instead of static drawings and free-text locations.',
    enables: 'Navigate from an entire facility to a single asset and its verified record, with location exceptions raised and governed.',
    benefits: ['Interactive 2D and 3D digital twins', 'Every asset placed and linked to its passport', 'Location integrity across every facility'],
    dimensions: ['spatial'],
    questions: ['Where exactly is this asset, on which floor and in which room?', 'Which assets have not been placed, or are not where the record says?'],
    metaTitle: 'AXIQOR Spatial | Spatial Intelligence & Digital Twin',
    metaDescription:
      'Interactive 2D floor plans, multi-storey 3D digital twins and BIM/IFC models, with every asset linked to its Digital Asset Passport.',
    keywords: ['enterprise digital twin', 'spatial asset intelligence', 'facility digital twin', 'BIM IFC asset management', '3D building asset mapping', 'floor plan asset management'],
  },
  {
    slug: 'trust',
    name: 'AXIQOR Trust',
    short: 'Trust',
    category: 'Cryptographic & Post-Quantum Security',
    status: 'TBD',
    promise: 'Records whose integrity can be verified, not assumed.',
    summary:
      'Every asset event is written to a Cryptographically Verifiable Evidence Chain. Corrections are appended, never overwritten. Integrity can be checked independently. The cryptography is designed to be replaced as standards move.',
    bullets: [
      { text: 'Cryptographically Verifiable Evidence Chain over asset events: each entry is hash-linked to the one before it.' },
      { text: 'Independent checkpoint verification, with optional external anchoring of checkpoints.' },
      { text: 'Protected historical records: corrections are appended, never overwritten.' },
      { text: 'Cryptographic agility: designed so algorithms can be replaced without re-architecting stored records.', status: 'TBD' },
      { text: 'Post-Quantum Ready Architecture built around NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA).', status: 'TBD' },
    ],
    buyers: ['CISO', 'CIO', 'Chief risk officer', 'Head of internal audit'],
    replaces: 'Asset history that even privileged users cannot alter without detection.',
    enables: 'Evidence an auditor can verify independently.',
    benefits: ['Tamper-evident asset history', 'Independent integrity verification', 'Engineered for the post-quantum era'],
    dimensions: ['cryptographic'],
    questions: ['Can we prove this record has not changed since it was written?', 'Will our asset records stay trustworthy as cryptography evolves?'],
    metaTitle: 'AXIQOR Trust | Cryptographic & Post-Quantum Security',
    metaDescription:
      'Cryptographically Verifiable Evidence Chains, protected records and a Post-Quantum Ready Architecture built around NIST FIPS 203 and FIPS 204.',
    keywords: ['cryptographic audit trail', 'verifiable evidence chain', 'post-quantum ready architecture', 'ML-KEM ML-DSA', 'crypto agility'],
  },
  {
    slug: 'connect',
    name: 'AXIQOR Connect',
    short: 'Connect',
    category: 'Enterprise Integration',
    status: 'TBD',
    promise: 'Intelligence across your enterprise ecosystem.',
    summary:
      'Unify asset intelligence across your enterprise ecosystem. AXIQOR is designed to complement existing ERP, financial, operational and asset management environments through structured enterprise integration, or to run as a standalone financial asset system.',
    bullets: [
      { text: 'Structured enterprise integration with ERP, financial and asset management environments.', status: 'TBD' },
      { text: 'Enterprise APIs for asset, financial and evidence data.', status: 'TBD' },
      { text: 'Exchange with financial, consolidation and procurement systems.', status: 'TBD' },
      { text: 'Hardware integration with label printers, scanners and mobile devices.', status: 'TBD' },
      { text: 'Import, mapping and validation of legacy registers during onboarding.', status: 'TBD' },
    ],
    buyers: ['CIO', 'Enterprise architect', 'ERP platform owner'],
    replaces: 'Governed, validated data exchange in place of one-off extracts and manual uploads.',
    enables: 'An assurance layer across the enterprise, with no change to the system of record.',
    benefits: ['Enterprise interoperability', 'Validated data in both directions', 'No replacement of existing systems'],
    dimensions: ['operational', 'financial'],
    questions: ['Can we add assurance without replacing the systems we already run?', 'Which system is the system of record for each field?'],
    metaTitle: 'AXIQOR Connect | Enterprise Integration & Interoperability',
    metaDescription:
      'Intelligence across your enterprise ecosystem: structured ERP and financial integration, enterprise APIs and hardware integration.',
    keywords: ['ERP asset integration', 'fixed asset system integration', 'asset data integration', 'enterprise interoperability', 'asset API'],
  },
];

export const familyBySlug = (slug: string) => families.find((f) => f.slug === slug);
