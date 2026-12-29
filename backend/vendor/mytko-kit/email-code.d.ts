// Types of email-code.js for apps in TypeScript (Website Factory imports it from ESM: named exports of a CommonJS
// module). Kept by hand: test/backend/email-code.test.js checks that it names exactly what email-code.js exports.
export type EmailCodeLang = "uk" | "pl" | "en";
export type EmailCodeError = "invalid-email" | "too-soon" | "rate-limited" | "invalid-code" | "expired" | "too-many-attempts";

/** One address's record, plain JSON: a salted HMAC of the code, never the code or the address. */
export interface EmailCodeRecord { salt: string; hash: string; sentAt: number; expiresAt: number; attempts: number }
/** Where the records live (files, memory, a table); set() may drop the record after ttlMs. */
export interface EmailCodeStore {
  get(key: string): Promise<EmailCodeRecord | null>;
  set(key: string, record: EmailCodeRecord, ttlMs: number): Promise<void>;
  delete(key: string): Promise<void>;
}
export interface EmailCodeRefusal { ok: false; error: EmailCodeError; retryAfterMs?: number; attemptsLeft?: number }
export type EmailCodeRequestAnswer = { ok: true; email: string; code: string; expiresAt: number; retryAfterMs: number } | EmailCodeRefusal;
export type EmailCodeVerifyAnswer = { ok: true; email: string } | EmailCodeRefusal;

export interface EmailCodesOptions {
  store: EmailCodeStore;
  /** 32+ bytes; without it a random one per process (codes do not survive a restart). */
  secret?: string | Buffer | null;
  ttlMs?: number;
  length?: number;
  maxAttempts?: number;
  resendAfterMs?: number;
  perEmail?: { windowMs: number; max: number };
  perIp?: { windowMs: number; max: number };
  now?: () => number;
}
export interface EmailCodes {
  readonly ttlMs: number;
  readonly length: number;
  request(email: string, options?: { ip?: string | null }): Promise<EmailCodeRequestAnswer>;
  verify(email: string, code: string, options?: { ip?: string | null }): Promise<EmailCodeVerifyAnswer>;
  cancel(email: string): Promise<void>;
  stop(): void;
}

export function createEmailCodes(options: EmailCodesOptions): EmailCodes;
export function memoryStore(options?: { maxEntries?: number; now?: () => number }): EmailCodeStore;
export function normalizeEmail(value: unknown): string | null;
export function emailMessage(options: { appName: string; code: string; lang?: EmailCodeLang; minutes?: number }): { subject: string; text: string; html: string };
export const EMAIL_CODE_LANGS: readonly EmailCodeLang[];
