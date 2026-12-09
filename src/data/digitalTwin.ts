/**
 * Spatial Intelligence & Digital Twin: shared copy for the homepage feature, /solutions/digital-twin/,
 * the Technology section and industry applications (naela directive, 2026-12-09).
 *
 * Source of truth for capabilities: naela's list of implemented features (2D Floor Plan Studio, multi-storey
 * 3D, automatic 2D-to-3D geometry, asset placement, Digital Asset Passport link, walkthrough, exploded,
 * isolation and cutaway views, orthographic and directional views, asset selection and inspection, location
 * discrepancy and unplaced-asset detection, spatial onboarding, BIM/IFC import and rendering).
 * Never claim: live IoT synchronization, predictive simulation, automated LiDAR or scan reconstruction,
 * manufacturer-accurate equipment models, or financial overlays rendered inside the 3D viewer.
 * Never publish internal schema numbers, acceptance labels or engineering terminology.
 *
 * Screens: `shot` is the slot for a real AXIQOR application screenshot (synthetic demo data only), at
 * public/images/digital-twin/<name>.webp. Until it is supplied, the page shows `fallback`, an approved
 * library photograph with its own alt text.
 */
export type Shot = { name: string; alt: string; fallback: { name: string; alt: string; position?: string } };

const photo = {
  network: { name: 'hero/enterprise-asset-trust-hero', alt: 'Conceptual illustration connecting aircraft, telecom towers, industrial pumps, a financial building, data centre and power infrastructure to a central processor.' },
  government: { name: 'industries/government-facility-inspection', alt: 'Facilities inspector in a hard hat using a tablet outside a contemporary government-style building.' },
  spatial: { name: 'platform/spatial-infrastructure-map', alt: 'Rugged tablet displaying an aerial map beside an industrial valve, binder and metal identification plate.' },
  datacenter: { name: 'industries/digital-infrastructure-server-network', alt: 'Enterprise server chassis, network switches and a compact hardware appliance connected by colored cables.' },
  hangar: { name: 'industries/defense-aircraft-asset-inspection', alt: 'Technician inspecting an open equipment compartment on a military aircraft inside a hangar.' },
  tagged: { name: 'platform/assets-tagged-precision-components', alt: 'Machined actuator-like component, rugged electronic module, metal identification tag and fasteners on a dark surface.' },
  refinery: { name: 'industries/oil-gas-refinery', alt: 'Oil refinery at dusk with lit distillation columns, insulated process piping, storage tanks and a flare stack.' },
  robotics: { name: 'industries/manufacturing-robotics', alt: 'Articulated robotic arm loading machined metal parts beside an enclosed CNC machining cell on a factory production line.' },
  cutaway: { name: 'flagship/digital-twin-building-cutaway', alt: 'Conceptual cutaway of a multi-storey building showing offices, a server room and a pump plant, with location markers on individual assets. Marketing illustration, not a product screenshot.' },
  airport: { name: 'industries/airport-baggage-and-ground-equipment', alt: 'Conceptual display of airport baggage screening, terminal infrastructure, ground vehicle and equipment components.' },
};

export const shots: Record<string, Shot> = {
  building: { name: 'digital-twin/multi-storey-building', alt: 'AXIQOR Spatial showing a complete multi-storey building as an interactive 3D digital twin (synthetic demonstration data).', fallback: photo.cutaway },
  hierarchy: { name: 'digital-twin/facility-hierarchy', alt: 'AXIQOR Spatial facility hierarchy of sites, buildings, floors and rooms (synthetic demonstration data).', fallback: photo.refinery },
  floorplan: { name: 'digital-twin/floor-plan-studio', alt: 'AXIQOR 2D Floor Plan Studio with rooms and placed physical assets on one floor (synthetic demonstration data).', fallback: photo.spatial },
  exploded: { name: 'digital-twin/exploded-view', alt: 'Exploded 3D view separating each floor of a building in AXIQOR Spatial (synthetic demonstration data).', fallback: photo.airport },
  isolation: { name: 'digital-twin/floor-isolation', alt: 'A single floor isolated in the AXIQOR 3D digital twin, with assets shown in place (synthetic demonstration data).', fallback: photo.robotics },
  walkthrough: { name: 'digital-twin/walkthrough', alt: 'Interactive walkthrough inside a building in the AXIQOR digital twin (synthetic demonstration data).', fallback: photo.datacenter },
  asset: { name: 'digital-twin/asset-selection', alt: 'A physical asset selected in the AXIQOR 3D view with its properties open (synthetic demonstration data).', fallback: photo.hangar },
  passport: { name: 'digital-twin/asset-passport', alt: 'Digital Asset Passport opened from an asset in the AXIQOR digital twin (synthetic demonstration data).', fallback: photo.tagged },
  bim: { name: 'digital-twin/bim-ifc-model', alt: 'A building model imported from IFC and rendered in AXIQOR Spatial (synthetic demonstration data).', fallback: photo.government },
};

