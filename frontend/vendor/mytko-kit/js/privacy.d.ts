// Types of privacy.js (the privacy policy as HTML, 0.22.0) for apps in TypeScript.
import type { PrivacyFlag, PrivacyLang, PrivacyPolicy } from "../locales/privacy.js";

export type { PrivacyFlag, PrivacyLang, PrivacyPolicy } from "../locales/privacy.js";
export const PRIVACY: PrivacyPolicy;
export const PRIVACY_VERSION: string;
export const PRIVACY_LANGS: readonly PrivacyLang[];
export const PRIVACY_FLAGS: readonly PrivacyFlag[];
/** 0.24.0: every published version (and the current one) by its number ("1.0", "1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7"). */
export const PRIVACY_VERSIONS: Readonly<Record<string, PrivacyPolicy>>;

export type PrivacyFlags = Partial<Record<PrivacyFlag, boolean>>;

export interface PrivacyHtmlOptions {
  /** "pl" (default), "uk" or "en"; another throws a RangeError. */
  lang?: PrivacyLang;
  /** The parts to show beyond the defaults (PRIVACY.flags); only true turns one on, unknown names are ignored. */
  flags?: PrivacyFlags;
  /** The title's heading level, 1 (default) to 4; sections one below, their parts two below. */
  level?: number;
  /** 0.24.0: a version from PRIVACY_VERSIONS (default: the current one); an unknown one throws a RangeError. */
  version?: string;
}

export interface PrivacyDocumentOptions extends PrivacyHtmlOptions {
  /** The stylesheet's address (default "privacy.css", next to the page): https: or a path of the site. */
  stylesheet?: string;
  /** The policy's address in each language: <link rel="alternate" hreflang> and language links (two or more). */
  alternates?: Partial<Record<PrivacyLang, string>> | null;
  /** After the title in <title> (default "Mytko"). */
  site?: string;
  /** 0.24.0: a page to print into a PDF: no language links, body.privacy-page--pdf. */
  pdf?: boolean;
  policy?: PrivacyPolicy;
}

/** The flags in effect: the given ones over the defaults. */
export function privacyFlags(flags?: PrivacyFlags | null, policy?: PrivacyPolicy): Record<PrivacyFlag, boolean>;
/** "YYYY-MM-DD" in the language's words ("5 grudnia 2026"). */
export function privacyDate(day: string, lang?: PrivacyLang): string;
/** <article class="privacy" lang>…</article>: escaped, no inline styles, flagged parts only when on. */
export function privacyHtml(options?: PrivacyHtmlOptions): string;
export function renderPrivacy(policy: PrivacyPolicy, options?: Omit<PrivacyHtmlOptions, "version">): string;
/** 0.24.0: the text of one version (the current one by default). */
export function privacyVersion(version?: string): PrivacyPolicy;
/** A whole HTML page with the policy (body.privacy-page, the stylesheet linked). */
export function privacyDocument(options?: PrivacyDocumentOptions): string;
