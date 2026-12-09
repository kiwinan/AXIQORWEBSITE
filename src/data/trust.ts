import { site } from './site';
import type { Status } from './types';

/**
 * Trust Center. Every row carries a status. Do not change a status to RELEASED or VALIDATED
 * without evidence that can be shown to a customer's security team.
 */
type Row = { item: string; detail: string; status: Status };

export const trust = {
  metaTitle: 'Trust Center | Security, Deployment & Data Sovereignty | AXIQOR',
  metaDescription:
    'AXIQOR security architecture, deployment models, data residency, identity governance, cryptographic standards and testing status. Stated plainly.',
  hero: {
    eyebrow: 'Trust Center',
    title: 'What we have built. What we have tested. What is next.',
    sub: 'Security teams need facts, not adjectives. Every item on this page carries a status. Where evidence is pending, we say so.',
  },
  statusKey: true,
  sections: [
    {
      id: 'architecture',
      title: 'Security architecture',
      intro: 'Trust is a property of the architecture. These are its load-bearing elements.',
      rows: [
        { item: 'Tenant isolation', detail: 'Customer data is logically isolated per tenant.', status: 'TBD' },
        { item: 'Separation of duties', detail: 'Record, approve and post are distinct permissions enforced by the platform.', status: 'TBD' },
        { item: 'Append-only evidence chain', detail: 'Asset events are hash-linked. Corrections are appended, not overwritten.', status: 'TBD' },
        { item: 'Independent checkpoint verification', detail: 'Checkpoints can be verified outside the application.', status: 'TBD' },
        { item: 'Reproducible calculations', detail: 'Versioned methods, pinned inputs and result digests.', status: 'TBD' },
      ] as Row[],
    },
    {
      id: 'deployment',
      title: 'Deployment models',
      intro: 'Choose where AXIQOR runs. The control model is the same in each.',
      rows: [
        { item: 'Managed cloud', detail: 'Operated by AXIQOR in a named cloud region.', status: 'TBD' },
        { item: 'Private cloud', detail: 'Deployed in the customer’s own cloud tenancy.', status: 'TBD' },
        { item: 'Sovereign / on-premises', detail: 'Deployed in-country or in the customer’s data centre for regulated workloads.', status: 'TBD' },
      ] as Row[],
    },
    {
      id: 'residency',
      title: 'Data residency and sovereignty',
      intro: 'For customers in Saudi Arabia and the GCC, where data lives is a regulatory question, not a preference.',
      rows: [
        { item: 'In-Kingdom hosting (Saudi Arabia)', detail: 'Production data and backups held in-Kingdom. Region: [TBD].', status: 'TBD' },
        { item: 'GCC regional hosting', detail: 'Hosting options in other GCC jurisdictions. Regions: [TBD].', status: 'TBD' },
        { item: 'Sub-processors', detail: 'A published list of sub-processors and their locations. [EVIDENCE: TBD]', status: 'TBD' },
        { item: 'Personal data', detail: 'Processing aligned to applicable data protection law, including Saudi PDPL. Data processing terms: [EVIDENCE: TBD]', status: 'TBD' },
      ] as Row[],
    },
    {
      id: 'identity',
      title: 'Enterprise Identity Governance',
      intro: 'Access follows role, is verified strongly and is reviewed.',
      rows: [
        { item: 'Single sign-on', detail: 'SAML 2.0 and OpenID Connect with the customer’s identity provider.', status: 'TBD' },
        { item: 'Multi-factor authentication', detail: 'Enforced for all users, or through the customer’s identity provider.', status: 'TBD' },
        { item: 'Role-based access control', detail: 'Roles scoped by entity, site and function.', status: 'TBD' },
        { item: 'User provisioning', detail: 'Automated provisioning and de-provisioning (SCIM).', status: 'TBD' },
        { item: 'Access reviews', detail: 'Periodic review of roles and rights, with evidence retained.', status: 'TBD' },
      ] as Row[],
    },
    {
      id: 'cryptography',
      title: 'Cryptographic standards',
      intro:
        'Our direction follows NIST’s post-quantum standards published in August 2024: FIPS 203 (ML-KEM) for key establishment and FIPS 204 (ML-DSA) for digital signatures. Using these algorithms does not by itself make a product secure against quantum attacks. We describe AXIQOR as having a post-quantum security architecture, subject to validation, and we will publish validation results as they are completed.',
      rows: [
        { item: 'Data in transit', detail: 'TLS 1.2 or higher; TLS 1.3 preferred.', status: 'TBD' },
        { item: 'Data at rest', detail: 'AES-256 encryption with managed keys. Customer-managed keys: [TBD].', status: 'TBD' },
        { item: 'Evidence chain hashing', detail: 'Hash algorithm and parameters: [TBD].', status: 'TBD' },
        { item: 'Key establishment (post-quantum)', detail: 'ML-KEM (FIPS 203), in hybrid mode with classical key exchange.', status: 'TBD' },
        { item: 'Digital signatures (post-quantum)', detail: 'ML-DSA (FIPS 204) for evidence checkpoints and packages.', status: 'TBD' },
        { item: 'Cryptographic agility', detail: 'Algorithms can be replaced without re-architecting stored records.', status: 'TBD' },
      ] as Row[],
    },
    {
      id: 'testing',
      title: 'Testing and assurance status',
      intro: 'We do not claim certifications we do not hold. This table will change as evidence is completed.',
      rows: [
        { item: 'Independent penetration test', detail: 'Scope, date and summary: [EVIDENCE: TBD].', status: 'TBD' },
        { item: 'Post-quantum implementation review', detail: 'Independent review of ML-KEM / ML-DSA integration: [EVIDENCE: TBD].', status: 'TBD' },
        { item: 'Integrated acceptance testing', detail: 'End-to-end acceptance of security controls: [EVIDENCE: TBD].', status: 'TBD' },
        { item: 'ISO/IEC 27001', detail: 'Not currently claimed. Plans: [TBD].', status: 'TBD' },
        { item: 'SOC 2', detail: 'Not currently claimed. Plans: [TBD].', status: 'TBD' },
        { item: 'NCA ECC alignment mapping', detail: 'Control mapping document: [EVIDENCE: TBD].', status: 'TBD' },
      ] as Row[],
    },
    {
      id: 'resilience',
      title: 'Resilience, disaster recovery and SLAs',
      intro: 'Commitments will be published here and written into contracts.',
      rows: [
        { item: 'Availability SLA', detail: '[TBD]', status: 'TBD' },
        { item: 'Recovery point objective (RPO)', detail: '[TBD]', status: 'TBD' },
        { item: 'Recovery time objective (RTO)', detail: '[TBD]', status: 'TBD' },
        { item: 'Backup and restore testing', detail: 'Frequency and last test date: [EVIDENCE: TBD].', status: 'TBD' },
        { item: 'Incident notification', detail: 'Customer notification commitment: [TBD].', status: 'TBD' },
      ] as Row[],
    },
  ],
  disclosure: {
    title: 'Responsible disclosure',
    text: 'If you believe you have found a security vulnerability in AXIQOR, report it to our security team. We ask that you give us reasonable time to investigate and fix the issue before any public disclosure, and that you do not access, modify or delete data that is not yours.',
    points: [
      `Contact: ${site.contact.securityEmail}. Encrypted reporting key: [TBD].`,
      'Acknowledgement within [TBD] business days.',
      'We will not pursue legal action against good-faith research that follows this policy. [Legal review: TBD]',
    ],
  },
  documents: [
    'Security architecture whitepaper (under NDA). [STATUS: TBD]',
    'Completed security questionnaire (SIG Lite / CAIQ). [STATUS: TBD]',
    'Penetration test executive summary (under NDA). [STATUS: TBD]',
    'Data processing agreement template. [STATUS: TBD]',
  ],
};
