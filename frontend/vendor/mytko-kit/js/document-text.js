// The text of a document, read in the browser (0.15.0): Word (.docx), OpenDocument text (.odt: LibreOffice, Google Docs'
// download) and plain text (.txt, .md, UTF-8). A PDF is recognised but not read here (only pdf.js could, too big for a
// page): the app sends the file itself to its server, whose AI reads PDFs (backend/ai structured({ documents })).
// Runs under Node too (the tests).
//
//   const doc = await readDocument(file);   // { kind: "docx" | "odt" | "text" | "pdf", name, size, text, truncated }
//
// The kind comes from the content, never from the name or the browser's type. Errors (DocumentError.code): "type" (any
// other file: an old .doc, .pages, a spreadsheet, a picture, text that is not UTF-8), "size" (over maxBytes), "damaged"
// (a cut or broken file), "empty" (nothing to read in it, e.g. a document of pictures only).
import { unescapeXml, unzip } from "./zip.js";

/** For <input type="file" accept>: what readDocument() takes. */
export const DOCUMENT_ACCEPT = ".pdf,.docx,.odt,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,"
  + "application/vnd.oasis.opendocument.text,text/plain,text/markdown";
export const DOCUMENT_MAX_BYTES = 10 * 1024 * 1024;
export const DOCUMENT_MAX_CHARS = 60000;
// a document's XML parts are small next to their pictures: these stop a ZIP that unpacks into far more
const ZIP_BUDGET = { maxPart: 20 * 1024 * 1024, maxTotal: 30 * 1024 * 1024, maxFiles: 16 };
const ODT = "application/vnd.oasis.opendocument.text";

export class DocumentError extends Error {
  constructor(code) {
    super(`document: ${code}`);
    this.name = "DocumentError";
    this.code = code;
  }
}

const starts = (bytes, ...signature) => signature.every((byte, index) => bytes[index] === byte);

// The text built piece by piece; the last piece's end can be swapped (a paragraph's line break for a cell's tab)
// without looking at the whole text again: linear in the document, however many cells it has.
function textBuilder() {
  const parts = [];
  const ends = char => parts.length > 0 && parts[parts.length - 1].endsWith(char);
  return {
    add(piece) { if (piece) parts.push(piece); },
    // the last line break or tab, if the text ends with one, becomes `char`
    swap(from, char) {
      if (ends(from)) parts[parts.length - 1] = parts[parts.length - 1].slice(0, -1);
      parts.push(char);
    },
    endsWithSpace: () => parts.length === 0 || /[\n\t ]$/.test(parts[parts.length - 1]),
    trimSpace() { if (ends(" ")) parts[parts.length - 1] = parts[parts.length - 1].slice(0, -1); },
    text: () => parts.join("")
  };
}

// Word: the body, then the headers and footers (an offer's contact details often live there). Text runs (<w:t>) only:
// not deleted text, not field codes. Tabs, line breaks and paragraphs kept; a table row is one line, its cells apart by
// tabs.
export function docxText(xml) {
  const text = textBuilder();
  for (const [token, run] of xml.matchAll(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:br(?:\s[^>]*)?\/>|<w:cr\/>|<\/w:p>|<\/w:tc>|<\/w:tr>/g)) {
    if (run !== undefined) text.add(unescapeXml(run));
    else if (token === "<w:tab/>") text.add("\t");
    else if (token === "</w:tc>") text.swap("\n", "\t");
    else if (token === "</w:tr>") text.swap("\t", "\n");
    else text.add("\n");
  }
  return text.text();
}

