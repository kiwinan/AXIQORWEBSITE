/**
 * Interface strings. Arabic (ar, rtl) is planned: add an `ar` block with the same keys,
 * set `site.locale`/`site.dir` per page, and mirror the page routes under /ar/.
 * Layout CSS already uses logical properties (inline-start/end), so RTL works without rewrites.
 */
export const ui = {
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    breadcrumb: 'Breadcrumb',
    relatedFamilies: 'AXIQOR modules',
    buyers: 'Designed for',
    replaces: 'Operational advantage',
    enables: 'Enterprise value',
  },
} as const;

export type Locale = keyof typeof ui;
export const t = (key: keyof (typeof ui)['en'], locale: Locale = 'en') => ui[locale][key];
