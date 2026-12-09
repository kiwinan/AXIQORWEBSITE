import { shots } from './digitalTwin';
/**
 * Technology page copy. Eight architecture sections, each with a photograph from the image library.
 * `status` fields are internal engineering records and are never rendered publicly.
 */
type Layer = {
  id: string;
  name: string;
  status: 'TBD';
  lead: string;
  text: string;
  points: string[];
  image: { name: string; alt: string; fallback?: { name: string; alt: string } };
};

export const technology = {
  metaTitle: 'Technology | Intelligence Beyond the Asset Register | AXIQOR',
  metaDescription:
    'Visual asset intelligence, financial engines, reconciliation, Digital Asset Identity, spatial digital twins and Post-Quantum Ready cryptographic evidence.',
  hero: {
    eyebrow: 'AXIQOR Technology',
    title: 'Intelligence Beyond the Asset Register.',
    sub: 'Connect physical reality with digital identity, financial intelligence and verifiable evidence, in one integrated enterprise architecture.',
    image: { name: 'flagship/ai-machine-vision-nameplate', alt: 'Machine-vision camera inspecting the nameplate of an industrial induction motor, with cyan detection corners framing the plate (illustrative nameplate).' },
  },
  layers: [
    {
      id: 'visual',
      name: 'Artificial Intelligence & Visual Asset Intelligence',
      status: 'TBD',
      lead: 'Identity from evidence, confirmed by people.',
      text: 'AI models read photographs, nameplates and labels, propose identity and attributes, and show their confidence. A named reviewer confirms every decision. The photograph, the model output and the confirmation are retained together.',
      points: [
        'Nameplate and label extraction into structured fields.',
        'Classification against the organization’s own taxonomy.',
        'Intelligent match suggestions against existing Digital Asset Passports.',
        'Human confirmation as a governed control before any record changes.',
        'The model version recorded with every suggestion.',
      ],
      image: { name: 'flagship/ai-machine-vision-nameplate', alt: 'Machine-vision camera inspecting the nameplate of an industrial induction motor, with cyan detection corners framing the plate (illustrative nameplate).' },
    },
    {
      id: 'math',
      name: 'Mathematical Financial Engines',
      status: 'TBD',
      lead: 'Deterministic. Versioned. Reproducible.',
      text: 'Financial calculations are deterministic functions of their inputs. Methods are versioned, inputs are pinned at run time, and each run emits a result digest: a fingerprint of its output. The same method version and inputs always return the same digest.',
      points: [
        'Versioned depreciation methods: a change creates a new version, never an edit.',
        'Pinned inputs: cost, dates, useful lives, residuals and policy fixed for each run.',
        'Result digests that fingerprint every calculation.',
        'Balanced double-entry postings for every financial effect.',
      ],
      image: { name: 'flagship/financial-analytics-workstation', alt: 'Enterprise workstation displaying asset valuation charts, depreciation curves and reconciliation tables, beside a tagged industrial component.' },
    },
    {
      id: 'reconciliation',
      name: 'Intelligent Asset Reconciliation',
      status: 'TBD',
      lead: 'Physical evidence, operational data and the ledger in agreement.',
      text: 'Reconciliation rules match field evidence, operational systems and the financial register. Every difference becomes a governed Asset Integrity Exception with an owner, a deadline and the evidence needed to close it.',
      points: [
        'Matching on serials, tags, nameplate reads, location and attributes.',
        'Exceptions classified as missing, unrecorded, duplicated, misvalued, mislocated or misidentified.',
        'Governed resolution with approvals and evidence.',
        'Approved outcomes posted to the subledger as attributable entries.',
      ],
      image: { name: 'platform/assurance-field-verification-kit', alt: 'Rugged tablet, handheld scanner, sealed transport case and industrial valve on a dark surface.' },
    },
    {
      id: 'identity',
      name: 'Digital Asset Identity',
      status: 'TBD',
      lead: 'One Digital Asset Passport for every asset.',
      text: 'Each asset carries a Digital Asset Passport: identity, attributes, custody, location, value and history in one governed record. Every module reads from and writes to the same passport, so finance, operations and audit work from one source of asset truth.',
      points: [
        'Persistent identity across transfers, refurbishment and redeployment.',
        'Custody and assignment under approval controls.',
        'Lifecycle history from acquisition to disposal.',
        'Component structures for assets whose parts have different lives.',
      ],
      image: { name: 'platform/assets-tagged-precision-components', alt: 'Machined actuator-like component, rugged electronic module, metal identification tag and fasteners on a dark surface.' },
    },
    {
      id: 'digital-twin',
      name: 'Spatial Computing & Digital Twin Architecture',
      status: 'TBD',
      lead: 'Your physical enterprise, digitally reconstructed.',
      text: 'Facilities are onboarded into a spatial hierarchy of sites, buildings, floors and rooms. Floor layouts drawn in the 2D Floor Plan Studio generate 3D building geometry automatically, composed into multi-storey digital twins in which every placed asset links to its Digital Asset Passport. Building models in IFC format can be imported as an additional input.',
      points: [
        'Spatial onboarding with facility readiness assessment.',
        '2D Floor Plan Studio with governed asset placement.',
        'Automatic 2D-to-3D geometry and multi-storey composition.',
        'Exploded, isolated, cutaway, walkthrough, orthographic and directional views.',
        'Asset selection with direct navigation to the Digital Asset Passport.',
        'Location discrepancy and unplaced-asset detection.',
      ],
      image: shots.exploded,
    },
    {
      id: 'crypto',
      name: 'Cryptographic Evidence Architecture',
      status: 'TBD',
      lead: 'Integrity you can verify independently.',
      text: 'Every asset event is written to an append-only evidence chain. Each entry includes the hash of the entry before it, so any alteration breaks the chain. Periodic checkpoints can be verified independently and anchored externally. This is a hash-linked evidence chain. It is not a blockchain and does not depend on one.',
      points: [
        'Append-only records: corrections are new entries that reference the original.',
        'Hash-linked entries: changing any past entry breaks every later link.',
        'Independent checkpoint verification outside the application.',
        'Evidence packages that carry their own integrity proofs.',
      ],
      image: { name: 'platform/trust-enterprise-security-hardware', alt: 'Server chassis, expansion card, network transceiver and fiber-optic cable arranged on a dark surface.' },
    },
    {
      id: 'post-quantum',
      name: 'Post-Quantum Security',
      status: 'TBD',
      lead: 'Trust Beyond Today.',
      text: 'Engineered for the Post-Quantum Era, combining cryptographic agility, protected asset evidence and standards-based security architecture. Asset records outlive the cryptography that protects them today, so the architecture is built to move with the standards.',
      points: [
        'Cryptographic agility: algorithms can be replaced without re-architecting stored records.',
        'Key establishment built around NIST FIPS 203 (ML-KEM).',
        'Digital signatures built around NIST FIPS 204 (ML-DSA).',
        'Long-term integrity for long-lived asset records.',
      ],
      image: { name: 'flagship/post-quantum-processor-lattice', alt: 'Conceptual close-up of a titanium-framed processor on a circuit board, with a cyan mathematical lattice across the die. Editorial image, not AXIQOR hardware.' },
    },
    {
      id: 'integration',
      name: 'Enterprise Integration',
      status: 'TBD',
      lead: 'Intelligence across your enterprise ecosystem.',
      text: 'AXIQOR is designed to complement existing ERP, financial, operational and asset management environments through structured enterprise integration. Data is mapped, validated and exchanged in both directions, and the system of record stays where it is.',
      points: [
        'Enterprise APIs for asset, financial and evidence data.',
        'Structured exchange with ERP, financial and asset management systems.',
        'Hardware integration with label printers, scanners and mobile devices.',
        'Governed import and validation of legacy registers.',
      ],
      image: { name: 'platform/connect-fiber-network-integration', alt: 'Network switch, open fiber distribution enclosure with yellow cables and a tagged compact device.' },
    },
  ] as Layer[],
  diagram: {
    title: 'One integrated architecture',
    description:
      'Four horizontal layers. At the bottom, Sources: ERP platforms, enterprise asset management, field capture (mobile, scanners, cameras) and spatial data, connected through AXIQOR Connect. Above them, the Engines: Visual Intelligence, the Mathematical Financial Engines and Spatial Intelligence & Digital Twin, each writing to the Digital Asset Passport. Above that, the Evidence layer: the hash-linked evidence chain with checkpoints, protected by a Post-Quantum Ready Architecture. At the top, Outcomes: reconciled registers, Asset Integrity Exceptions and verifiable evidence packages delivered to finance, operations, audit and risk. A vertical band on the right, Governance, spans all layers: identity, roles, separation of duties and approvals.',
  },
  demo: {
    title: 'See how a hash-linked evidence chain detects change',
    sub: 'An interactive illustration of the principle, running in your browser with SHA-256.',
  },
};
