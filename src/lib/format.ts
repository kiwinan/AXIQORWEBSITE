import { site } from '../data/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Matches placeholders such as [STATUS: TBD], [EVIDENCE: TBD], [NAME: TBD], [TBD] and [Legal review: TBD]. */
export const PLACEHOLDER_RE = /\[(?:[A-Za-z][A-Za-z ]*:\s*)?(?:TBD|FORTHCOMING)\]/g;

/**
 * Escapes text and wraps placeholders in a styled span so they are impossible to miss before launch.
 * Use with set:html.
 */
export function fmt(text: string): string {
  return esc(text).replace(PLACEHOLDER_RE, (m) =>
    site.highlightPlaceholders ? `<span class="tbd" title="Placeholder: replace before launch">${m}</span>` : m,
  );
}

/** Plain text for meta tags: placeholders removed. */
export function plain(text: string): string {
  return text.replace(PLACEHOLDER_RE, '').replace(/\s{2,}/g, ' ').trim();
}

export function absoluteUrl(path: string, base: string | URL) {
  return new URL(path, base).toString();
}
