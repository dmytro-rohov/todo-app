// Types of privacy.js (the privacy policy as data, 0.22.0) for apps in TypeScript (Website Factory's server stores
// PRIVACY.version with a consent).
export type PrivacyLang = "pl" | "uk" | "en";
export type PrivacyFlag = "payments" | "mytkoDevForm" | "ga4";

/** A string (placeholders {version}, {effective}) or a list of parts. */
export type PrivacyInline = string | readonly PrivacyPart[];
export type PrivacyPart =
  | string
  | { readonly b: PrivacyInline }
  | { readonly code: string }
  | { readonly a: PrivacyInline; readonly href: string }
  | { readonly ref: string; readonly text: PrivacyInline }
  | { readonly lang: string; readonly text: PrivacyInline }
  | { readonly flag: PrivacyFlag; readonly text: PrivacyInline };

export type PrivacyItem = PrivacyInline | { readonly text: PrivacyInline; readonly blocks?: readonly PrivacyBlock[]; readonly flag?: PrivacyFlag };
export type PrivacyRow = readonly PrivacyInline[] | { readonly cells: readonly PrivacyInline[]; readonly flag?: PrivacyFlag };
export type PrivacyBlock = (
  | { readonly p: PrivacyInline }
  | { readonly ul: readonly PrivacyItem[] }
  /** 0.24.0: a numbered list; start: the number of its first point. */
  | { readonly ol: readonly PrivacyItem[]; readonly start?: number }
  | { readonly address: readonly PrivacyInline[] }
  | { readonly table: { readonly head: readonly PrivacyInline[]; readonly rows: readonly PrivacyRow[] } }
) & { readonly flag?: PrivacyFlag };

export interface PrivacySection {
  /** Stable in every language: the page's anchor #privacy-<id>. */
  readonly id: string;
  readonly number?: string;
  readonly title: PrivacyInline;
  /** 0.24.0: one more fixed anchor, on the section's heading. */
  readonly anchor?: string;
  readonly flag?: PrivacyFlag;
  readonly blocks: readonly PrivacyBlock[];
  readonly sections?: readonly PrivacySection[];
}

export interface PrivacyText {
  readonly title: string;
  readonly subtitle: string;
  readonly intro: readonly PrivacyInline[];
  /** Said instead of the date while `effective` is null. */
  readonly unpublished: string;
  /** The language's own name and the word "language" (privacyDocument's language links). */
  readonly name: string;
  readonly languages: string;
  readonly sections: readonly PrivacySection[];
}

export interface PrivacyPolicy {
  readonly version: string;
  /** "YYYY-MM-DD", null while unpublished. */
  readonly effective: string | null;
  /** Every flag and its default (all false until a part is launched for good). */
  readonly flags: Readonly<Record<PrivacyFlag, boolean>>;
  readonly langs: Readonly<Record<PrivacyLang, PrivacyText>>;
}

export const PRIVACY: PrivacyPolicy;
export default PRIVACY;
