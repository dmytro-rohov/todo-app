// Types of legal.js (the renderer of the privacy policy and the terms of service, 0.24.0). Apps use privacy.js and
// terms.js; this is for a text of the same shape of their own.
export type LegalKind = "privacy" | "terms";

export interface LegalText {
  readonly version: string;
  readonly effective: string | null;
  readonly flags?: Readonly<Record<string, boolean>>;
  readonly langs: Readonly<Record<string, unknown>>;
}

export function legalFlags(flags?: Record<string, unknown> | null, text?: LegalText): Record<string, boolean>;
export function legalDate(day: string, lang?: string, kind?: string): string;
export function legalVersion<T>(versions: Readonly<Record<string, T>>, version: string | undefined | null, current: string, kind?: string): T;
export function renderLegal(text: LegalText, kind: LegalKind, options?: { lang?: string; flags?: Record<string, unknown>; level?: number }): string;
export function legalDocument(text: LegalText, kind: LegalKind, options: { lang?: string; flags?: Record<string, unknown>; level?: number;
  stylesheet: string; alternates?: Record<string, string> | null; site?: string; pdf?: boolean }): string;
