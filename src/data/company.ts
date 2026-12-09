/** Partners, Resources and Company copy. */
import type { Status } from './types';
// Resource `status` is an internal record (publication state). It is never rendered publicly.

export const partners = {
  metaTitle: 'Partners | Integrators, Consultancies & Audit Firms | AXIQOR',
  metaDescription:
    'Partner with AXIQOR to deliver enterprise asset assurance. Programmes for ERP integrators, consultancies, audit firms and implementation partners.',
  hero: {
    eyebrow: 'Partners',
    title: 'Asset assurance is delivered by an ecosystem.',
    sub: 'Our partners implement, advise and assure. We provide the platform, the methodology and the evidence model.',
  },
  types: [
    {
      name: 'ERP and systems integrators',
      text: 'Connect AXIQOR to ERP, financial and asset management systems of record. Own the integration and data migration workstreams.',
      offers: ['Integration architecture and API documentation.', 'Build and test environments for partner teams.'],
    },
    {
      name: 'Management consultancies',
      text: 'Lead asset governance, finance transformation and accrual-reform programmes, with AXIQOR as the evidence platform.',
      offers: ['Joint value-assessment methodology.', 'Co-delivery on strategic programmes.'],
    },
    {
      name: 'Audit and assurance firms',
      text: 'Use AXIQOR evidence packages in assurance engagements. Advisory teams may also recommend AXIQOR to non-audit clients.',
      offers: ['Evidence verification guidance for engagement teams.', 'Independence rules respected: no implementation for audit clients.'],
    },
    {
      name: 'Implementation and field services partners',
      text: 'Run verification campaigns, tagging and data collection across distributed estates.',
      offers: ['Field methodology and training.', 'Campaign tooling and quality controls.'],
    },
    {
      name: 'Technology alliances',
      text: 'Cloud providers, hardware vendors and identity platforms that extend AXIQOR deployments.',
      offers: ['Joint reference architectures.'],
    },
  ],
  tiers: [
    {
      name: 'Registered',
      text: 'For firms starting with AXIQOR.',
      benefits: ['Partner enablement and sales materials', 'Demo environment access', 'Deal registration'],
      requirements: ['Signed partner agreement', 'One trained practitioner'],
    },
    {
      name: 'Advanced',
      text: 'For firms delivering AXIQOR projects.',
      benefits: ['Everything in Registered', 'Implementation training programme', 'Joint go-to-market planning', 'Lead sharing in agreed sectors'],
      requirements: ['Trained delivery practitioners', 'A completed reference implementation'],
    },
    {
      name: 'Strategic',
      text: 'For firms leading programmes at national or regional scale.',
      benefits: ['Everything in Advanced', 'Dedicated partner team', 'Product input', 'Co-investment in sector solutions'],
      requirements: ['Strategic plan agreed with AXIQOR', 'Regional delivery capacity'],
    },
  ],
  note: 'Programme terms, criteria and benefits are shared with prospective partners during onboarding.',
};

export type Resource = { title: string; type: string; text: string; audience: string; status: Status; topic: string };

