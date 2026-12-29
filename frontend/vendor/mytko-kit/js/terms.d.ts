// Types of terms.js (the terms of service as HTML, 0.24.0) for apps in TypeScript.
import type { Terms, TermsLang } from "../locales/terms.js";

export type { Terms, TermsLang } from "../locales/terms.js";
export const TERMS: Terms;
export const TERMS_VERSION: string;
export const TERMS_LANGS: readonly TermsLang[];
/** Every published version (and the current one) by its number ("1.0", "1.1", "1.2", "1.3"; the archive of 1.0: 0.29.0, of 1.1: 0.30.0, of 1.2: 0.31.0). */
export const TERMS_VERSIONS: Readonly<Record<string, Terms>>;

export interface TermsHtmlOptions {
  /** "pl" (default), "uk" or "en"; another throws a RangeError. */
  lang?: TermsLang;
  /** The title's heading level, 1 (default) to 4; sections one below, their parts two below. */
  level?: number;
  /** A version from TERMS_VERSIONS (default: the current one); an unknown one throws a RangeError. */
  version?: string;
}

export interface TermsDocumentOptions extends TermsHtmlOptions {
  /** The stylesheet's address (default "terms.css", next to the page): https: or a path of the site. */
  stylesheet?: string;
  /** The terms' address in each language: <link rel="alternate" hreflang> and language links (two or more). */
  alternates?: Partial<Record<TermsLang, string>> | null;
  /** After the title in <title> (default "Mytko"). */
  site?: string;
  /** A page to print into a PDF: no language links, body.terms-page--pdf. */
  pdf?: boolean;
  terms?: Terms;
}

/** <article class="terms" lang>…</article>: escaped, no inline styles. */
export function termsHtml(options?: TermsHtmlOptions): string;
export function termsVersion(version?: string): Terms;
export function renderTerms(terms: Terms, options?: Omit<TermsHtmlOptions, "version">): string;
/** A whole HTML page with the terms (body.terms-page, the stylesheet linked). */
export function termsDocument(options?: TermsDocumentOptions): string;
