/**
 * Solutions pages: business challenges → the AXIQOR approach → operational advantages →
 * evidence-driven assurance → connected platform intelligence → strategic value → CTA.
 * Never publish ROI percentages, accuracy figures or customer metrics without documented evidence.
 */
export type Solution = {
  slug: string;
  name: string;
  navDesc: string;
  heroTitle: string;
  heroSub: string;
  problem: { title: string; text: string; points: string[] };
  approach: { step: string; text: string }[];
  outcomes: string[];
  /** Evidence-Driven Assurance: how the solution produces evidence (qualitative, no metrics). */
  proof: string[];
  /** Strategic value statement. */
  strategic: string;
  image: { name: string; alt: string };
  families: string[];
  buyers: string[];
  cta: 'demo' | 'expert' | 'briefing';
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};

export const solutions: Solution[] = [
  {
    // Rendered by its own page, src/pages/solutions/digital-twin.astro (copy in src/data/digitalTwin.ts).
    // This entry feeds navigation, the solutions index and cross-links.
    slug: 'digital-twin',
    name: 'Enterprise Digital Twin',
    navDesc: 'Spatial Intelligence & Digital Twin',
    heroTitle: 'From Physical Infrastructure to Intelligent Digital Environments.',
    heroSub: 'Interactive, asset-linked digital twins of buildings and facilities.',
    problem: { title: '', text: '', points: [] },
    approach: [],
    outcomes: [],
    proof: [],
    strategic: '',
    image: { name: 'flagship/digital-twin-building-cutaway', alt: 'Conceptual cutaway of a multi-storey building showing offices, a server room and a pump plant, with location markers on individual assets. Marketing illustration, not a product screenshot.' },
    families: ['spatial', 'assets', 'assurance'],
    buyers: ['Facilities director', 'Infrastructure director', 'Operations director'],
    cta: 'demo',
    metaTitle: 'Enterprise Digital Twin & Spatial Asset Intelligence | AXIQOR',
    metaDescription: 'Interactive 2D floor plans, multi-storey 3D digital twins and BIM/IFC models, with every physical asset linked to its Digital Asset Passport.',
    keywords: ['enterprise digital twin', 'facility digital twin', 'spatial asset management', 'BIM asset management', '3D asset visualization'],
  },
  {
    slug: 'financial-assurance',
    name: 'Financial Assurance',
    navDesc: 'Subledger, depreciation and close you can defend',
    heroTitle: 'Fixed-asset numbers you can reproduce on demand.',
    heroSub:
      'Depreciation, capitalization and impairment calculated under control, versioned and provable. The close arrives reconciled.',
    problem: {
      title: 'The fixed-asset balance is often the least reproducible number in the close.',
      text: 'Schedules live in spreadsheets. Methods change without a record. When the auditor asks how last year’s charge was calculated, the answer is a reconstruction.',
      points: [
        'Depreciation calculated off-system, outside change control.',
        'Subledger and general ledger reconciled manually each period.',
        'Component, impairment and derecognition decisions without linked evidence.',
      ],
    },
    approach: [
      { step: 'Control the subledger', text: 'Every posting is balanced and attributable. No direct edits to history.' },
      { step: 'Version the mathematics', text: 'Depreciation methods are versioned. Inputs are pinned. Each run produces a result digest.' },
      { step: 'Reconcile to the ledger', text: 'Subledger balances reconcile to the general ledger, with differences raised as exceptions.' },
      { step: 'Attach the evidence', text: 'Capitalization, impairment and derecognition decisions carry approvals and supporting documents.' },
    ],
    outcomes: [
      'Any historical depreciation run can be reproduced exactly from its pinned inputs.',
      'Fixed-asset balances arrive at close already reconciled.',
      'Audit queries answered from the system, not from reconstruction.',
    ],
    proof: [
      'Every depreciation run carries a result digest, so any figure can be recomputed and compared.',
      'Every posting is balanced, attributable and linked to the decision that caused it.',
      'Capitalization, impairment and derecognition decisions retain their approvals and documents.',
    ],
    strategic: 'Finance leaders can stand behind the fixed-asset balance with the same confidence as cash, because every number can be reproduced from its inputs.',
    image: { name: 'flagship/financial-analytics-workstation', alt: 'Enterprise workstation displaying asset valuation charts, depreciation curves and reconciliation tables, beside a tagged industrial component.' },
    families: ['capital', 'assurance', 'connect'],
    buyers: ['CFO', 'Financial controller', 'Group reporting'],
    cta: 'demo',
    metaTitle: 'Financial Assurance & Reproducible Depreciation | AXIQOR',
    metaDescription:
      'Controlled fixed-asset subledger with versioned, reproducible depreciation and reconciled close. Evidence for every number.',
    keywords: ['fixed asset accounting control', 'reproducible depreciation', 'fixed asset subledger reconciliation', 'fixed asset close process'],
  },
  {
    slug: 'physical-verification',
    name: 'Physical Verification',
    navDesc: 'Physical Asset Assurance across every site',
    heroTitle: 'Physical Asset Assurance. Evidence for every asset counted.',
    heroSub:
      'Plan, run and close verification campaigns across distributed sites. Every confirmation carries identity, location and visual evidence.',
    problem: {
      title: 'A count proves little without evidence of what was counted.',
      text: 'Annual counts produce ticked lists. They rarely show which asset was seen, where, by whom, or how its identity was established.',
      points: [
        'Counts compared to a register that changed while the count was running.',
        'No photographic or location evidence behind each confirmation.',
        'Coverage gaps across remote and high-risk sites.',
      ],
    },
    approach: [
      { step: 'Freeze the baseline', text: 'Each campaign verifies against a frozen register snapshot.' },
      { step: 'Assign and route', text: 'Scope by site, class or risk. Assign teams. Track coverage live.' },
      { step: 'Capture evidence', text: 'Scans, photographs, nameplate reads and location for each asset.' },
      { step: 'Raise exceptions', text: 'Not found, not recorded, wrong location, wrong identity. Each with an owner.' },
    ],
    outcomes: [
      'Verification results tied to a fixed baseline.',
      'Photographic and location evidence for every confirmed asset.',
      'Coverage you can report by site, class and value.',
    ],
    proof: [
      'Each confirmation records who verified the asset, where, when and how its identity was established.',
      'Photographs, scans and nameplate reads are retained with the verification event.',
      'Results are tied to a frozen baseline, so the count can be re-examined at any time.',
    ],
    strategic: 'Physical existence becomes a provable fact rather than an annual assumption, across every site in the estate.',
    image: { name: 'platform/assurance-field-verification-kit', alt: 'Rugged tablet, handheld scanner, sealed transport case and industrial valve on a dark surface.' },
    families: ['assets', 'intelligence', 'spatial', 'assurance'],
    buyers: ['Asset management director', 'Internal audit', 'Operations director'],
    cta: 'demo',
    metaTitle: 'Physical Asset Verification & Asset Count Campaigns | AXIQOR',
    metaDescription:
      'Physical Asset Assurance: campaigns against frozen baselines, with visual, location and identity evidence for every asset.',
    keywords: ['physical asset verification', 'fixed asset physical count', 'asset verification campaign', 'asset audit app'],
  },
  {
    slug: 'intelligent-reconciliation',
    name: 'Intelligent Reconciliation',
    navDesc: 'Physical-to-financial matching and exceptions',
    heroTitle: 'Reconcile what you found with what you report.',
    heroSub:
      'AXIQOR matches field evidence, operational systems and the financial register, then turns every difference into a governed Asset Integrity Exception.',
    problem: {
      title: 'Verification without reconciliation is a list. Reconciliation without governance is a spreadsheet.',
      text: 'Matching field results to the register is slow and subjective. Exceptions are emailed, not owned. Nobody can show how a difference was resolved.',
      points: [
        'Matching done by hand on partial identifiers.',
        'Differences resolved without approval or evidence.',
        'No view of value at risk while exceptions are open.',
      ],
    },
    approach: [
      { step: 'Match on evidence', text: 'Serials, tags, nameplate reads, location and attributes, with match confidence shown.' },
      { step: 'Classify exceptions', text: 'Missing, unrecorded, duplicated, misvalued, mislocated, misidentified.' },
      { step: 'Govern resolution', text: 'Owners, deadlines, required evidence and approvals for each exception.' },
      { step: 'Post the outcome', text: 'Approved resolutions flow to the subledger as balanced, attributable entries.' },
    ],
    outcomes: ['Every difference owned and resolved with evidence.', 'Value at risk visible while exceptions are open.', 'Adjustments to the books traceable to field evidence.'],
    proof: [
      'Every match shows the evidence and confidence behind it.',
      'Every exception carries an owner, a deadline and the evidence that resolved it.',
      'Every adjustment to the books traces back to the field evidence that justified it.',
    ],
    strategic: 'The register, the field and the ledger tell one story, and the organization can show exactly how it got there.',
    image: { name: 'platform/assets-tagged-precision-components', alt: 'Machined actuator-like component, rugged electronic module, metal identification tag and fasteners on a dark surface.' },
    families: ['assurance', 'intelligence', 'capital'],
    buyers: ['CFO', 'Financial controller', 'Internal audit'],
    cta: 'demo',
    metaTitle: 'Intelligent Asset Reconciliation | AXIQOR',
    metaDescription:
      'Match physical evidence to financial records. Govern Asset Integrity Exceptions from detection to posting.',
    keywords: ['intelligent asset reconciliation', 'fixed asset reconciliation software', 'asset discrepancy management', 'asset integrity exceptions'],
  },
  {
    slug: 'asset-governance',
    name: 'Asset Governance',
    navDesc: 'Custody, roles, approvals and lifecycle control',
    heroTitle: 'Every asset has an owner. Every change has an approver.',
    heroSub:
      'Custody, transfers, lifecycle decisions and access governed by role, with separation of duties enforced by the platform.',
    problem: {
      title: 'Accountability for assets is usually implied, rarely recorded.',
      text: 'Assets change hands informally. The same person can record, approve and dispose. When something is missing, no one was responsible.',
      points: ['No named custodian for many assets.', 'Transfers and disposals without independent approval.', 'Access rights that drift from job roles.'],
    },
    approach: [
      { step: 'Assign custody', text: 'Named custodians for every asset, at person, team or third-party level.' },
      { step: 'Enforce separation of duties', text: 'Record, approve and post are separate rights. The platform enforces it.' },
      { step: 'Govern the lifecycle', text: 'Acquisition, transfer, revaluation and disposal follow approval routes.' },
      { step: 'Govern identity', text: 'Enterprise Identity Governance designed around single sign-on, multi-factor authentication and role-based access.' },
    ],
    outcomes: ['Named accountability for every asset.', 'Lifecycle decisions with approvals on record.', 'Access aligned to roles, reviewed on a schedule.'],
    proof: [
      'Custody, transfers and disposals are recorded with the approver and the evidence.',
      'Separation of duties is enforced by the platform, not by policy documents.',
      'Access rights are tied to roles and reviewed on a schedule, with the review retained.',
    ],
    strategic: 'Controlled asset custody and lifecycle governance that boards, regulators and auditors can examine for themselves.',
    image: { name: 'industries/government-facility-inspection', alt: 'Facilities inspector in a hard hat using a tablet outside a contemporary government-style building.' },
    families: ['assets', 'trust', 'connect'],
    buyers: ['Chief risk officer', 'Financial controller', 'Asset management director'],
    cta: 'expert',
    metaTitle: 'Asset Governance, Custody & Separation of Duties | AXIQOR',
    metaDescription:
      'Named custody, approved transfers, governed lifecycle and Enterprise Identity Governance for enterprise assets.',
    keywords: ['asset governance', 'asset custody management', 'separation of duties fixed assets', 'asset lifecycle governance'],
  },
  {
    slug: 'audit-evidence',
    name: 'Audit Evidence',
    navDesc: 'Verifiable evidence packages for auditors',
    heroTitle: 'Evidence your auditor can verify without taking your word for it.',
    heroSub:
      'AXIQOR packages verification events, calculations and approvals with integrity proofs. Auditors check the evidence, not the vendor.',
    problem: {
      title: 'Audit evidence is usually assembled, not produced.',
      text: 'Each audit request triggers a search through emails, spreadsheets and system exports. The auditor must trust that nothing was edited along the way.',
      points: ['Weeks spent preparing evidence for each audit cycle.', 'Exports that cannot be shown to be complete or unaltered.', 'Repeated sampling because evidence quality is uncertain.'],
    },
    approach: [
      { step: 'Record once', text: 'Every asset event is written to the Cryptographically Verifiable Evidence Chain.' },
      { step: 'Package by scope', text: 'Select assets, periods or campaigns. AXIQOR assembles the evidence package.' },
      { step: 'Prove integrity', text: 'Each package includes the checkpoint proofs needed to verify it independently.' },
      { step: 'Share under control', text: 'Auditors are designed to receive read-only, time-bound access to the evidence they need.' },
    ],
    outcomes: ['Evidence produced on request, not assembled over weeks.', 'Integrity that the auditor can check independently.', 'Audit conversations that start from verified facts.'],
    proof: [
      'Every asset event is hash-linked to the one before it, so any alteration is detectable.',
      'Each evidence package includes the checkpoint proofs needed to verify it outside AXIQOR.',
      'Calculations, approvals and verification events are packaged together by scope.',
    ],
    strategic: 'Audit evidence becomes a by-product of daily operations, and its integrity no longer depends on trust in any single party.',
    image: { name: 'platform/trust-enterprise-security-hardware', alt: 'Server chassis, expansion card, network transceiver and fiber-optic cable arranged on a dark surface.' },
    families: ['trust', 'assurance', 'capital'],
    buyers: ['Head of internal audit', 'CFO', 'External auditors'],
    cta: 'briefing',
    metaTitle: 'Verifiable Audit Evidence for Fixed Assets | AXIQOR',
    metaDescription:
      'Evidence packages with integrity proofs that auditors verify independently. Cryptographically Verifiable Evidence Chains.',
    keywords: ['fixed asset audit evidence', 'verifiable audit trail', 'audit evidence package', 'tamper-evident asset records'],
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