// OpenDocument: paragraphs and headings, white space collapsed as ODF says (one space; a paragraph's leading space
// ignored), counted spaces (<text:s text:c="3"/>), tabs, line breaks; a table row is one line, its cells apart by tabs;
// not comments, not tracked deletions.
export function odtText(xml) {
  const text = textBuilder();
  let skip = 0;
  for (const [, tag, chunk] of xml.matchAll(/(<[^>]*>)|([^<]+)/g)) {
    if (chunk !== undefined) {
      if (skip) continue;
      const words = unescapeXml(chunk.replace(/[ \t\r\n]+/g, " "));
      text.add(text.endsWithSpace() ? words.replace(/^ /, "") : words);
      continue;
    }
    const name = /^<\/?([\w:.-]+)/.exec(tag)?.[1] ?? "";
    if (name === "office:annotation" || name === "text:tracked-changes") {
      if (tag.endsWith("/>")) continue;
      skip = Math.max(0, skip + (tag.startsWith("</") ? -1 : 1));
      continue;
    }
    if (skip) continue;
    if (name === "text:s" && !tag.startsWith("</")) text.add(" ".repeat(Math.min(Number(/text:c="(\d+)"/.exec(tag)?.[1]) || 1, 100)));
    else if (name === "text:tab") text.add("\t");
    else if (name === "text:line-break") text.add("\n");
    else if (tag === "</text:p>" || tag === "</text:h>") { text.trimSpace(); text.add("\n"); }
    else if (tag === "</table:table-cell>") text.swap("\n", "\t");
    else if (tag === "</table:table-row>") text.swap("\t", "\n");
  }
  return text.text();
}

// Lines without trailing spaces, at most one empty line in a row, no empty start or end. (Trailing spaces cut by a
// loop: a regex over a line of a million spaces would take ages.)
const SPACE = new Set([" ", "\t", "\u00a0"]);
const trimLine = line => {
  let end = line.length;
  while (end > 0 && SPACE.has(line[end - 1])) end--;
  return line.slice(0, end);
};
export function tidyText(text) {
  return text.replace(/\r\n?/g, "\n").split("\n").map(trimLine).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

// What the bytes are: "pdf", "zip" (to look inside), "text" (UTF-8 without control bytes) or null.
function sniff(bytes) {
  if (starts(bytes, 0x25, 0x50, 0x44, 0x46, 0x2d)) return "pdf"; // %PDF-
  if (starts(bytes, 0x50, 0x4b, 0x03, 0x04)) return "zip";
  // text: UTF-8 (a BOM is fine), no NUL or other control bytes than tab, line feed, carriage return, form feed
  if (bytes.subarray(0, 65536).some(byte => byte < 9 || (byte > 13 && byte < 32) || byte === 11)) return null;
  try {
    new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return "text";
  } catch {
    return null;
  }
}

/**
 * file: a File or Blob (with .name, .size, .arrayBuffer()). maxChars: the text is cut there (truncated: true), whole
 * lines. Throws DocumentError.
 */
export async function readDocument(file, { maxBytes = DOCUMENT_MAX_BYTES, maxChars = DOCUMENT_MAX_CHARS } = {}) {
  if (!file || typeof file.arrayBuffer !== "function") throw new DocumentError("type");
  if (file.size > maxBytes) throw new DocumentError("size");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const base = { name: String(file.name ?? ""), size: bytes.length };
  const kind = sniff(bytes);
  if (kind === "pdf") return { kind, ...base, text: null, truncated: false };
  let found;
  let text;
  if (kind === "text") {
    found = "text";
    text = new TextDecoder("utf-8").decode(bytes).replace(/^﻿/, "");
  } else if (kind === "zip") {
    let files;
    try {
      files = await unzip(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
        name => name === "word/document.xml" || /^word\/(header|footer)\d*\.xml$/.test(name) || name === "content.xml" || name === "mimetype", ZIP_BUDGET);
    } catch (error) {
      throw new DocumentError(/too big/.test(error.message) ? "size" : "damaged");
    }
    const decode = name => new TextDecoder("utf-8").decode(files.get(name));
    if (files.has("word/document.xml")) {
      found = "docx";
      const parts = [...files.keys()].filter(name => name !== "word/document.xml" && name.startsWith("word/")).sort();
      text = [decode("word/document.xml"), ...parts.map(decode)].map(docxText).join("\n\n");
    } else if (files.has("content.xml") && files.has("mimetype") && decode("mimetype").trim() === ODT) {
      found = "odt";
      text = odtText(decode("content.xml"));
    } else throw new DocumentError("type"); // a spreadsheet, a presentation, another ZIP
  } else throw new DocumentError("type");
  const tidy = tidyText(text);
  if (!tidy) throw new DocumentError("empty");
  if (tidy.length <= maxChars) return { kind: found, ...base, text: tidy, truncated: false };
  const cut = tidy.slice(0, maxChars);
  const line = cut.lastIndexOf("\n");
  return { kind: found, ...base, text: (line > maxChars * 0.8 ? cut.slice(0, line) : cut).trimEnd(), truncated: true };
}
