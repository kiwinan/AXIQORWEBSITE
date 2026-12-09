/**
 * Solutions pages: problem → approach → outcome → proof → CTA.
 * Proof items are placeholders until real, attributable evidence exists.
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
  proof: string[];
  families: string[];
  buyers: string[];
  cta: 'demo' | 'expert' | 'briefing';
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};

export const solutions: Solution[] = [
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
      'Close-cycle time reduction from customer deployments. [EVIDENCE: TBD]',
      'Independent review of depreciation reproducibility. [EVIDENCE: TBD]',
    ],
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
    proof: ['Campaign coverage and cycle-time results from deployments. [EVIDENCE: TBD]', 'Visual identification accuracy study. [EVIDENCE: TBD]'],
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
    proof: ['Match-rate and exception-resolution metrics from deployments. [EVIDENCE: TBD]'],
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
      { step: 'Govern identity', text: 'Enterprise Identity Governance: SSO, MFA and role-based access. [STATUS: TBD]' },
    ],
    outcomes: ['Named accountability for every asset.', 'Lifecycle decisions with approvals on record.', 'Access aligned to roles, reviewed on a schedule.'],
    proof: ['Control design reviewed by an independent assurance provider. [EVIDENCE: TBD]'],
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
      { step: 'Share under control', text: 'Auditors receive read-only, time-bound access. [STATUS: TBD]' },
    ],
    outcomes: ['Evidence produced on request, not assembled over weeks.', 'Integrity that the auditor can check independently.', 'Fewer follow-up requests per audit cycle. [EVIDENCE: TBD]'],
    proof: ['Auditor feedback from pilot engagements. [EVIDENCE: TBD]', 'Independent review of evidence-chain verification. [EVIDENCE: TBD]'],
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
