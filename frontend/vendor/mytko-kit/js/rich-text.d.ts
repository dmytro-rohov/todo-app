// Types of rich-text.js (the rich text field, 0.23.0) for apps in TypeScript.

export type RichTextLang = "uk" | "pl" | "en";
export type RichTextProblem = "long" | "short" | "html" | "link" | "lines" | "unsafe";

/** One paragraph's content as the engine shows it. */
export type RichTextNode =
  | { type: "text"; text: string }
  | { type: "br" }
  | { type: "strong" | "em"; children: RichTextNode[] }
  | { type: "link"; href: string; children: RichTextNode[] };

/** A piece of text with its marks: "\n" a line break, "\n\n" between paragraphs (line breaks carry no marks). */
export interface RichTextRun {
  text: string;
  b: boolean;
  i: boolean;
  href: string | null;
}

export interface RichTextFormatOptions {
  /** false: one line (the engine's text()): line breaks become spaces. Default true. */
  multiline?: boolean;
}

export interface RichTextWriteOptions extends RichTextFormatOptions {
  /** false: text never becomes a new link (a typed "](" is written "] ("); the runs' own links stay. Default true. */
  links?: boolean;
}

export interface RichTextCheckOptions extends RichTextFormatOptions {
  /** Characters as saved, the markers included (the engine's .max()). Default Infinity. */
  max?: number;
  /** Default 0 (an optional field); 1 for a required one, like the engine's fields. */
  min?: number;
  /** false: a plain text field ("<", ">" and [text](link) are text there). Default true. */
  rich?: boolean;
}

export interface RichTextCheck {
  ok: boolean;
  /** The trimmed value's length (UTF-16 code units, like the engine). */
  length: number;
  problems: RichTextProblem[];
}

/** Line breaks as "\n", no control or text-direction characters; on one line every break is a space. Not trimmed. */
export function cleanText(value: unknown, options?: RichTextFormatOptions): string;
/** The engine's SafeUrl: https:, mailto:, tel:, "/path" (not "//host") or "#anchor". */
export function safeLink(value: unknown): boolean;
/** A typed address as a link ("example.com" → "https://example.com", an e-mail → mailto:, a phone → tel:), or null. */
export function linkHref(input: unknown): string | null;
/** Paragraphs as the engine renders them (an unsafe link is its label alone). */
export function parseRichText(text: unknown, options?: RichTextFormatOptions): RichTextNode[][];
/** The engine's HTML (escaped): <p>, <br>, <strong>, <em>, <a class="link">; newTab: words read out for https links. */
export function richTextHtml(text: unknown, options?: RichTextFormatOptions & { newTab?: string }): string;
/** The engine's rule for a field of this kind. */
export function checkRichText(value: unknown, options?: RichTextCheckOptions): RichTextCheck;
/** The text as a field saves it (stable: normalizing it again changes nothing). */
export function normalizeRichText(text: unknown, options?: RichTextWriteOptions): string;

export function richTextRuns(text: unknown, options?: RichTextFormatOptions): RichTextRun[];
export function runsText(runs: RichTextRun[], options?: RichTextWriteOptions): string;
export function tidyRuns(runs: RichTextRun[]): RichTextRun[];
export function marksAt(runs: RichTextRun[], offset: number): { b: boolean; i: boolean; href: string | null };
export function markActive(runs: RichTextRun[], start: number, end: number, mark: "b" | "i"): boolean;
export function toggleMark(runs: RichTextRun[], start: number, end: number, mark: "b" | "i"): RichTextRun[];
export function setLink(runs: RichTextRun[], start: number, end: number, href?: string | null): RichTextRun[];
export function insertText(runs: RichTextRun[], start: number, end: number, text: string, marks?: Partial<RichTextRun> | null): RichTextRun[];
export function linkRange(runs: RichTextRun[], start: number, end?: number): { start: number; end: number; href: string } | null;
export function wordAt(text: string, offset: number): [number, number] | null;

/** The runs of an editor's DOM and the offsets of the given points (a selection's boundaries). */
export function readRichText(root: Node, points?: { node: Node; offset: number }[]): { runs: RichTextRun[]; offsets: number[] };
/** An editor's DOM (or any HTML: only strong/b, em/i, a[href], br and blocks count) as a text of the format. */
export function serializeRichText(root: Node, options?: RichTextFormatOptions): string;

export interface RichTextEditorOptions extends RichTextCheckOptions {
  value?: string;
  /**
   * false: no Link button and no Ctrl/Cmd+K; the value's links stay (their words can change, deleting all of them
   * removes the link) and nothing typed, pasted or dropped becomes a link. Default true.
   */
  links?: boolean;
  placeholder?: string;
  /** Shown above the field; or ariaLabel; or the app's own <label for="id">. */
  label?: string;
  ariaLabel?: string;
  /** The editable element's id (default rich-text-<n>). */
  id?: string;
  /** This field's language alone; without it the kit's i18n (the app's language). */
  lang?: RichTextLang | null;
  /** Words over the kit's ({ "richText.bold": "…" }); labels is the same. */
  texts?: Record<string, string>;
  labels?: Record<string, string>;
  /** After each change by the person (not after set()). */
  onChange?: (value: string) => void;
}

export interface RichTextEditor {
  element: HTMLDivElement;
  /** The text in the engine's format (plain fields: cleaned and trimmed). */
  value(): string;
  /** Shows another text (its history starts again; no onChange). */
  set(value: string): void;
  focus(): void;
  valid(): boolean;
  problems(): RichTextProblem[];
  destroy(): void;
}

export function richTextEditor(container: Element, options?: RichTextEditorOptions): RichTextEditor;
