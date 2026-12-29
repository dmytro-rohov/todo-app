// Types of ai/index.js for apps in TypeScript (Website Factory imports it from ESM: named exports of a CommonJS module).
// Kept by hand: test/backend/ai.test.js checks that it names exactly what ai/index.js exports.
export type AiProviderName = "anthropic" | "openai";
export type AiErrorCode = "key" | "limit" | "credit" | "rejected" | "refused" | "down" | "empty";
export type AiEffort = "low" | "medium" | "high" | "xhigh" | "max";

/** The settings loadAi() reads from the environment; null there means AI is off. */
export interface Ai {
  provider: AiProviderName;
  label: string;
  apiKey: string;
  model: string;
  apiBase: string;
  effort: AiEffort | null;
}
/** The answer's shape: JSON Schema (with additionalProperties: false it is sent strict). */
export interface AiTool { name: string; description: string; schema: Record<string, unknown> }
/** A picture the text is about: JPEG, PNG, WebP or GIF, base64. */
export interface AiImage { mediaType: "image/jpeg" | "image/png" | "image/webp" | "image/gif"; data: string }
/** A document the text is about (0.15.0): a PDF, base64; its name is shown to the provider. */
export interface AiDocument { mediaType: "application/pdf"; data: string; name?: string }
export interface StructuredOptions {
  system: string;
  content: string;
  tool: AiTool;
  images?: AiImage[];
  documents?: AiDocument[];
  maxTokens?: number;
  effort?: AiEffort | null;
  fetchImpl?: typeof fetch;
}
export interface AiModel { id: string; label: string; cost: "low" | "medium" | "high" }

export function loadAi(env: Record<string, string | undefined>, errors: string[], options?: { isProduction?: boolean }): Ai | null;
/** The tool's JSON answer, checked against its schema; throws AiError (its code) otherwise. */
export function structured<T = Record<string, unknown>>(ai: Ai, options: StructuredOptions): Promise<T>;
export function aiModels(ai: Ai | null): AiModel[];
export function withModel(ai: Ai, model: string | null | undefined): Ai;
export function matchesSchema(schema: unknown, value: unknown): boolean;
export const AI_IMAGE_TYPES: string[];
export const AI_MAX_IMAGES: number;
export const AI_MAX_IMAGE_BYTES: number;
export const AI_DOCUMENT_TYPES: string[];
export const AI_MAX_DOCUMENTS: number;
export const AI_MAX_DOCUMENT_BYTES: number;
export class AiError extends Error {
  code: AiErrorCode;
  /** The provider's own words for a refused request (0.15.1), "" when none. */
  detail: string;
  constructor(code: AiErrorCode, message: string, detail?: string);
}
export const AI_PROVIDERS: Record<AiProviderName, unknown>;
export const AI_MESSAGES: Record<AiErrorCode, string>;
