// Types of terms.js (the terms of service of Mytko Factory as data, 0.24.0) for apps in TypeScript (Website Factory's
// server stores TERMS.version with an acceptance: termsAck { at, version }).
export type TermsLang = "pl" | "uk" | "en";

/** A string (placeholders {version}, {effective}) or a list of parts. */
export type TermsInline = string | readonly TermsPart[];
export type TermsPart = string | { readonly b: TermsInline } | { readonly a: TermsInline; readonly href: string };

export type TermsItem = TermsInline | { readonly text: TermsInline; readonly blocks: readonly TermsBlock[] };
export type TermsBlock =
  | { readonly p: TermsInline }
  | { readonly ul: readonly TermsItem[] }
  /** start: the number of the first point when the numbering goes on from an earlier part (§ 9: 3, 5, 9). */
  | { readonly ol: readonly TermsItem[]; readonly start?: number };

export interface TermsSection {
  /** Stable in every language: the page's anchor #terms-<id>. */
  readonly id: string;
  /** "§ 1" … "§ 20"; the annexes have none (their title says "Załącznik nr 1. …"). */
  readonly number?: string;
  readonly title: TermsInline;
  /** One more fixed anchor on the heading: "zwroty" (§ 9), "umowa-powierzenia", "wzor-odstapienia" (the annexes). */
  readonly anchor?: string;
  readonly blocks: readonly TermsBlock[];
  readonly sections?: readonly TermsSection[];
}

export interface TermsText {
  readonly title: string;
  readonly intro: readonly TermsInline[];
  /** Said instead of the date while `effective` is null. */
  readonly unpublished: string;
  /** The language's own name and the word "language" (termsDocument's language links). */
  readonly name: string;
  readonly languages: string;
  readonly sections: readonly TermsSection[];
}

export interface Terms {
  readonly version: string;
  /** "YYYY-MM-DD", null while unpublished. */
  readonly effective: string | null;
  readonly langs: Readonly<Record<TermsLang, TermsText>>;
}

export const TERMS: Terms;
export default TERMS;
