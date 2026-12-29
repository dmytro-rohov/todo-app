// Types of code-field.js (the code field, 0.28.0) for apps in TypeScript. The pure helpers come from code-tools.js and
// are exported here as well.
import type { CodeLanguage, CodeMode, CodeProblem } from "./code-tools.js";

export * from "./code-tools.js";

export type CodeFieldLang = "uk" | "pl" | "en";

/** A problem as the field shows it: with its words in the field's language. */
export interface CodeFieldProblem extends CodeProblem {
  message: string;
}

export interface CodeFieldOptions {
  /** The textarea's id (a label elsewhere may point at it); default code-field-<n>. */
  id?: string;
  /** Shown above the field (a <label>); or ariaLabel when there is none. */
  label?: string;
  ariaLabel?: string;
  /** A line under the label, read with the field. */
  hint?: string;
  value?: string;
  /** "css" (default), "html", "js", "json" or "auto" (recognised from the text). */
  language?: CodeMode;
  /** More than one: a switch over the field (may hold "auto"). Default [language]. */
  languages?: CodeMode[];
  /** The field's height in lines (default 8); the person can make it taller. */
  rows?: number;
  /** The textarea's maxlength, with a counter. */
  maxLength?: number | null;
  /** What the field does not take: at-rules ("@import"), CSS functions ("url()"), HTML elements ("<script>"). */
  forbid?: string[];
  /** The field's own language; default the kit's i18n (t()). */
  lang?: CodeFieldLang | null;
  /** Words over the kit's (codeField.* keys). */
  texts?: Record<string, string>;
  placeholder?: string;
  /** The textarea's name, for a form. */
  name?: string;
  readonly?: boolean;
  /** After each change by the person; problems: of the last check (300 ms after the last change). */
  onChange?: (value: string, info: { language: CodeLanguage | null; problems: CodeFieldProblem[] }) => void;
  /** After each check. */
  onCheck?: (problems: CodeFieldProblem[], info: { language: CodeLanguage | null }) => void;
}

export interface CodeFieldController {
  element: HTMLDivElement;
  /** The textarea itself. */
  input: HTMLTextAreaElement;
  /** Setting it checks the code at once (no onChange). */
  value: string;
  /** The language the code is read in: the chosen one, or in "auto" the recognised one (null: none yet). */
  readonly language: CodeLanguage | null;
  /** What the switch says: a language or "auto". */
  readonly mode: CodeMode;
  setLanguage(language: CodeMode): void;
  /** The problems of the last check. */
  readonly problems: CodeFieldProblem[];
  /** Checks now (without waiting for the 300 ms) and gives the problems. */
  check(): CodeFieldProblem[];
  focus(): void;
  destroy(): void;
}

export function codeField(options?: CodeFieldOptions): CodeFieldController;

/** The modes a field offers, in order. */
export function codeModes(language: CodeMode | string, languages?: (CodeMode | string)[]): CodeMode[];
/** A problem in words (say: core.js componentTexts(lang)). */
export function codeProblemText(problem: CodeProblem, say: (key: string, params?: Record<string, unknown>) => string): string;
/** "No problems" or how many errors and warnings. */
export function codeSummary(problems: CodeProblem[], say: (key: string, params?: Record<string, unknown>) => string): string;
export function codeProblemsMarkup(problems: CodeFieldProblem[], say: (key: string, params?: Record<string, unknown>) => string): string;
export function codeFieldMarkup(options: {
  id: string; label?: string; ariaLabel?: string; hint?: string; modes?: CodeMode[]; mode?: CodeMode; rows?: number; maxLength?: number | null;
  readonly?: boolean; placeholder?: string; name?: string; say: (key: string, params?: Record<string, unknown>) => string;
}): string;
