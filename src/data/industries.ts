/**
 * Industry pages. Ordered by GCC priority.
 * Regulatory references describe pressure on the buyer. They are not claims that AXIQOR holds certification
 * against, or compliant with, any framework. Mapping documents are.
 */
export type UseCase = { title: string; problem: string; approach: string; outcome: string };
export type Industry = {
  slug: string;
  name: string;
  short: string;
  navDesc: string;
  /** Library name of the sector photograph (public/images/<name>.webp, see docs/image-manifest.json). */
  image: string;
  imageAlt: string;
  /** Requested replacement for a provisional image. Swap `image` to this once the file is approved. */
  imageReplacement?: string;
  /** One-line value statement shown on industry cards. */
  cardLine: string;
  /** Internal record only (never rendered): sector added as a target market without published sector material. */
  targetSector?: boolean;
  buyers: string[];
  heroTitle: string;
  heroSub: string;
  problemTitle: string;
  problem: string;
  realities: string[];
  pressures: { title: string; text: string }[];
  useCases: UseCase[];
  values: { buyer: string; statement: string }[];
  suites: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
};

const all: Industry[] = [
  {
    slug: 'telecommunications',
    name: 'Telecommunications',
    short: 'Telecommunications',
    navDesc: 'Towers, sites, network equipment, exchanges',
    image: 'industries/telecom-network-cabinet',
    imageAlt: "Open telecommunications network cabinet with fiber cables and a pole-mounted antenna and radio unit.",
    imageReplacement: 'industries/telecom-tower-field-infrastructure',
    cardLine: 'Reconcile field reality, network inventory and the fixed-asset register, site by site.',
    buyers: ['CTO', 'CFO', 'Infrastructure director'],
    heroTitle: 'The network as built. The network as booked. Reconciled.',
    heroSub:
      'Telecom estates span thousands of sites and equipment that moves between them. AXIQOR reconciles field reality, network inventory and the fixed-asset register, and keeps the evidence.',
    problemTitle: 'Three systems describe your network. They rarely agree.',
    problem:
      'Network inventory knows what is configured. The fixed-asset register knows what was capitalized. Field teams know what is on the tower. Equipment is swapped, refurbished and redeployed faster than records follow. The gap is carried on the balance sheet.',
    realities: [
      'Thousands of dispersed sites: towers, rooftops, shelters, exchanges and data centres.',
      'Radio units, line cards and power systems that are swapped, refurbished and redeployed.',
      'Infrastructure sharing and tower carve-outs that demand an asset-level, valued baseline.',
      'Large 5G and fibre programmes that leave assets in service but not yet capitalized.',
    ],
    pressures: [
      {
        title: 'Infrastructure transactions',
        text: 'Tower sales, sharing agreements and carve-outs are priced on the asset base. Buyers and auditors test it at asset level.',
      },
      {
        title: 'National cybersecurity controls',
        text: 'Frameworks such as the NCA Essential Cybersecurity Controls in Saudi Arabia include asset management requirements. An incomplete inventory is a control gap.',
      },
      {
        title: 'IFRS reporting',
        text: 'Componentization, impairment and timely capitalization of network assets are recurring audit focus areas.',
      },
    ],
    useCases: [
      {
        title: 'Network-to-ledger reconciliation',
        problem: 'Network inventory, field records and the fixed-asset register disagree by site.',
        approach: 'AXIQOR matches the three sources at serial level, using field photographs and nameplate reads as tie-breaking evidence.',
        outcome: 'A site-by-site exception list with value at risk, owners and evidence.',
      },
      {
        title: 'Tower and infrastructure carve-out',
        problem: 'A transaction needs a defensible register of passive infrastructure, fast.',
        approach: 'A scoped verification campaign builds Digital Asset Passports for in-scope sites, with location and visual evidence on each.',
        outcome: 'An evidenced, valued asset baseline that buyers, sellers and auditors can test.',
      },
      {
        title: 'Capitalization backlog',
        problem: 'Equipment is live on the network while its cost sits in construction-in-progress.',
        approach: 'AXIQOR matches in-service equipment to projects and raises capitalization exceptions with the supporting evidence.',
        outcome: 'Assets capitalized when they enter service, and depreciation that starts on time.',
      },
    ],
    values: [
      { buyer: 'CFO', statement: 'Network asset balances I can defend to auditors and to any buyer of our infrastructure.' },
      { buyer: 'CTO', statement: 'One identity for each piece of equipment, wherever it is redeployed.' },
      { buyer: 'Infrastructure director', statement: 'Verification coverage by site that I can see, and prove.' },
    ],
    suites: ['assurance', 'intelligence', 'spatial', 'capital', 'connect'],
    metaTitle: 'Telecom Asset Assurance & Network Asset Reconciliation | AXIQOR',
    metaDescription:
      'Reconcile towers, sites and network equipment with the fixed-asset register. Evidenced baselines for carve-outs and sharing.',
    keywords: ['telecom fixed asset reconciliation', 'tower asset verification', 'network asset register', 'telecom asset management Saudi Arabia', 'tower carve-out asset baseline'],
  },
  {
    slug: 'banking-financial-services',
    name: 'Banking & Financial Services',
    short: 'Banking & Financial Services',
    navDesc: 'Branches, ATMs, technology estate, security hardware',
    image: 'industries/banking-atm-asset-inspection',
    imageAlt: "Technician using a tablet beside an ATM at a modern bank entrance.",
    cardLine: 'Branch, ATM and IT estates verified, valued and evidenced for audit.',
    buyers: ['CFO', 'CIO', 'CISO', 'Chief risk officer'],
    heroTitle: 'Hold physical assets to the same standard as the balance sheet.',
    heroSub:
      'Banks reconcile cash to the cent. Branch, ATM and technology assets rarely get the same discipline. AXIQOR applies it, with evidence a regulator or auditor can verify.',
    problemTitle: 'Controls are strong on money. Weaker on the assets that move it.',
    problem:
      'Branch networks, self-service devices and data-centre hardware sit in registers maintained by different teams. Devices that hold customer data are moved, replaced and retired. Each step needs custody evidence. Each gap is an operational risk finding.',
    realities: [
      'Branch networks and self-service devices across regions, with frequent consolidation.',
      'Data-centre, network and end-user hardware that stores or processes sensitive data.',
      'Security hardware, including hardware security modules, whose custody must be demonstrable.',
      'Leasehold improvements and right-of-use assets that change with every branch decision.',
    ],
    pressures: [
      {
        title: 'Regulatory cyber frameworks',
        text: 'Central bank frameworks, such as the SAMA Cyber Security Framework, expect complete and current information asset inventories.',
      },
      {
        title: 'Data protection',
        text: 'Personal data protection laws make device disposal an evidence question: who held it, and how was it sanitized?',
      },
      {
        title: 'Post-quantum migration planning',
        text: 'Long-lived records and cryptographic dependencies now appear in board-level technology risk discussions.',
      },
    ],
    useCases: [
      {
        title: 'Branch and self-service estate verification',
        problem: 'Branch closures and refits leave registers out of step with what is installed.',
        approach: 'Verification campaigns by branch, with visual identification and location evidence, reconciled to the subledger.',
        outcome: 'An accurate, evidenced branch estate and clean derecognition of retired assets.',
      },
      {
        title: 'Technology asset custody and disposal',
        problem: 'Devices holding customer data change hands without a continuous custody record.',
        approach: 'Digital Asset Passports record each custodian, transfer and disposal step on the evidence chain.',
        outcome: 'An unbroken custody chain from acquisition to evidenced disposal.',
      },
      {
        title: 'Cryptographic asset governance',
        problem: 'Security hardware and record integrity are governed in separate places, if at all.',
        approach: 'AXIQOR registers security hardware as governed assets and protects asset records with verifiable integrity.',
        outcome: 'A governed inventory that supports post-quantum migration planning.',
      },
    ],
    values: [
      { buyer: 'CFO', statement: 'Fixed-asset balances reconciled to physical reality, every period, with evidence.' },
      { buyer: 'CIO', statement: 'A technology estate I can account for without a separate spreadsheet.' },
      { buyer: 'CISO', statement: 'Asset records whose integrity I can verify, and a credible post-quantum path.' },
      { buyer: 'Chief risk officer', statement: 'Fewer operational risk findings on asset custody and disposal.' },
    ],
    suites: ['assurance', 'trust', 'assets', 'capital', 'connect'],
    metaTitle: 'Bank Asset Governance & Branch Asset Verification | AXIQOR',
    metaDescription:
      'Branch, ATM and technology asset assurance for banks. Custody evidence, reconciled registers and verifiable record integrity.',
    keywords: ['bank fixed asset management', 'branch asset verification', 'ATM asset register', 'IT asset custody banking', 'SAMA asset inventory'],
  },
  {
    slug: 'government-public-sector',
    name: 'Government & Public Sector',
    short: 'Government & Public Sector',
    navDesc: 'Ministries, agencies, asset authorities',
    image: 'industries/government-facility-inspection',
    imageAlt: "Facilities inspector in a hard hat using a tablet outside a contemporary government-style building.",
    cardLine: 'A public asset register that matches what the state owns, where it is.',
    buyers: ['Ministry finance director', 'Government asset authority', 'Financial controller', 'Internal audit'],
    heroTitle: 'Public assets, accountable to the last record.',
    heroSub:
      'Public entities are asked to prove what they own, where it is and what it is worth. AXIQOR establishes accountable registers and verifiable audit evidence across entities and sites.',
    problemTitle: 'Accrual accounting starts with an asset register you can trust.',
    problem:
      'Assets sit across ministries, agencies and thousands of locations. Transfers between entities happen without matched records. Moving to accrual-based reporting means opening balances must be complete, valued and evidenced. Auditors will test them.',
    realities: [
      'Assets spread across ministries, agencies, municipalities and remote sites.',
      'Mixed classes: land, buildings, vehicles, IT, specialist and heritage assets.',
      'Inter-entity transfers recorded by one side only, or by neither.',
      'Opening balances to establish for accrual-based financial statements.',
    ],
    pressures: [
      {
        title: 'Accrual accounting reform',
        text: 'Transition to accrual-based accounting aligned with IPSAS requires complete and valued asset registers.',
      },
      {
        title: 'Audit institutions',
        text: 'Supreme audit institutions test existence, ownership and valuation. Evidence must be producible on request.',
      },
      {
        title: 'National cybersecurity and data hosting',
        text: 'Government systems in the GCC operate under national cybersecurity controls and data hosting requirements.',
      },
    ],
    useCases: [
      {
        title: 'Opening balance establishment',
        problem: 'An entity must present a complete, valued asset register for the first time.',
        approach: 'Scoped verification campaigns build Digital Asset Passports. AXIQOR Capital applies valuation and depreciation policy reproducibly.',
        outcome: 'An opening balance supported by asset-level evidence.',
      },
      {
        title: 'Inter-entity transfers',
        problem: 'Assets move between government bodies without matched records.',
        approach: 'Transfers require approval from both parties and are written to the evidence chain.',
        outcome: 'Custody that is never ambiguous, and registers that agree across entities.',
      },
      {
        title: 'Audit-ready evidence packages',
        problem: 'Audit requests consume weeks of manual preparation.',
        approach: 'AXIQOR Assurance issues evidence packages with verification events, photographs and integrity proofs.',
        outcome: 'Faster responses to audit queries, with evidence the auditor can verify.',
      },
    ],
    values: [
      { buyer: 'Ministry finance director', statement: 'An asset register I can sign, and defend.' },
      { buyer: 'Government asset authority', statement: 'Consistent registers across every entity we oversee.' },
      { buyer: 'Internal audit', statement: 'Evidence I can verify without re-performing the count.' },
    ],
    suites: ['assets', 'assurance', 'capital', 'trust', 'spatial'],
    metaTitle: 'Government Asset Registers & Public Accountability | AXIQOR',
    metaDescription:
      'Accountable public asset registers, inter-entity transfers and audit-ready evidence for accrual accounting and IPSAS transition.',
    keywords: ['government asset register', 'public sector fixed assets', 'IPSAS asset register', 'accrual accounting opening balances', 'government asset management Saudi Arabia'],
  },
  {
    slug: 'energy-utilities',
    name: 'Energy & Utilities',
    short: 'Energy & Utilities',
    navDesc: 'Generation, networks, plants, linear assets',
    image: 'industries/utility-electrical-component',
    imageAlt: "Electrical component with a ribbed insulator and pressure gauge, with power infrastructure and wind turbines in the background.",
    imageReplacement: 'industries/energy-power-substation',
    cardLine: 'Dispersed grid and generation assets located, verified and depreciated correctly.',
    buyers: ['COO', 'CFO', 'Asset management director'],
    heroTitle: 'Capital-intensive infrastructure. Evidence equal to its value.',
    heroSub:
      'Your maintenance system knows the plant. Your ledger knows the cost. AXIQOR reconciles the two at component level and preserves the lifecycle evidence for decades.',
    problemTitle: 'Components are replaced in the field and forgotten in the books.',
    problem:
      'Major components are overhauled and replaced through maintenance. The maintenance system records the work. The fixed-asset register keeps the old component at its old value. Across a large estate the difference is material, and hard to find.',
    realities: [
      'Generation, transmission and distribution assets with lives measured in decades.',
      'Deep hierarchies: site, unit, system, component. Plus linear assets such as lines and pipes.',
      'Asset data split between enterprise asset management systems and the financial register.',
      'Restructuring and unbundling that transfer assets between legal entities.',
    ],
    pressures: [
      {
        title: 'Regulated asset values',
        text: 'Where tariffs are regulated, the asset base must be defensible at asset level.',
      },
      {
        title: 'Critical infrastructure security',
        text: 'Critical infrastructure operators face national cybersecurity controls that include asset inventory and record integrity.',
      },
      {
        title: 'Component accounting',
        text: 'IAS 16 requires significant parts with different useful lives to be depreciated separately, and replaced parts derecognized.',
      },
    ],
    useCases: [
      {
        title: 'Maintenance-to-ledger component reconciliation',
        problem: 'Replaced components remain on the books.',
        approach: 'AXIQOR Connect reads maintenance events. AXIQOR Assurance raises derecognition exceptions at component level.',
        outcome: 'A component-accurate register and depreciation that reflects the plant as it stands.',
      },
      {
        title: 'Asset base evidence',
        problem: 'Tariff reviews and transactions demand asset-level support.',
        approach: 'Digital Asset Passports carry verification, valuation and lifecycle evidence for every asset in scope.',
        outcome: 'An asset base you can evidence, not only assert.',
      },
      {
        title: 'Unbundling and entity transfer',
        problem: 'Assets must move between new legal entities with values intact.',
        approach: 'Transfers are scoped, approved and recorded on the evidence chain with frozen register snapshots.',
        outcome: 'Opening registers for each entity that reconcile to the transfer.',
      },
    ],
    values: [
      { buyer: 'COO', statement: 'A register that matches the plant my teams actually maintain.' },
      { buyer: 'CFO', statement: 'Component-level values I can defend in a tariff review or an audit.' },
      { buyer: 'Asset management director', statement: 'Lifecycle evidence that outlasts any system migration.' },
    ],
    suites: ['assurance', 'capital', 'connect', 'spatial', 'trust'],
    metaTitle: 'Utility & Critical Infrastructure Asset Assurance | AXIQOR',
    metaDescription:
      'Reconcile maintained infrastructure with the fixed-asset register at component level. Lifecycle evidence for utilities and energy.',
    keywords: ['utility asset reconciliation', 'component accounting IAS 16', 'energy fixed asset register', 'regulated asset base evidence', 'critical infrastructure asset assurance'],
  },
  {
    slug: 'manufacturing-industrial',
    name: 'Manufacturing & Industrial',
    short: 'Manufacturing & Industrial',
    navDesc: 'Plants, lines, tooling, capital equipment',
    image: 'industries/manufacturing-robotics',
    imageAlt: "Articulated robotic arm loading machined metal parts beside an enclosed CNC machining cell on a factory production line.",
    cardLine: 'Plant, tooling and spares reconciled to the books across every site.',
    buyers: ['Plant director', 'CFO', 'Industrial asset manager'],
    heroTitle: 'Production assets that match the books, line by line.',
    heroSub:
      'Equipment moves between lines and plants. Tooling sits at supplier sites. Acquisitions bring inherited registers. AXIQOR gives each asset a verified identity and a reconciled value.',
    problemTitle: 'The plant changes weekly. The register changes yearly.',
    problem:
      'Lines are reconfigured, equipment is refurbished and tooling travels to suppliers. Each change affects location, custody or useful life. When the register lags, depreciation is wrong and impairment reviews start from guesswork.',
    realities: [
      'Capital equipment relocated between lines, halls and plants.',
      'Tooling, moulds and dies held at third-party supplier sites.',
      'Refurbishments and upgrades that change useful lives.',
      'Acquired plants with registers built on different policies.',
    ],
    pressures: [
      {
        title: 'Financed and incentivized assets',
        text: 'Assets funded by lenders or industrial programmes often carry asset-level reporting obligations.',
      },
      {
        title: 'Impairment scrutiny',
        text: 'When utilization falls, auditors test whether carrying values are supported by the assets in use.',
      },
      {
        title: 'Insurance and valuation',
        text: 'Insured values depend on an accurate list of what exists and where.',
      },
    ],
    useCases: [
      {
        title: 'Plant-wide verification and register clean-up',
        problem: 'The register includes equipment that was scrapped and omits equipment that was added.',
        approach: 'A verification campaign with visual identification builds passports and raises exceptions in both directions.',
        outcome: 'A register that matches the plant floor.',
      },
      {
        title: 'Tooling at supplier sites',
        problem: 'Company-owned tooling is held by suppliers with no evidence of custody or condition.',
        approach: 'Custody assignments to external parties, with periodic photographic verification.',
        outcome: 'Evidenced ownership and custody for assets you cannot see daily.',
      },
      {
        title: 'Post-acquisition register integration',
        problem: 'Acquired registers follow different classes, lives and policies.',
        approach: 'AXIQOR Connect maps and validates inherited data. AXIQOR Capital re-applies group policy reproducibly.',
        outcome: 'One register, one policy, with every conversion traceable.',
      },
    ],
    values: [
      { buyer: 'Plant director', statement: 'I know what equipment I have, and where it is, without a manual count.' },
      { buyer: 'CFO', statement: 'Carrying values supported by verified assets, before the auditors ask.' },
      { buyer: 'Industrial asset manager', statement: 'Moves, refurbishments and transfers recorded once, correctly.' },
    ],
    suites: ['assets', 'intelligence', 'assurance', 'capital', 'connect'],
    metaTitle: 'Manufacturing Fixed Asset Verification & Tooling Custody | AXIQOR',
    metaDescription:
      'Verify production equipment, govern tooling at supplier sites and integrate acquired registers with reconciled values.',
    keywords: ['manufacturing fixed asset verification', 'tooling custody management', 'plant asset register', 'post acquisition asset integration', 'industrial asset reconciliation'],
  },
  {
    slug: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    short: 'Healthcare & Life Sciences',
    navDesc: 'Medical equipment, clinical infrastructure',
    image: 'industries/healthcare-medical-imaging',
    imageAlt: "MRI scanner with its patient table in a bright hospital imaging suite, with a control room window and monitors behind.",
    cardLine: 'High-value medical equipment located, maintained and accounted for.',
    buyers: ['Finance director', 'Biomedical engineering director', 'Hospital COO'],
    heroTitle: 'Medical equipment you can find, value and account for.',
    heroSub:
      'Biomedical engineering tracks equipment for safety. Finance tracks it for value. AXIQOR reconciles both views, including warranties, vendor-owned placements and custody.',
    problemTitle: 'Two registers for the same scanner.',
    problem:
      'Biomedical engineering maintains one inventory for safety and maintenance. Finance maintains another for value. Mobile equipment moves between wards. Vendor-owned and leased devices sit beside owned ones. Neither register is wrong. They are simply never reconciled.',
    realities: [
      'High-value imaging and clinical equipment with strict maintenance obligations.',
      'Mobile devices that move between wards, floors and facilities.',
      'Owned, leased, vendor-placed and donated equipment side by side.',
      'Health system restructuring that transfers assets to new operating entities.',
    ],
    pressures: [
      {
        title: 'Accreditation',
        text: 'Accreditation standards, such as CBAHI and JCI, expect a managed medical equipment programme with a complete inventory.',
      },
      {
        title: 'Patient data on devices',
        text: 'Devices that store patient data require evidenced custody through to disposal.',
      },
      {
        title: 'Capital planning',
        text: 'Replacement planning needs accurate age, condition and value. Not estimates.',
      },
    ],
    useCases: [
      {
        title: 'Biomedical-to-finance reconciliation',
        problem: 'The maintenance inventory and the fixed-asset register disagree on count and value.',
        approach: 'AXIQOR matches both sources by serial, with nameplate reads and location as evidence.',
        outcome: 'One reconciled view of clinical equipment for safety and for finance.',
      },
      {
        title: 'Ownership and warranty clarity',
        problem: 'Owned, leased and vendor-placed devices are hard to tell apart.',
        approach: 'Digital Asset Passports record ownership basis, warranty and service contract for each device.',
        outcome: 'Correct capitalization, fewer missed warranty claims.',
      },
      {
        title: 'Transfer to new operating entities',
        problem: 'Restructuring moves equipment and values between entities.',
        approach: 'Frozen register snapshots and approved transfers, written to the evidence chain.',
        outcome: 'Opening registers for each entity that reconcile to the transfer.',
      },
    ],
    values: [
      { buyer: 'Finance director', statement: 'A clinical equipment balance that reconciles to what is on the wards.' },
      { buyer: 'Biomedical engineering director', statement: 'Our inventory and finance’s register finally agree.' },
      { buyer: 'Hospital COO', statement: 'Replacement decisions based on verified age and condition.' },
    ],
    suites: ['assets', 'assurance', 'intelligence', 'spatial', 'connect'],
    metaTitle: 'Medical Equipment Asset Reconciliation for Hospitals | AXIQOR',
    metaDescription:
      'Reconcile biomedical inventories with the fixed-asset register. Ownership, warranty and custody evidence for clinical equipment.',
    keywords: ['medical equipment asset management', 'hospital fixed asset reconciliation', 'biomedical asset inventory', 'clinical equipment custody', 'healthcare asset register'],
  },
  {
    slug: 'transportation-aviation',
    name: 'Airports & Civil Aviation',
    short: 'Airports & Aviation',
    navDesc: 'Airports, terminals, airside systems, rotables',
    image: 'industries/airport-baggage-and-ground-equipment',
    imageAlt: "Conceptual display of airport baggage screening, terminal infrastructure, ground vehicle and equipment components.",
    imageReplacement: 'industries/airport-terminal-ground-operations',
    cardLine: 'Terminal systems, handovers and spares reconciled across every facility.',
    buyers: ['Airport authority', 'Operator COO', 'CFO'],
    heroTitle: 'Terminals, systems and spares reconciled across every facility.',
    heroSub:
      'Airports hand over thousands of assets from contractors, share them under concessions and move spares between facilities. AXIQOR keeps every one accounted for.',
    problemTitle: 'Handover creates the register. Operations erode it.',
    problem:
      'New terminals and lines arrive with contractor asset lists in many formats. Concessions split ownership and responsibility. Spares and rotables circulate between sites and repair shops. Within a few years, the register no longer describes the facility.',
    realities: [
      'Baggage systems, boarding bridges, screening equipment and terminal IT across facilities.',
      'Contractor handovers of new-build programmes with thousands of assets each.',
      'Concession and PPP arrangements that split ownership, operation and maintenance.',
      'Rotables and spares moving between stores, sites and external repair.',
    ],
    pressures: [
      {
        title: 'Privatization and concessions',
        text: 'Concession models require asset-level clarity on what transfers, to whom, and at what value.',
      },
      {
        title: 'Capital programme accountability',
        text: 'Large new-build programmes face scrutiny on capitalization and on what was actually delivered.',
      },
      {
        title: 'Security-sensitive equipment',
        text: 'Screening and security systems require demonstrable custody and status.',
      },
    ],
    useCases: [
      {
        title: 'Contractor handover and capitalization',
        problem: 'As-built asset lists arrive late, incomplete and in inconsistent formats.',
        approach: 'AXIQOR Connect validates handover data. Field verification confirms existence and location before capitalization.',
        outcome: 'A capitalized register that matches what was delivered.',
      },
      {
        title: 'Concession asset registers',
        problem: 'Grantor and operator each keep partial records of the same assets.',
        approach: 'Shared Digital Asset Passports with role-based views and an evidence chain both parties can verify.',
        outcome: 'One agreed register across the concession.',
      },
      {
        title: 'Rotables and spares verification',
        problem: 'High-value spares are lost between stores, sites and repair vendors.',
        approach: 'Custody transfers to stores, sites and repair vendors, with verification on return.',
        outcome: 'Spares you can locate, and value, at any time.',
      },
    ],
    values: [
      { buyer: 'Airport authority', statement: 'A register of public infrastructure that matches what was built.' },
      { buyer: 'Operator COO', statement: 'Every system and spare located, across every facility.' },
      { buyer: 'CFO', statement: 'Capitalization supported by verified delivery, not contractor lists alone.' },
    ],
    suites: ['assets', 'spatial', 'assurance', 'connect', 'capital'],
    metaTitle: 'Airport & Civil Aviation Asset Assurance | AXIQOR',
    metaDescription:
      'Contractor handover, concession registers and spares verification for airports and civil aviation. Reconciled and evidenced.',
    keywords: ['airport asset management', 'airport asset register', 'contractor handover capitalization', 'concession asset register', 'rotables verification'],
  },
  // ---- Target sectors (added in the visual enhancement). Target-market framing only: no customer references,
  // accreditations or sector certifications are implied. Content to be validated with sector specialists.
  {
    slug: 'aerospace-defense',
    name: 'Aerospace & Defense',
    short: 'Aerospace & Defense',
    navDesc: 'Aircraft, sensitive equipment, tooling, spares',
    image: 'industries/defense-aircraft-asset-inspection',
    imageAlt: "Technician inspecting an open equipment compartment on a military aircraft inside a hangar.",
    cardLine: 'Sensitive, serialised equipment with custody you can demonstrate.',
    targetSector: true,
    buyers: ['Programme director', 'CFO', 'Head of security'],
    heroTitle: 'Serialised, sensitive and long-lived. Accounted for at every handover.',
    heroSub:
      'Aerospace and defense organisations hold equipment that is high in value, controlled in use and in service for decades. AXIQOR is designed to keep identity, custody and value aligned across that life.',
    problemTitle: 'Custody changes faster than the record does.',
    problem:
      'Equipment moves between programmes, depots, contractors and repair facilities. Each move is a custody event, and each one is a chance for the register, the programme record and the physical item to drift apart. For controlled items, that drift is a security question as well as a financial one.',
    realities: [
      'Serialised components, line-replaceable units and ground support equipment across sites.',
      'Programme-funded assets with ownership split between the organisation, government and contractors.',
      'Special tooling and test equipment that must be located and calibrated.',
      'Items whose handling, storage and disclosure are restricted.',
    ],
    pressures: [
      {
        title: 'Industrial localization',
        text: 'National localization programmes raise the volume of in-country assets, tooling and contractor-held property that must be tracked.',
      },
      {
        title: 'Controlled items',
        text: 'Equipment subject to export-control or end-use conditions needs demonstrable custody and location.',
      },
      {
        title: 'Programme accountability',
        text: 'Government-furnished and programme-funded assets must be reported accurately to the funding authority.',
      },
    ],
    useCases: [
      {
        title: 'Custody chain for controlled equipment',
        problem: 'Controlled items change hands between depots, contractors and repair facilities without a single verifiable record.',
        approach: 'Digital Asset Passports record each custodian and transfer on the evidence chain, with verification at receipt.',
        outcome: 'A custody history that can be checked independently.',
      },
      {
        title: 'Contractor-held property',
        problem: 'Assets held by contractors are reported from their records, not verified against yours.',
        approach: 'Scoped verification campaigns confirm existence, condition and location at contractor sites.',
        outcome: 'Contractor-held property reconciled to the programme register.',
      },
      {
        title: 'Tooling and test equipment',
        problem: 'Special tooling is costly, scarce and often impossible to locate when a programme needs it.',
        approach: 'Spatial records and periodic verification keep tooling located and linked to programmes.',
        outcome: 'Tooling you can find, and value, when a programme needs it.',
      },
    ],
    values: [
      { buyer: 'Programme director', statement: 'Every programme asset located and attributed.' },
      { buyer: 'CFO', statement: 'Programme-funded and owned assets separated and valued correctly.' },
      { buyer: 'Head of security', statement: 'Custody of controlled items that can be demonstrated.' },
    ],
    suites: ['assets', 'trust', 'spatial', 'assurance', 'capital'],
    metaTitle: 'Aerospace & Defense Asset Custody and Assurance | AXIQOR',
    metaDescription:
      'Custody, location and value of serialised and controlled aerospace and defense equipment, with verifiable evidence across every handover.',
    keywords: ['defense asset tracking', 'aerospace asset register', 'controlled equipment custody', 'contractor-held property', 'tooling tracking'],
  },
  {
    slug: 'oil-gas-petrochemicals',
    name: 'Oil, Gas & Petrochemicals',
    short: 'Oil, Gas & Petrochemicals',
    navDesc: 'Plants, pipelines, rotating equipment, spares',
    image: 'industries/oil-gas-refinery',
    imageAlt: "Oil refinery at dusk with lit distillation columns, insulated process piping, storage tanks and a flare stack.",
    cardLine: 'Plant, pipeline and spares registers that match the facility.',
    targetSector: true,
    buyers: ['VP Operations', 'CFO', 'Head of asset integrity'],
    heroTitle: 'The plant as built, as maintained and as booked. In one record.',
    heroSub:
      'Refineries, gas plants and pipelines carry vast registers of equipment and spares. AXIQOR is designed to reconcile maintenance systems, the fixed-asset register and what is physically installed.',
    problemTitle: 'Maintenance knows the tag. Finance knows the cost. They rarely match.',
    problem:
      'Equipment is tagged in the maintenance system, capitalized under a project code and replaced under a work order. Turnarounds and expansions add thousands of items at once. Over time, the asset register, the maintenance hierarchy and the plant itself describe three different facilities.',
    realities: [
      'Rotating and static equipment tracked by tag in maintenance systems.',
      'Capital projects and turnarounds that add or replace equipment in large batches.',
      'Critical and insurance spares held across warehouses and sites.',
      'Joint ventures with shared ownership of facilities.',
    ],
    pressures: [
      {
        title: 'Impairment and lifecycle accounting',
        text: 'Price cycles and energy transition plans put the carrying value and useful life of facilities under review.',
      },
      {
        title: 'Joint-venture reporting',
        text: 'Partners expect asset-level clarity on what each party owns and funds.',
      },
      {
        title: 'Industrial cybersecurity',
        text: 'Operational technology security programmes start from an accurate inventory of what is connected.',
      },
    ],
    useCases: [
      {
        title: 'Maintenance-to-ledger reconciliation',
        problem: 'Equipment tags in the maintenance system do not map cleanly to capitalized assets.',
        approach: 'AXIQOR matches tags, serials and cost records and raises exceptions with field evidence.',
        outcome: 'A mapped hierarchy between the plant and the books.',
      },
      {
        title: 'Turnaround and project capitalization',
        problem: 'Equipment installed during a turnaround stays in construction-in-progress for months.',
        approach: 'Verification of installed equipment against project records triggers capitalization with evidence.',
        outcome: 'Assets capitalized when they enter service.',
      },
      {
        title: 'Critical spares verification',
        problem: 'High-value spares are recorded in several warehouses and found in none.',
        approach: 'Scoped verification campaigns with visual identification confirm spares by serial and location.',
        outcome: 'Critical spares located and valued.',
      },
    ],
    values: [
      { buyer: 'VP Operations', statement: 'One record of what is installed, across every unit.' },
      { buyer: 'CFO', statement: 'Capitalization and impairment based on verified equipment.' },
      { buyer: 'Head of asset integrity', statement: 'Equipment history that follows the physical item.' },
    ],
    suites: ['assets', 'intelligence', 'connect', 'capital', 'assurance'],
    metaTitle: 'Oil, Gas & Petrochemicals Asset Assurance | AXIQOR',
    metaDescription:
      'Reconcile maintenance systems, the fixed-asset register and installed plant equipment for refineries, gas plants and pipelines.',
    keywords: ['oil and gas asset register', 'refinery asset verification', 'turnaround capitalization', 'critical spares verification', 'plant asset reconciliation'],
  },
  {
    slug: 'digital-infrastructure',
    name: 'Cybersecurity & Digital Infrastructure',
    short: 'Digital Infrastructure',
    navDesc: 'Data centres, cloud hardware, security appliances',
    image: 'industries/digital-infrastructure-server-network',
    imageAlt: "Enterprise server chassis, network switches and a compact hardware appliance connected by colored cables.",
    cardLine: 'Know every device in the estate, and prove what happened to it.',
    targetSector: true,
    buyers: ['CISO', 'Data centre director', 'CFO'],
    heroTitle: 'You cannot secure what you cannot find.',
    heroSub:
      'Data centres, security operations and managed infrastructure depend on an accurate inventory of hardware. AXIQOR is designed to tie each device to its location, owner, value and evidence trail.',
    problemTitle: 'Discovery tools see what is switched on. Auditors ask about everything.',
    problem:
      'Network discovery finds devices that are connected and running. It misses spares, decommissioned hardware awaiting disposal and equipment in transit. Those are the items that matter most when data-bearing devices leave the estate.',
    realities: [
      'Servers, storage, network and security appliances across halls, colocation sites and edge locations.',
      'Hardware refresh cycles that create large volumes of retired, data-bearing equipment.',
      'Customer-owned and provider-owned equipment side by side in the same facility.',
      'Cryptographic hardware with its own lifecycle and custody requirements.',
    ],
    pressures: [
      {
        title: 'National cybersecurity controls',
        text: 'Frameworks such as the NCA Essential Cybersecurity Controls in Saudi Arabia include asset management requirements.',
      },
      {
        title: 'Secure disposal',
        text: 'Retired data-bearing devices need a documented custody chain through sanitization and disposal.',
      },
      {
        title: 'Cryptographic transition planning',
        text: 'Planning a move to post-quantum algorithms starts with knowing which systems and hardware use which cryptography.',
      },
    ],
    useCases: [
      {
        title: 'Hardware inventory reconciliation',
        problem: 'Discovery data, the CMDB and the fixed-asset register disagree on what exists.',
        approach: 'AXIQOR reconciles the three sources and verifies the differences physically.',
        outcome: 'One inventory of hardware, connected or not.',
      },
      {
        title: 'Data-bearing device disposal',
        problem: 'Retired drives and appliances leave the estate without a verifiable trail.',
        approach: 'Digital Asset Passports record each custody step through sanitization and disposal on the evidence chain.',
        outcome: 'A disposal record that can be checked independently.',
      },
      {
        title: 'Cryptographic hardware inventory',
        problem: 'Security modules and appliances are tracked in separate spreadsheets, if at all.',
        approach: 'Cryptographic hardware is registered with location, custodian and lifecycle state.',
        outcome: 'An inventory that supports cryptographic transition planning.',
      },
    ],
    values: [
      { buyer: 'CISO', statement: 'An asset inventory that includes what discovery cannot see.' },
      { buyer: 'Data centre director', statement: 'Every device located, by hall, rack and owner.' },
      { buyer: 'CFO', statement: 'Hardware refresh and disposal reflected correctly in the books.' },
    ],
    suites: ['assets', 'trust', 'spatial', 'connect', 'assurance'],
    metaTitle: 'Data Centre & Security Hardware Asset Assurance | AXIQOR',
    metaDescription:
      'Reconcile discovery data, CMDB and the asset register for data centres and security infrastructure, with verifiable custody through disposal.',
    keywords: ['data centre asset management', 'hardware asset inventory', 'secure IT asset disposal', 'CMDB reconciliation', 'cryptographic inventory'],
  },
  {
    slug: 'transportation-logistics',
    name: 'Transportation & Logistics',
    short: 'Transportation & Logistics',
    navDesc: 'Ports, rail, fleets, warehouses, containers',
    image: 'industries/transportation-container-port',
    imageAlt: "Container ship moored under ship-to-shore gantry cranes at a port quay, with stacked containers and terminal trucks at dusk.",
    cardLine: 'Mobile and fixed assets reconciled across ports, rail and depots.',
    targetSector: true,
    buyers: ['COO', 'CFO', 'Head of fleet'],
    heroTitle: 'Assets that move, and assets that stay. One record for both.',
    heroSub:
      'Ports, rail operators and logistics networks run fixed infrastructure and mobile equipment across many sites. AXIQOR is designed to reconcile both with the register and keep the evidence.',
    problemTitle: 'Mobile equipment does not stay where the register says.',
    problem:
      'Handling equipment, rolling stock and vehicles move between terminals, depots and workshops. Infrastructure is built under concessions and handed over by contractors. The register falls behind both.',
    realities: [
      'Cranes, handling equipment and terminal systems at ports.',
      'Rolling stock, signalling and track assets across rail networks.',
      'Vehicle fleets and warehouse equipment across depots.',
      'Concession and PPP arrangements that split ownership and maintenance.',
    ],
    pressures: [
      {
        title: 'Logistics expansion programmes',
        text: 'Large national logistics investments add infrastructure faster than registers are updated.',
      },
      {
        title: 'Concessions',
        text: 'Concession models require asset-level clarity on what transfers, to whom, and at what value.',
      },
      {
        title: 'Utilization and capital efficiency',
        text: 'Boards ask whether mobile equipment is where it is needed, and whether it is used.',
      },
    ],
    useCases: [
      {
        title: 'Mobile equipment verification',
        problem: 'Handling equipment and vehicles are recorded at one site and found at another.',
        approach: 'Periodic verification with location and visual evidence updates each Digital Asset Passport.',
        outcome: 'A register that follows the equipment.',
      },
      {
        title: 'Infrastructure handover',
        problem: 'New terminals and lines arrive with contractor asset lists in many formats.',
        approach: 'AXIQOR Connect validates handover data and field verification confirms it before capitalization.',
        outcome: 'A capitalized register that matches what was delivered.',
      },
      {
        title: 'Concession asset registers',
        problem: 'Grantor and operator each keep partial records of the same assets.',
        approach: 'Shared Digital Asset Passports with role-based views and an evidence chain both parties can verify.',
        outcome: 'One agreed register across the concession.',
      },
    ],
    values: [
      { buyer: 'COO', statement: 'Equipment located across every terminal, depot and line.' },
      { buyer: 'CFO', statement: 'Capitalization supported by verified delivery.' },
      { buyer: 'Head of fleet', statement: 'Fleet records that match the vehicles.' },
    ],
    suites: ['assets', 'spatial', 'connect', 'capital', 'assurance'],
    metaTitle: 'Ports, Rail & Logistics Asset Assurance | AXIQOR',
    metaDescription:
      'Verify mobile equipment, validate infrastructure handovers and agree concession registers across ports, rail and logistics networks.',
    keywords: ['port asset management', 'rail asset register', 'fleet asset verification', 'logistics asset tracking', 'concession asset register'],
  },
  {
    slug: 'renewable-energy-solar',
    name: 'Renewable Energy & Solar',
    short: 'Renewable Energy & Solar',
    navDesc: 'Solar parks, inverters, trackers, storage',
    image: 'industries/renewable-energy-solar-farm',
    imageAlt: "Utility-scale solar farm in a desert, with rows of photovoltaic panels and grey inverter cabinets on a concrete pad.",
    cardLine: 'Every panel string, inverter and battery accounted for across the portfolio.',
    buyers: ['Asset manager', 'CFO', 'Head of operations'],
    heroTitle: 'Gigawatt portfolios. Asset-level certainty.',
    heroSub:
      'Solar and storage portfolios are built from hundreds of thousands of serialised components spread across remote sites. AXIQOR gives every one of them an identity, a location, a value and a verifiable history.',
    problemTitle: 'Components are replaced in the field faster than the register can follow.',
    problem:
      'Panels, inverters, trackers and batteries are swapped under warranty, repowered and relocated across a portfolio. Each change affects component value, warranty position and the financial model behind the project. When records lag the field, lenders, auditors and acquirers see the gap first.',
    realities: [
      'Hundreds of thousands of serialised modules, strings, combiner boxes and inverters per site.',
      'Remote desert and rural sites with harsh conditions and limited on-site staff.',
      'Warranty replacements, repowering and storage additions that change the asset base over time.',
      'Projects owned through special-purpose vehicles, with lender and investor reporting obligations.',
    ],
    pressures: [
      {
        title: 'Project finance and investors',
        text: 'Lenders, tax-equity investors and acquirers test the asset base at component level before they commit capital.',
      },
      {
        title: 'Component accounting',
        text: 'Inverters, batteries and trackers have different useful lives from the modules they serve, and must be depreciated accordingly.',
      },
      {
        title: 'Critical infrastructure security',
        text: 'Generation assets connected to the grid fall within national cybersecurity expectations for asset inventory and record integrity.',
      },
    ],
    useCases: [
      {
        title: 'Portfolio-wide component register',
        problem: 'Serial numbers for modules, inverters and batteries sit in commissioning files, not in the register.',
        approach: 'AXIQOR Intelligence reads nameplates and labels in the field. Each component receives a Digital Asset Passport linked to its site, string and project.',
        outcome: 'A component-level register for every site, with photographic evidence behind each record.',
      },
      {
        title: 'Warranty and replacement control',
        problem: 'Replaced components stay on the books and warranty claims are missed.',
        approach: 'Replacements are recorded as custody events. AXIQOR Assurance raises derecognition and warranty exceptions with the supporting evidence.',
        outcome: 'Accurate component values and a clear view of warranty position across the fleet.',
      },
      {
        title: 'Transaction-ready asset base',
        problem: 'A refinancing or portfolio sale needs a defensible, valued asset base quickly.',
        approach: 'Scoped verification campaigns confirm existence, location and condition, then AXIQOR Capital reconciles values to the books.',
        outcome: 'An evidenced asset base that lenders, buyers and auditors can test for themselves.',
      },
    ],
    values: [
      { buyer: 'Asset manager', statement: 'Every component on every site, identified and located.' },
      { buyer: 'CFO', statement: 'Component values and depreciation that match the portfolio as it stands.' },
      { buyer: 'Head of operations', statement: 'Replacements and warranty claims that never fall through the gaps.' },
    ],
    suites: ['intelligence', 'assets', 'spatial', 'capital', 'assurance'],
    metaTitle: 'Renewable Energy & Solar Asset Intelligence | AXIQOR',
    metaDescription:
      'Component-level registers, warranty control and transaction-ready asset evidence for solar and storage portfolios.',
    keywords: ['solar asset management', 'renewable energy asset register', 'solar component tracking', 'inverter warranty management', 'solar portfolio due diligence'],
  },
  {
    slug: 'space-satellite',
    name: 'Space & Satellite',
    short: 'Space & Satellite',
    navDesc: 'Ground stations, satellites, launch and test equipment',
    image: 'industries/space-satellite-ground-station',
    imageAlt: "Satellite ground station antennas tracking a communications satellite.",
    cardLine: 'Ground and orbital assets with a record that lasts their lifetime.',
    targetSector: true,
    buyers: ['CTO', 'CFO', 'Programme director'],
    heroTitle: 'Some assets cannot be inspected. Their record has to be right.',
    heroSub:
      'Satellite operators and space programmes manage assets on the ground and in orbit, over very long lifetimes. AXIQOR is designed to keep identity, value and evidence aligned from build to end of life.',
    problemTitle: 'Once it launches, the record is all you can audit.',
    problem:
      'Ground stations, test equipment and spares can be verified in the field. Satellites cannot. Their value, useful life and status rest on build records, launch documentation and telemetry. Those records need to stay intact for as long as the asset is in service.',
    realities: [
      'Ground station antennas, RF chains and network equipment across sites.',
      'Satellites with long service lives and complex capitalization.',
      'Test, integration and launch support equipment shared between programmes.',
      'Records that must remain trustworthy for decades.',
    ],
    pressures: [
      {
        title: 'National space programmes',
        text: 'Growing national space investment brings accountability for programme-funded assets.',
      },
      {
        title: 'Long-lived records',
        text: 'Evidence created today may need to be verified long after current cryptography has changed.',
      },
      {
        title: 'Capitalization and impairment',
        text: 'Launch outcomes, anomalies and end-of-life decisions change the carrying value of orbital assets.',
      },
    ],
    useCases: [
      {
        title: 'Ground segment verification',
        problem: 'Ground station equipment is spread across remote sites with few on-site staff.',
        approach: 'Scoped verification campaigns with visual identification build passports for ground equipment.',
        outcome: 'A verified ground segment register.',
      },
      {
        title: 'Orbital asset records',
        problem: 'Satellite value and status depend on documents held across engineering, finance and operations.',
        approach: 'A Digital Asset Passport links build, launch and operational evidence to the financial record.',
        outcome: 'One evidenced record per spacecraft.',
      },
      {
        title: 'Long-term record integrity',
        problem: 'Asset records must remain verifiable over service lives measured in decades.',
        approach: 'Hash-linked evidence with a cryptographic design intended to support algorithm transition.',
        outcome: 'Records designed to stay verifiable as cryptography evolves.',
      },
    ],
    values: [
      { buyer: 'CTO', statement: 'Ground and space segments in one asset record.' },
      { buyer: 'CFO', statement: 'Orbital asset values supported by evidence.' },
      { buyer: 'Programme director', statement: 'Shared equipment attributed to the right programme.' },
    ],
    suites: ['assets', 'trust', 'capital', 'spatial', 'assurance'],
    metaTitle: 'Space & Satellite Asset Records and Assurance | AXIQOR',
    metaDescription:
      'Verified ground segment registers and evidenced orbital asset records, designed to remain verifiable over long service lives.',
    keywords: ['satellite asset management', 'ground station asset register', 'space asset accounting', 'long-term record integrity', 'orbital asset valuation'],
  },
];

/** Display order for cards and navigation. */
const ORDER = [
  'banking-financial-services', 'telecommunications', 'transportation-aviation', 'aerospace-defense',
  'government-public-sector', 'energy-utilities', 'oil-gas-petrochemicals', 'renewable-energy-solar', 'digital-infrastructure',
  'manufacturing-industrial', 'healthcare-life-sciences', 'transportation-logistics',
];
// Deferred by naela (2026-12-09): 'space-satellite' stays in `all` but is not published as a route
// until it is approved. Add it back to ORDER to restore the page.
export const industries: Industry[] = ORDER.map((slug) => all.find((i) => i.slug === slug)!);

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
