import type { Bullet, Status } from './types';

/**
 * The seven AXIQOR product families. One platform.
 * `status` is the family-level badge. Per-bullet `status` overrides it for that capability.
 * Guardrail: every AI, spatial, ERP and post-quantum claim carries a status.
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
  replaces: string;
  enables: string;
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
      { text: 'Visual equipment identification from field photographs.', status: 'TBD' },
      { text: 'Nameplate and label extraction into structured attributes: manufacturer, model, serial, rating.', status: 'TBD' },
      { text: 'Classification against your asset taxonomy, with confidence shown and human confirmation required.', status: 'TBD' },
      { text: 'Matching assistance between field evidence and existing register records.', status: 'TBD' },
      { text: 'Attribute enrichment with every change attributable and reversible.', status: 'TBD' },
    ],
    buyers: ['Asset management director', 'Internal audit', 'Finance operations'],
    replaces: 'Manual transcription of serials and nameplates. Classification by spreadsheet.',
    enables: 'Verification campaigns in which every identification carries photographic evidence and a named reviewer.',
    dimensions: ['visual', 'physical'],
    questions: [
      'Is the asset in the photograph the asset in the register?',
      'Which attributes were read by the model and which were confirmed by a person?',
    ],
    metaTitle: 'AXIQOR Intelligence | AI & Visual Asset Intelligence',
    metaDescription:
      'Visual equipment identification, nameplate extraction and classification with human confirmation. Every identification carries evidence.',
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
    replaces: 'Fragmented registers held across spreadsheets, ERP extracts and site lists.',
    enables: 'A single accountable record that finance, operations and audit all reference.',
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
      { text: 'Policy configuration by entity for IFRS-based reporting, including IAS 16 component requirements.', status: 'TBD' },
    ],
    buyers: ['CFO', 'Financial controller', 'Group reporting'],
    replaces: 'Off-system depreciation schedules and manual subledger-to-ledger reconciliations.',
    enables: 'Close cycles where fixed-asset balances arrive reconciled, with the calculation evidence attached.',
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
    replaces: 'Annual count-and-chase exercises reconciled in spreadsheets.',
    enables: 'Continuous, evidenced assurance over the fixed-asset balance.',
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
    category: 'Geospatial Asset Intelligence',
    status: 'TBD',
    promise: 'Know where every asset is, and what it depends on.',
    summary:
      'Location becomes evidence, not a free-text field. AXIQOR Spatial places assets on sites, buildings and floors, records their relationships and flags location exceptions.',
    bullets: [
      { text: 'Location intelligence across regions, sites, buildings, floors and rooms.', status: 'TBD' },
      { text: 'Facility mapping of assets against site and floor plans.', status: 'TBD' },
      { text: 'Spatial relationships: parent, child, co-located and dependent assets.', status: 'TBD' },
      { text: 'Location evidence captured with each verification event.', status: 'TBD' },
      { text: 'Digital twin foundations.', status: 'FORTHCOMING' },
    ],
    buyers: ['Infrastructure director', 'Facilities director', 'Operations director'],
    replaces: 'Location fields that are free text and rarely updated.',
    enables: 'Verification routes, coverage checks and location-based exceptions across distributed estates.',
    dimensions: ['spatial'],
    questions: ['Where was this asset last verified, and by whom?', 'Which sites have not been verified this period?'],
    metaTitle: 'AXIQOR Spatial | Geospatial Asset Intelligence',
    metaDescription:
      'Spatial Asset Intelligence: location, facility mapping and asset relationships for distributed infrastructure.',
    keywords: ['spatial asset intelligence', 'geospatial asset management', 'asset location', 'facility asset mapping', 'digital twin assets'],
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
      { text: 'Cryptographic agility: algorithms can be replaced without re-architecting stored records.', status: 'TBD' },
      { text: 'Post-quantum security architecture aligned to NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA), subject to validation.', status: 'TBD' },
    ],
    buyers: ['CISO', 'CIO', 'Chief risk officer', 'Head of internal audit'],
    replaces: 'Audit logs that privileged users can alter without trace.',
    enables: 'Evidence an auditor can verify without relying on AXIQOR’s word.',
    dimensions: ['cryptographic'],
    questions: ['Can we prove this record has not changed since it was written?', 'What is our path to post-quantum cryptography?'],
    metaTitle: 'AXIQOR Trust | Cryptographic & Post-Quantum Security',
    metaDescription:
      'Cryptographically Verifiable Evidence Chains, protected records and a post-quantum security architecture, subject to validation.',
    keywords: ['cryptographic audit trail', 'verifiable evidence chain', 'post-quantum security architecture', 'ML-KEM ML-DSA', 'crypto agility'],
  },
  {
    slug: 'connect',
    name: 'AXIQOR Connect',
    short: 'Connect',
    category: 'Enterprise Integration',
    status: 'TBD',
    promise: 'Add assurance to the systems you already run.',
    summary:
      'AXIQOR sits beside your ERP as the assurance layer, or runs as a standalone financial asset system. Connect handles data exchange, mapping and validation in both directions.',
    bullets: [
      { text: 'Enterprise Interoperability with ERP platforms such as SAP, Oracle and IFS. Connector availability per platform: [STATUS: TBD].', status: 'TBD' },
      { text: 'Enterprise APIs for asset, financial and evidence data.', status: 'TBD' },
      { text: 'Exchange with external financial, consolidation and procurement systems.', status: 'TBD' },
      { text: 'Hardware integration: label printers, scanners and mobile devices.', status: 'TBD' },
      { text: 'Import, mapping and validation of legacy registers during onboarding.', status: 'TBD' },
    ],
    buyers: ['CIO', 'Enterprise architect', 'ERP platform owner'],
    replaces: 'One-off extracts, manual uploads and unreconciled interfaces.',
    enables: 'AXIQOR as an assurance layer beside the ERP, with no change to the system of record.',
    dimensions: ['operational', 'financial'],
    questions: ['Do we have to replace our ERP? (No.)', 'Which system is the system of record for each field?'],
    metaTitle: 'AXIQOR Connect | Enterprise Integration & Interoperability',
    metaDescription:
      'Keep your ERP. Add assurance. ERP data exchange, enterprise APIs and hardware integration, each with published status.',
    keywords: ['ERP asset integration', 'SAP fixed asset integration', 'Oracle fixed assets integration', 'enterprise interoperability', 'asset API'],
  },
];

export const familyBySlug = (slug: string) => families.find((f) => f.slug === slug);
