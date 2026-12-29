// Types of code-tools.js (the code field's languages without the DOM, 0.28.0) for apps and servers in TypeScript.

export type CodeLanguage = "css" | "html" | "js" | "json";
/** A language, or "auto": recognise it from the text (detectLanguage). */
export type CodeMode = CodeLanguage | "auto";
export type CodeSeverity = "error" | "warning";

export type CodeProblemCode =
  | "wrongLanguage" | "forbidden" | "unclosedBracket" | "extraBracket" | "mismatchedBracket" | "unclosedComment" | "unclosedString"
  | "unclosedTemplate"
  // CSS
  | "missingColon" | "missingProperty" | "emptyValue" | "missingSemicolon" | "outsideRule" | "emptySelector" | "missingBlock"
  | "unknownProperty" | "unknownAtRule" | "badColor"
  // HTML
  | "unclosedTag" | "mismatchedTag" | "strayCloseTag" | "unclosedAttribute" | "unclosedTagBracket" | "voidCloseTag" | "unknownTag"
  | "duplicateAttribute"
  // JSON
  | "jsonSyntax" | "jsonTrailingComma" | "jsonSingleQuotes" | "jsonUnquotedKey" | "jsonMissingComma" | "jsonMissingColon" | "jsonComment"
  | "jsonUnexpected" | "jsonUnexpectedEnd" | "jsonBadValue" | "jsonExtra";

/** One problem in the code. Its words: the kit's texts codeField.problem.<code> filled with params (code-field.js). */
export interface CodeProblem {
  /** From 1. */
  line: number;
  /** From 1 (UTF-16 code units, as the textarea counts). */
  column: number;
  severity: CodeSeverity;
  code: CodeProblemCode;
  /** Where in the text, and how many characters it covers (0: a missing character right there). */
  offset: number;
  length: number;
  /** What the words need: name, suggestion (the closest known name), open, close, expected, quote, value, char, found, expected. */
  params: Record<string, string>;
}

export type CodeTokenType =
  | "text" | "comment" | "string" | "number" | "punct"
  | "selector" | "at" | "property" | "value" | "function" | "color" | "important"
  | "tag" | "attr" | "entity" | "doctype"
  | "keyword" | "literal" | "name" | "regex"
  | "key";

export interface CodeToken {
  type: CodeTokenType;
  text: string;
  start: number;
}

/** Replace text from..to with insert, then select start..end. */
export interface CodeEdit {
  from: number;
  to: number;
  insert: string;
  start: number;
  end: number;
}

export interface CodeCheckOptions {
  /** What the field does not take: at-rules ("@import"), CSS functions ("url()"), HTML elements ("<script>"). */
  forbid?: string[];
  /** With language "auto": only these languages are recognised. */
  among?: CodeLanguage[];
}

export const CODE_LANGUAGES: CodeLanguage[];
export const CODE_LANGUAGE_NAMES: Record<CodeLanguage, string>;
/** Every problem code and its severity. */
export const CODE_PROBLEMS: Record<CodeProblemCode, CodeSeverity>;

/** The text as coloured pieces, in order, together the whole text. */
export function tokenize(text: string, language: CodeMode | string | null): CodeToken[];
/** The problems of the text, in order (at most 100); [] for an empty text or an unknown language. */
export function checkCode(text: string, language: CodeMode, options?: CodeCheckOptions): CodeProblem[];
/** The most likely language, or null (empty, or none of them). */
export function detectLanguage(text: string, options?: { among?: CodeLanguage[] }): CodeLanguage | null;
/** How much the text looks like each language (0: not at all). */
export function languageScores(text: string): Record<CodeLanguage, number>;
/** The highlighted copy: escaped <span class="tk-<type>"> pieces, problems marked tk-error / tk-warning. */
export function codeHtml(text: string, language: CodeMode | string | null, options?: { problems?: CodeProblem[]; tokens?: CodeToken[] }): string;
/** The offset JSON.parse names in its error message (the text's end when none). */
export function jsonErrorOffset(message: string, text: string): number;
export function lineColumn(text: string, offset: number): { line: number; column: number };
export function offsetAt(text: string, line: number, column?: number): number;

export interface CodeEditOptions {
  /** One level of indentation: two spaces by default ("\t" for a tab). */
  unit?: string;
}
export function applyEdit(text: string, edit: CodeEdit | null): { value: string; start: number; end: number };
export function indentLines(text: string, start: number, end?: number, options?: CodeEditOptions): CodeEdit | null;
export function outdentLines(text: string, start: number, end?: number, options?: CodeEditOptions): CodeEdit | null;
export function tabEdit(text: string, start: number, end?: number, options?: CodeEditOptions & { shift?: boolean }): CodeEdit | null;
export function enterEdit(text: string, start: number, end?: number, options?: CodeEditOptions & { language?: string }): CodeEdit;
export function typeEdit(text: string, start: number, end: number, char: string, options?: CodeEditOptions & { language?: string }): CodeEdit | null;
export function backspaceEdit(text: string, start: number, end?: number): CodeEdit | null;
export function commentEdit(text: string, start: number, end?: number, options?: { language?: string }): CodeEdit | null;
