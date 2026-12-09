import { site } from './site';

/**
 * Trust Center copy: a security architecture presentation, not a status report.
 * Never publish hosting regions, certifications, SLAs, audit results or regulatory approvals that are not
 * documented and approved for commercial disclosure. Customer-specific arrangements are handled in the
 * enterprise technical briefing. Implementation status lives in internal engineering records only.
 */
type Item = { title: string; text: string };
type TrustSection = { id: string; title: string; intro: string; items: Item[]; image?: { name: string; alt: string } };

export const trust = {
  metaTitle: 'Trust Center | Security Architecture & Data Sovereignty | AXIQOR',
  metaDescription:
    'AXIQOR security architecture, deployment, data sovereignty, identity governance, Post-Quantum Ready cryptography, resilience and evidence integrity.',
  hero: {
    eyebrow: 'Trust Center',
    title: 'Security by architecture.',
    sub: 'AXIQOR is engineered for sensitive, high-value and mission-critical asset environments. Trust is built into the structure of the platform: how data is isolated, how changes are approved, how evidence is protected and how cryptography evolves.',
    image: { name: 'platform/trust-enterprise-security-hardware', alt: 'Server chassis, expansion card, network transceiver and fiber-optic cable arranged on a dark surface.' },
  },
  sections: [
    {
      id: 'architecture',
      title: 'Security Architecture',
      intro: 'The load-bearing elements of AXIQOR’s security model.',
      items: [
        { title: 'Tenant isolation', text: 'Customer data is logically isolated per tenant.' },
        { title: 'Separation of duties', text: 'Record, approve and post are distinct permissions, enforced by the platform.' },
        { title: 'Append-only evidence', text: 'Asset events are hash-linked. Corrections are appended, never overwritten.' },
        { title: 'Reproducible calculations', text: 'Versioned methods, pinned inputs and result digests make every figure recomputable.' },
      ],
    },
    {
      id: 'deployment',
      title: 'Deployment Architecture',
      intro: 'AXIQOR is architected for the deployment model each organization requires, with the same control model in each.',
      items: [
        { title: 'Managed cloud', text: 'Operated by AXIQOR for organizations that prefer a managed service.' },
        { title: 'Private cloud', text: 'Deployed within the customer’s own cloud tenancy.' },
        { title: 'Sovereign and on-premises', text: 'Designed for in-country or customer data-centre deployment for regulated and sensitive workloads.' },
      ],
    },
    {
      id: 'residency',
      title: 'Data Residency and Sovereignty',
      intro: 'For organizations in Saudi Arabia and the GCC, where data lives is a regulatory matter, not a preference. AXIQOR’s deployment architecture is designed to keep production data and backups within the jurisdiction the customer requires.',
      items: [
        { title: 'In-country deployment', text: 'Architecture designed to support in-Kingdom and in-country hosting requirements. Specific hosting arrangements are confirmed in the enterprise technical briefing.' },
        { title: 'Personal data', text: 'Processing designed to align with applicable data protection law, including the Saudi Personal Data Protection Law. Data processing terms form part of the customer agreement.' },
      ],
      image: { name: 'industries/digital-infrastructure-server-network', alt: 'Enterprise server chassis, network switches and a compact hardware appliance connected by colored cables.' },
    },
    {
      id: 'identity',
      title: 'Enterprise Identity Governance',
      intro: 'Access follows role, is verified strongly and is reviewed.',
      items: [
        { title: 'Single sign-on', text: 'Designed for SAML 2.0 and OpenID Connect integration with the customer’s identity provider.' },
        { title: 'Multi-factor authentication', text: 'Enforced for all users, directly or through the customer’s identity provider.' },
        { title: 'Role-based access control', text: 'Roles scoped by entity, site and function.' },
        { title: 'Provisioning and access reviews', text: 'Automated provisioning and de-provisioning, with periodic access reviews retained as evidence.' },
      ],
    },
    {
      id: 'cryptography',
      title: 'Cryptographic Standards',
      intro: 'AXIQOR’s Post-Quantum Ready Architecture follows the NIST post-quantum standards published in August 2024: FIPS 203 (ML-KEM) for key establishment and FIPS 204 (ML-DSA) for digital signatures. The cryptographic architecture is designed to evolve as standards and guidance evolve.',
      items: [
        { title: 'Data in transit', text: 'TLS 1.2 or higher, with TLS 1.3 preferred.' },
        { title: 'Data at rest', text: 'AES-256 encryption with managed keys.' },
        { title: 'Post-quantum key establishment', text: 'ML-KEM (FIPS 203) in hybrid mode alongside classical key exchange.' },
        { title: 'Post-quantum signatures', text: 'ML-DSA (FIPS 204) for evidence checkpoints and evidence packages.' },
        { title: 'Cryptographic agility', text: 'Algorithms can be replaced without re-architecting stored records.' },
      ],
      image: { name: 'flagship/post-quantum-processor-lattice', alt: 'Conceptual close-up of a titanium-framed processor on a circuit board, with a cyan mathematical lattice across the die. Editorial image, not AXIQOR hardware.' },
    },
    {
      id: 'resilience',
      title: 'Infrastructure Resilience',
      intro: 'Resilience is designed into each deployment model.',
      items: [
        { title: 'Redundant architecture', text: 'Designed to avoid single points of failure in production environments.' },
        { title: 'Monitoring', text: 'Designed for continuous monitoring of availability, performance and security events.' },
        { title: 'Service commitments', text: 'Availability and support commitments are defined in each customer agreement.' },
      ],
    },
    {
      id: 'recovery',
      title: 'Disaster Recovery',
      intro: 'Asset evidence is long-lived. Recovery is planned with that in mind.',
      items: [
        { title: 'Backup and restore', text: 'Designed for regular encrypted backups and routine restoration testing.' },
        { title: 'Recovery objectives', text: 'Recovery point and recovery time objectives are agreed per deployment and written into the customer agreement.' },
        { title: 'Evidence continuity', text: 'Because the evidence chain is hash-linked, the integrity of restored records can be verified after recovery.' },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence Integrity',
      intro: 'Evidence that an auditor can verify without relying on any single party.',
      items: [
        { title: 'Hash-linked history', text: 'Each asset event includes the hash of the one before it. Any alteration breaks the chain.' },
        { title: 'Independent checkpoint verification', text: 'Checkpoints can be verified outside the application and anchored externally.' },
        { title: 'Verifiable evidence packages', text: 'Packages carry the proofs required to check them independently.' },
      ],
    },
  ] as TrustSection[],
  documentation: {
    title: 'Security Documentation',
    text: 'Technical documentation on AXIQOR’s security architecture, deployment and cryptography is provided to qualified organizations as part of the enterprise technical briefing, under NDA where appropriate.',
  },
  disclosure: {
    title: 'Responsible Disclosure',
    text: 'If you believe you have found a security vulnerability in AXIQOR, report it to our security team. Please allow reasonable time to investigate and remediate before any public disclosure, and do not access, modify or delete data that is not yours.',
    points: [
      `Report to: ${site.contact.securityEmail}`,
      'We acknowledge every good-faith report and keep the reporter informed.',
    ],
  },
};
