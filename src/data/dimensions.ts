/**
 * The Asset Truth Architecture: six dimensions that must stay consistent for an asset record to be trusted.
 * Drives the interactive diagram on the homepage, platform and technology pages.
 */
export type Dimension = {
  id: string;
  name: string;
  question: string;
  evidence: string;
  exception: string; // example Asset Integrity Exception when this dimension disagrees
  families: string[]; // family slugs
};

export const dimensions: Dimension[] = [
  {
    id: 'physical',
    name: 'Physical',
    question: 'Does this asset exist?',
    evidence: 'Verification events, scans and counts against a frozen register snapshot.',
    exception: 'Recorded in the register. Not found in the field.',
    families: ['assets', 'assurance'],
  },
  {
    id: 'financial',
    name: 'Financial',
    question: 'Is its recorded value correct?',
    evidence: 'Balanced subledger postings and reproducible depreciation with result digests.',
    exception: 'Fully depreciated in the ledger. Still in productive use.',
    families: ['capital', 'assurance'],
  },
  {
    id: 'operational',
    name: 'Operational',
    question: 'Who controls it, and what is its status?',
    evidence: 'Custody assignments, approved transfers and lifecycle state.',
    exception: 'Assigned to a custodian who has left the organization.',
    families: ['assets', 'connect'],
  },
  {
    id: 'spatial',
    name: 'Spatial',
    question: 'Where is it?',
    evidence: 'Site, building and floor placement captured at verification.',
    exception: 'Recorded at one site. Verified at another.',
    families: ['spatial'],
  },
  {
    id: 'visual',
    name: 'Visual',
    question: 'Can its identity be established visually?',
    evidence: 'Photographs, nameplate reads and reviewer confirmation.',
    exception: 'Nameplate serial does not match the registered serial.',
    families: ['intelligence'],
  },
  {
    id: 'cryptographic',
    name: 'Cryptographic',
    question: 'Can the integrity of its record be verified?',
    evidence: 'Hash-linked evidence chain with independent checkpoint verification.',
    exception: 'History changed without an appended, attributable correction.',
    families: ['trust'],
  },
];
