/**
 * Global site configuration.
 * Edit this file to change brand facts, navigation, footer and calls to action.
 * Anything marked TBD is rendered as a visible placeholder until replaced.
 */

export type { Status } from './types';

export const site = {
  name: 'AXIQOR',
  legalEntity: 'Allure Essence LLC',
  category: 'Enterprise Asset Intelligence & Assurance',
  /** Lead brand line. Qualified wording: AXIQOR describes a post-quantum direction, not a validated state. */
  brandLine: 'Asset Intelligence & Assurance for the Post-Quantum Era',
  supportingLines: [
    'Protecting high-value and sensitive enterprise assets.',
    'Built for critical infrastructure and trusted asset governance.',
    'Where physical assets, financial control and cryptographic trust converge.',
    'Enterprise asset assurance for the post-quantum era.',
    'Verifiable asset intelligence for high-security environments.',
  ],
  taglinePrimary: 'Beyond Asset Management. Engineering Enterprise Trust.',
  taglineSecondary: 'Intelligent Assets. Verifiable Trust. Future-Ready Security.',
  positioning:
    'AXIQOR unifies physical, financial and operational asset intelligence within a cryptographically verifiable enterprise ecosystem for complex organizations and critical infrastructure.',
  defaultDescription:
    'AXIQOR is the Enterprise Asset Intelligence & Assurance platform for high-value, sensitive assets: verified in the field, reconciled in the books and protected by cryptographic evidence.',
  locale: 'en',
  dir: 'ltr' as 'ltr' | 'rtl',
  /**
   * Contact details. TEMPORARY (naela, 2026-12-09): one interim email and phone for every enquiry type.
   * Change them here only; every page reads from this block.
   */
  contact: {
    email: 'drnaela@alluressences.com',
    /** Added by naela, 2026-12-09. Shown alongside the interim email. */
    adminEmail: 'admin@axiqor.tech',
    phone: '+1 786 687 2440',
    phoneHref: 'tel:+17866872440',
    salesEmail: 'drnaela@alluressences.com',
    securityEmail: 'drnaela@alluressences.com',
    partnersEmail: 'drnaela@alluressences.com',
    headquarters: 'Wyoming, USA',
    addressRegion: 'WY',
    addressCountry: 'US',
    regionalOffice: '[GCC OFFICE: TBD]',
  },
  social: {
    linkedin: '', // e.g. https://www.linkedin.com/company/axiqor
  },
  /**
   * Lead form endpoint. Set PUBLIC_FORM_ENDPOINT at build time to any HTTPS endpoint
   * that accepts a POST of form data (CRM webhook, Formspree, HubSpot, Azure Function, etc.).
   */
  formEndpoint: (import.meta.env?.PUBLIC_FORM_ENDPOINT as string | undefined) || '',
  /** When true, [STATUS: TBD] / [EVIDENCE: TBD] markers are highlighted on the page. */
  highlightPlaceholders: false,
};

export const ctas = {
  demo: { label: 'Request Enterprise Demo', href: '/contact/?intent=demo' },
  expert: { label: 'Talk to an Expert', href: '/contact/?intent=expert' },
  briefing: { label: 'Request Technical Briefing', href: '/contact/?intent=briefing' },
  partner: { label: 'Become a Partner', href: '/contact/?intent=partner' },
  resource: { label: 'Request this paper', href: '/contact/?intent=resource' },
} as const;

export type NavItem = { label: string; href: string; desc?: string };
export type NavGroup = { label: string; href: string; intro?: string; items?: NavItem[] };

// Primary navigation. Sub-items for Platform, Industries and Solutions are filled from their data files.
import { families } from './families';
import { industries } from './industries';
import { solutions } from './solutions';

export const mainNav: NavGroup[] = [
  {
    label: 'Platform',
    href: '/platform/',
    intro: 'Seven integrated modules. One platform for asset truth.',
    items: [
      { label: 'Platform overview', href: '/platform/', desc: 'The Asset Truth Architecture' },
      ...families.map((f) => ({ label: f.name, href: `/platform/${f.slug}/`, desc: f.category })),
    ],
  },
  {
    label: 'Industries',
    href: '/industries/',
    intro: 'Asset reality differs by sector. So does the evidence.',
    items: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}/`, desc: i.navDesc })),
  },
  {
    label: 'Solutions',
    href: '/solutions/',
    intro: 'Outcomes finance, audit and operations can verify.',
    items: solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}/`, desc: s.navDesc })),
  },
  { label: 'Technology', href: '/technology/' },
  { label: 'Trust Center', href: '/trust-center/' },
  { label: 'Partners', href: '/partners/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Company', href: '/company/' },
];

export const utilityNav: NavItem[] = [
  { label: 'Trust Center', href: '/trust-center/' },
  { label: 'Partners', href: '/partners/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Platform',
    items: [
      { label: 'Overview', href: '/platform/' },
      ...families.map((f) => ({ label: f.name.replace('AXIQOR ', ''), href: `/platform/${f.slug}/` })),
    ],
  },
  {
    heading: 'Industries',
    items: industries.map((i) => ({ label: i.short, href: `/industries/${i.slug}/` })),
  },
  {
    heading: 'Solutions',
    items: solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}/` })),
  },
  {
    heading: 'Trust',
    items: [
      { label: 'Trust Center', href: '/trust-center/' },
      { label: 'Technology', href: '/technology/' },
      { label: 'Responsible disclosure', href: '/trust-center/#disclosure' },
      { label: 'Data sovereignty', href: '/trust-center/#residency' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'About AXIQOR', href: '/company/' },
      { label: 'Partners', href: '/partners/' },
      { label: 'Resources', href: '/resources/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: 'Privacy', href: '/legal/privacy/' },
  { label: 'Terms of use', href: '/legal/terms/' },
  { label: 'Cookies', href: '/legal/cookies/' },
];