export const twin = {
  category: 'Spatial Intelligence & Digital Twin Technology',
  headline: 'Your Physical Enterprise. Digitally Reconstructed.',
  support:
    'AXIQOR Spatial connects buildings, facilities and physical assets within interactive digital environments, bringing spatial intelligence, asset identity and enterprise governance into a unified platform.',

  /** Homepage feature section. */
  home: {
    eyebrow: 'Spatial Intelligence & Digital Twin',
    title: 'See Your Enterprise in Every Dimension.',
    sub: 'Transform facility layouts into interactive digital environments. Navigate buildings, explore individual floors and connect physical equipment to its Digital Asset Passport.',
    highlights: [
      'Interactive 2D Floor Mapping',
      'Multi-Storey 3D Digital Twins',
      'BIM & Facility Intelligence',
      'Digital Asset Passport Integration',
      'Spatial Asset Verification',
      'Location Integrity',
    ],
  },

  /** Building → floor → asset → passport. */
  journey: [
    { k: 'Building', t: 'The complete facility', d: 'Multi-storey composition of the whole building.' },
    { k: 'Floor', t: 'One floor, isolated', d: 'Exploded, isolated and cutaway views of each level.' },
    { k: 'Asset', t: 'The physical asset', d: 'Select equipment in place and inspect its properties.' },
    { k: 'Passport', t: 'Its Digital Asset Passport', d: 'Identity, custody, verification and financial records.' },
  ],

  /** Technology workflow. */
  workflow: [
    'Facility and floor information',
    'Spatial Onboarding',
    '2D Floor Plan Studio',
    '3D Building Composition',
    'Interactive Digital Twin',
    'Digital Asset Passport',
    'Enterprise Asset Assurance',
  ],
  workflowAlt: 'BIM / IFC building model import',

  /** Solution page: /solutions/digital-twin/ */
  page: {
    metaTitle: 'Enterprise Digital Twin & Spatial Asset Intelligence | AXIQOR',
    metaDescription:
      'Interactive 2D floor plans, multi-storey 3D digital twins and BIM/IFC models, with every physical asset linked to its Digital Asset Passport.',
    title: 'Enterprise Digital Twin & Spatial Asset Intelligence',
    heroTitle: 'From Physical Infrastructure to Intelligent Digital Environments.',
    heroSub:
      'Reconstruct buildings and facilities as interactive, asset-linked digital twins. Move from an entire building to a single piece of equipment, and from that equipment to its verified record.',
    sections: [
      {
        id: 'spatial-intelligence',
        eyebrow: 'Spatial Intelligence',
        title: 'Every asset in its place.',
        text: 'AXIQOR models the facility hierarchy of sites, buildings, floors and rooms, and places each physical asset within it. Location becomes structured, governed information rather than a free-text field.',
        points: ['Facility hierarchy of sites, buildings, floors and rooms.', 'Governed asset locations within that hierarchy.', 'Spatial onboarding that guides each facility into the model and assesses its readiness.'],
        shot: 'hierarchy',
      },
      {
        id: 'floor-plan-studio',
        eyebrow: '2D Floor Plan Studio',
        title: 'Interactive facility layouts.',
        text: 'Draw and maintain floor layouts in the 2D Floor Plan Studio, then place physical equipment on them under the same governance as every other change to the asset record.',
        points: ['Interactive 2D floor layouts with rooms and spaces.', 'Governed placement of physical assets on each floor.', 'Detection of assets that have not yet been placed.'],
        shot: 'floorplan',
      },
      {
        id: 'interactive-3d',
        eyebrow: 'Interactive 3D Digital Twin',
        title: 'The whole building, in three dimensions.',
        text: 'AXIQOR generates 3D building geometry automatically from the 2D plans and composes multi-storey buildings that can be explored from any angle.',
        points: ['Automatic 2D-to-3D building geometry.', 'Multi-storey building composition.', 'Exploded floor views, floor isolation and cutaway views.', 'Interactive walkthrough navigation.', 'Orthographic and directional views.'],
        shot: 'exploded',
        extra: ['isolation', 'walkthrough'],
      },
      {
        id: 'bim-ifc',
        eyebrow: 'BIM & IFC Intelligence',
        title: 'Bring in the building model you already have.',
        text: 'Building models in the open IFC format can be imported and rendered in AXIQOR Spatial, giving physical assets the context of the facility’s design geometry.',
        points: ['Import of building models in IFC format.', 'Rendering of the imported model alongside AXIQOR’s own spatial data.', 'Scope of supported model content confirmed in the enterprise technical briefing.'],
        shot: 'bim',
      },
      {
        id: 'asset-linked',
        eyebrow: 'Asset-Linked Digital Twins',
        title: 'Not a 3D object. A verified asset.',
        text: 'Select a piece of equipment in the twin and inspect its properties, then open its Digital Asset Passport: identity, custody, verification history and financial record, in one place.',
        points: ['Asset selection and property inspection in 2D and 3D.', 'Direct navigation to the Digital Asset Passport.', 'Location discrepancy detection when recorded and observed locations disagree.'],
        shot: 'asset',
        passport: true,
      },
      {
        id: 'assurance',
        eyebrow: 'Enterprise Asset Assurance',
        title: 'Spatial truth, connected to everything else.',
        text: 'Location is one of the six dimensions of the Asset Truth Architecture. In AXIQOR, spatial information sits on the same Digital Asset Passport and evidence chain as the asset’s physical, financial, operational and cryptographic records, so a location exception is raised and governed like any other.',
        points: ['Spatial data on the same Digital Asset Passport as financial and operational records.', 'Location exceptions governed through the same approval workflows.', 'Changes recorded on the hash-linked evidence chain within the Post-Quantum Ready Architecture.'],
        shot: 'passport',
      },
    ],
  },

  /** Industry applications. Keys are industry slugs. */
  industries: {
    'aerospace-defense': 'Hangars, maintenance bays and controlled stores mapped floor by floor, with sensitive equipment placed and verified in its authorized location.',
    'government-public-sector': 'Public buildings and estates reconstructed as digital twins, so every asset on the register can be located on a floor and in a room.',
    'transportation-aviation': 'Terminals, baggage halls and technical rooms modelled as multi-storey twins, with distributed equipment placed where it operates.',
    telecommunications: 'Exchanges, data halls and technical buildings mapped room by room, with network equipment linked to its Digital Asset Passport.',
    'banking-financial-services': 'Branches, data centres and head offices modelled floor by floor, so high-value equipment is located and accounted for.',
    'healthcare-life-sciences': 'Departments and imaging suites mapped across complex hospital floors, with medical equipment placed and traceable to its record.',
    'energy-utilities': 'Substation buildings, control rooms and plant facilities modelled with equipment placed in context.',
    'renewable-energy-solar': 'Control buildings, inverter stations and storage facilities mapped, with equipment linked to its asset record.',
    'oil-gas-petrochemicals': 'Plant buildings, control rooms and warehouses modelled so critical equipment and spares are located and verified.',
    'manufacturing-industrial': 'Production halls and stores mapped as digital twins, with machinery and tooling placed on the floor where it works.',
    'transportation-logistics': 'Warehouses, depots and terminal buildings mapped, with handling equipment located and verified.',
    'digital-infrastructure': 'Data halls and network rooms modelled floor by floor, with technical equipment linked to its Digital Asset Passport.',
  } as Record<string, string>,
};