export const resources = {
  metaTitle: 'Resources | White Papers, Technical Briefs & Guides | AXIQOR',
  metaDescription:
    'White papers, technical briefs and sector guides on asset assurance, reproducible depreciation, verifiable evidence and post-quantum readiness.',
  hero: {
    eyebrow: 'Resources',
    title: 'Read the thinking behind the platform.',
    sub: 'Papers for finance, technology, security and audit leaders. Request any title and our team will follow up with you.',
  },
  items: [
    { title: 'The Asset Truth Architecture', type: 'White paper', text: 'Six dimensions that must agree before an asset record can be trusted, and how to measure them.', audience: 'CFO, COO, audit', status: 'TBD', topic: 'Strategy' },
    { title: 'Reproducible Depreciation', type: 'Technical brief', text: 'Versioned methods, pinned inputs and result digests: making the fixed-asset charge provable.', audience: 'Financial controller, auditors', status: 'TBD', topic: 'Finance' },
    { title: 'Hash-Linked Evidence Chains for Asset Records', type: 'Technical brief', text: 'How append-only, hash-linked records give auditors independent proof of integrity. And why this is not a blockchain.', audience: 'CISO, audit', status: 'TBD', topic: 'Security' },
    { title: 'Post-Quantum Ready by Design', type: 'Position paper', text: 'ML-KEM, ML-DSA and cryptographic agility for long-lived enterprise asset records.', audience: 'CISO, CIO', status: 'TBD', topic: 'Security' },
    { title: 'Intelligence Across Your Enterprise Ecosystem', type: 'Reference architecture', text: 'How an assurance layer complements ERP, financial and asset management environments without changing the system of record.', audience: 'CIO, enterprise architects', status: 'TBD', topic: 'Integration' },
    { title: 'Running a Physical Asset Assurance Campaign', type: 'Playbook', text: 'Scope, baseline, field evidence, exceptions and close-out for distributed estates.', audience: 'Asset directors, operations', status: 'TBD', topic: 'Operations' },
    { title: 'Reconciling the Network to the Ledger', type: 'Sector brief: Telecom', text: 'Where telecom asset records diverge, and how to close the gap before a carve-out.', audience: 'Telecom CFO, CTO', status: 'TBD', topic: 'Industry' },
    { title: 'Public Asset Registers for Accrual Accounting', type: 'Sector brief: Public sector', text: 'Building complete, valued and evidenced opening balances.', audience: 'Ministry finance, asset authorities', status: 'TBD', topic: 'Industry' },
    { title: 'Twenty Questions Before the Fixed-Asset Audit', type: 'Checklist', text: 'A self-assessment for finance teams on existence, valuation and evidence.', audience: 'CFO, controller', status: 'TBD', topic: 'Finance' },
    { title: 'AXIQOR in Ten Minutes', type: 'Demonstration', text: 'From a single asset to an evidence package: the platform end to end.', audience: 'All', status: 'TBD', topic: 'Product' },
  ] as Resource[],
};

export const company = {
  metaTitle: 'Company | AXIQOR by Allure Essence LLC',
  metaDescription:
    'AXIQOR is built by Allure Essence LLC to give enterprises and critical infrastructure operators asset records they can trust.',
  hero: {
    eyebrow: 'Company',
    title: 'We build the evidence enterprises stand behind.',
    sub: 'AXIQOR is the Enterprise Asset Intelligence & Assurance platform from Allure Essence LLC.',
  },
  mission: {
    title: 'Mission',
    text: 'Give every organization a trustworthy representation of what it owns: verified in the field, reconciled in the books and provable to anyone who needs to check.',
  },
  origin: {
    title: 'Why trust',
    paragraphs: [
      'Most asset software is built to record. Very little is built to prove. Registers drift from reality. Calculations cannot be reproduced. Audit trails can be edited by the people they are meant to hold accountable.',
      'AXIQOR began with a different question: what would it take for a CFO, an auditor and a regulator to accept an asset record without re-performing the work behind it? The answer shaped the architecture. Deterministic mathematics. Fixed baselines. Hash-linked evidence. Cryptography designed to evolve.',
      'We hold ourselves to the same standard. Every result AXIQOR produces can be traced to its evidence, and every claim we make about the platform can be examined in a technical briefing.',
    ],
    founding: 'Headquartered in Wyoming, USA.',
  },
  principles: [
    { title: 'Evidence before claims', text: 'If we cannot show it, we do not say it.' },
    { title: 'Reproducibility', text: 'Every result can be recomputed from its inputs.' },
    { title: 'Accountability', text: 'Every change has an author and an approver.' },
    { title: 'Interoperability', text: 'We add assurance to existing systems. We do not demand their replacement.' },
  ],
  leadership: [
    { name: '[NAME: TBD]', role: 'Founder & Chief Executive Officer', bio: '[BIO: TBD]' },
    { name: '[NAME: TBD]', role: 'Chief Technology Officer', bio: '[BIO: TBD]' },
    { name: '[NAME: TBD]', role: 'Chief Information Security Officer', bio: '[BIO: TBD]' },
    { name: '[NAME: TBD]', role: 'Head of Finance Solutions', bio: '[BIO: TBD]' },
    { name: '[NAME: TBD]', role: 'General Manager, Saudi Arabia & GCC', bio: '[BIO: TBD]' },
  ],
  gcc: {
    title: 'Committed to Saudi Arabia and the GCC',
    text: 'National transformation programmes, accrual reform and critical infrastructure investment across the Kingdom of Saudi Arabia and the GCC raise the bar for asset accountability. AXIQOR is built for that standard.',
    points: [
      'Deployment architecture designed for in-Kingdom data residency and sovereign hosting.',
      'Designed for Arabic-language and right-to-left use.',
      'Regional delivery alongside local implementation partners.',
    ],
  },
};
