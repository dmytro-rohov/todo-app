// A rich text field (0.23.0): the "rich text lite" of the Mytko site engine (astro-build: src/site/richtext.ts renders
// it, src/site/schema/fields.ts richTextLite checks it) edited like in a word processor, and with rich: false every
// plain text field of a site, with the same API and the same counter.
//
//   const field = richTextEditor(box, { value: section.text, max: 1500, min: 1, label: "Opis", lang: "pl",
//     onChange: value => save(value) });
//   field.value()   the text in the engine's format       field.valid()   it passes the engine's rule (field.problems())
//   field.set("…")  field.focus()  field.destroy()        field.element   the field's root
//
// The format: paragraphs split by a blank line, a single line break inside one, **bold**, *italic* (one asterisk only)
// and [text](link), where a link is https:, mailto:, tel:, a path of the site ("/kontakt") or an anchor ("#oferta").
// No "<" or ">" at all and no other markup. max counts the text as saved, the markers included (the engine's .max()).
// The toolbar: bold, italic, link (the kit's dialog: add, change, remove), undo and redo; Ctrl/Cmd+B, I, K, Z, Y.
// Enter starts a paragraph, Shift+Enter a line break; pasted text comes in plain, its line breaks kept. Over max the
// value is still given, valid() says false. rich: false is a plain field (an <input>, a <textarea> with multiline);
// multiline: false takes no line breaks (the engine's text()); links: false keeps the value's links but adds none. Control and text-direction characters never get into the
// value (the engine refuses them). The editing is the kit's own (Selection and Range over a model of the text, no
// execCommand): what a command does is the same in every browser, and undo goes back through the field's own history.
// Texts: the kit's i18n, or lang ("uk" | "pl" | "en") for this field alone, with `texts` (or `labels`) over them
// (core.js componentTexts). Styles: kit.rich-text (Sass) or styles/dist/rich-text.css. No style attributes, no inline
// handlers (the Mytko CSP).
import { componentTexts, escapeHtml } from "./core.js";
import { icon } from "./icons.js";
import { dialog } from "./ui.js";

let count = 0;

// ---- the format (pure: the engine's rules, mirrored) ------------------------------------------------------------------

// The engine's UNSAFE_CHARACTERS: control characters but tab and line breaks, zero-width space, LRM/RLM, bidi overrides
// and isolates (invisible, they break HTML parsing or spoof the text's direction).
const UNSAFE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f​‎‏‪-‮⁦-⁩]/;
const UNSAFE_ALL = new RegExp(UNSAFE.source, "g");
// [text](link) as the engine renders it (richtext.ts) and as it checks every one (fields.ts, an empty part included)
const LINK = /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g;
const ANY_LINK = /\[[^\]]*\]\(((?:[^()\s]|\([^()\s]*\))*)\)/g;
const HREF = /^(?:[^()\s]|\([^()\s]*\))+$/;
const STRONG = /\*\*([^*]+)\*\*/g;
const EM = /\*([^*]+)\*/g;
const SAFE_PROTOCOLS = ["https:", "mailto:", "tel:"];

/**
 * Text as the engine takes it: line breaks as "\n", without control and text-direction characters; on one line
 * (multiline: false) every line break and the spaces around it become one space. Not trimmed.
 */
export function cleanText(value, { multiline = true } = {}) {
  const text = String(value ?? "").replace(/\r\n?/g, "\n").replace(UNSAFE_ALL, "");
  return multiline ? text : text.replace(/\s*\n\s*/g, " ");
}

/** The engine's SafeUrl: https:, mailto:, tel:, a path of the site ("/kontakt", not "//host") or an anchor ("#oferta"). */
export function safeLink(value) {
  const href = String(value ?? "").trim();
  if (!href || href.length > 2048) return false;
  if (/^\/(?![/\\])[^\\\s]*$/.test(href) || /^#[\w-]+$/.test(href)) return true;
  try {
    return SAFE_PROTOCOLS.includes(new URL(href).protocol);
  } catch {
    return false;
  }
}

// A link that can stand in [text](link): safe, no space, parentheses only in pairs, no "<" or ">".
const linkable = href => typeof href === "string" && HREF.test(href) && !/[<>]/.test(href) && safeLink(href);

/**
 * What a person typed as a link's address, as a link of the format: "example.com" → "https://example.com",
 * "anna@example.com" → "mailto:…", "+48 600 100 200" → "tel:+48600100200"; https:, mailto:, tel:, "/path" and
 * "#anchor" as they are. null when it cannot be one (http:, javascript:, a word, a space inside).
 */
export function linkHref(input) {
  let href = String(input ?? "").trim();
  if (!href) return null;
  if (/^[^\s@/:]+@[^\s@/]+\.[^\s@/]+$/.test(href)) href = `mailto:${href}`;
  else if (/^\+?[\d\s().-]+$/.test(href) && href.replace(/\D/g, "").length >= 6) href = `tel:${href.replace(/[^\d+]/g, "")}`;
  else if (/^(?:www\.)?[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+(?::\d+)?(?:[/?#]\S*)?$/u.test(href)) href = `https://${href}`;
  return linkable(href) ? href : null;
}

// ---- reading the format ---------------------------------------------------------------------------------------------
// The engine first replaces the links (their label gets its own bold and italic), then **bold** (its content has no
// "*"), then *italic* over the rest, so italic may hold bold and links, bold may hold links. The same steps here, with
// placeholders instead of HTML (\u0000 and \u0001 never stay in clean text).

function pieces(text, strong, links) {
  const nodes = [];
  for (const part of text.split(/(\u0000\d+\u0000|\u0001\d+\u0001)/)) {
    if (!part) continue;
    if (/^\u0000\d+\u0000$/.test(part)) {
      const link = links[Number(part.slice(1, -1))];
      // a link that is not safe shows its label alone (as the engine renders it)
      if (link.href) nodes.push(link);
      else nodes.push(...link.children);
    } else if (/^\u0001\d+\u0001$/.test(part)) {
      nodes.push({ type: "strong", children: pieces(strong[Number(part.slice(1, -1))], [], links) });
    } else nodes.push({ type: "text", text: part });
  }
  return nodes;
}

function emphasis(text, links) {
  const strong = [];
  const marked = text.replace(STRONG, (match, content) => `\u0001${strong.push(content) - 1}\u0001`);
  const nodes = [];
  let last = 0;
  for (const match of marked.matchAll(EM)) {
    nodes.push(...pieces(marked.slice(last, match.index), strong, links), { type: "em", children: pieces(match[1], strong, links) });
    last = match.index + match[0].length;
  }
  nodes.push(...pieces(marked.slice(last), strong, links));
  return nodes;
}

function inline(paragraph) {
  const links = [];
  const outer = paragraph.replace(LINK, (match, label, href) => {
    links.push({ type: "link", href: safeLink(href) ? href : null, children: emphasis(label, []) });
    return `\u0000${links.length - 1}\u0000`;
  });
  return emphasis(outer, links);
}

// "\n" inside a paragraph is a line break (<br>), also inside bold, italic or a link.
function breaks(nodes) {
  return nodes.flatMap(node => {
    if (node.type !== "text") return [{ ...node, children: breaks(node.children) }];
    return node.text.split("\n").flatMap((part, index) => [...(index ? [{ type: "br" }] : []), ...(part ? [{ type: "text", text: part }] : [])]);
  });
}

/**
 * The text as the engine shows it: paragraphs (split by a blank line, each trimmed), each a list of nodes:
 * { type: "text", text } | { type: "br" } | { type: "strong" | "em", children } | { type: "link", href, children }.
 * A link that is not safe is its label alone; nothing else is markup. Empty text: no paragraph.
 */
export function parseRichText(text, { multiline = true } = {}) {
  const value = cleanText(text, { multiline }).trim();
  if (!value) return [];
  return value.split(/\n\s*\n/).map(paragraph => breaks(inline(paragraph.trim())));
}

/**
 * The engine's HTML of the text (a preview): <p> per paragraph (none with multiline: false), <br>, <strong>, <em> and
 * <a class="link">, an https: link opening a new tab (rel="noopener noreferrer"; newTab: the words read out for it).
 * Every text escaped.
 */
export function richTextHtml(text, { multiline = true, newTab = "" } = {}) {
  const html = nodes => nodes.map(node => {
    if (node.type === "text") return escapeHtml(node.text);
    if (node.type === "br") return "<br>";
    if (node.type !== "link") return `<${node.type}>${html(node.children)}</${node.type}>`;
    const external = /^https:/i.test(node.href);
    const note = external && newTab ? `<span class="visually-hidden-inline"> ${escapeHtml(newTab)}</span>` : "";
    return `<a class="link" href="${escapeHtml(node.href)}"${external ? ' rel="noopener noreferrer" target="_blank"' : ""}>${html(node.children)}${note}</a>`;
  }).join("");
  const paragraphs = parseRichText(text, { multiline });
  return multiline ? paragraphs.map(paragraph => `<p>${html(paragraph)}</p>`).join("") : html(paragraphs[0] ?? []);
}

/**
 * Whether a value passes the engine's rule for its field (trimmed first, like the engine):
 * { ok, length, problems } with problems among "long" (over max, markers counted), "short" (under min), "html" ("<" or
 * ">"; rich only), "link" (a [text](link) that is not safe; rich only), "lines" (a line break with multiline: false),
 * "unsafe" (control or text-direction characters).
 */
export function checkRichText(value, { max = Infinity, min = 0, multiline = true, rich = true } = {}) {
  const text = String(value ?? "").trim();
  const problems = [];
  if (text.length > max) problems.push("long");
  if (text.length < min) problems.push("short");
  if (rich && /[<>]/.test(text)) problems.push("html");
  if (rich && [...text.matchAll(ANY_LINK)].some(match => !safeLink(match[1]))) problems.push("link");
  if (!multiline && /[\r\n]/.test(text)) problems.push("lines");
  if (UNSAFE.test(text)) problems.push("unsafe");
  return { ok: problems.length === 0, length: text.length, problems };
}

// ---- the model: runs of text with their marks -------------------------------------------------------------------------
// [{ text, b, i, href }]: "\n" a line break, "\n\n" between paragraphs; offsets count UTF-16 code units, like the DOM.

const PLAIN = Object.freeze({ b: false, i: false, href: null });
const run = (text, marks = PLAIN) => ({ text, b: Boolean(marks.b), i: Boolean(marks.i), href: marks.href || null });
const sameMarks = (a, b) => a.b === b.b && a.i === b.i && a.href === b.href;
const textOf = runs => runs.map(item => item.text).join("");

/** Line breaks never bold, italic or a link; empty runs gone; neighbours with the same marks one run. */
export function tidyRuns(runs) {
  const out = [];
  for (const item of runs) {
    for (const part of String(item.text).split(/(\n+)/)) {
      if (!part) continue;
      const next = part[0] === "\n" ? run(part) : run(part, item);
      const last = out.at(-1);
      if (last && sameMarks(last, next)) out[out.length - 1] = { ...last, text: last.text + next.text };
      else out.push(next);
    }
  }
  return out;
}

function splitRuns(runs, offset) {
  const left = [];
  const right = [];
  let at = 0;
  for (const item of runs) {
    const end = at + item.text.length;
    if (end <= offset) left.push(item);
    else if (at >= offset) right.push(item);
    else {
      left.push({ ...item, text: item.text.slice(0, offset - at) });
      right.push({ ...item, text: item.text.slice(offset - at) });
    }
    at = end;
  }
  return [left, right];
}

function cut(runs, start, end) {
  const [left, rest] = splitRuns(runs, start);
  const [middle, right] = splitRuns(rest, Math.max(0, end - start));
  return [left, middle, right];
}

/** The runs of a text in the format (what the engine shows: an unsafe link is its label). */
export function richTextRuns(text, { multiline = true } = {}) {
  const runs = [];
  const walk = (nodes, marks) => {
    for (const node of nodes) {
      if (node.type === "text") runs.push(run(node.text, marks));
      else if (node.type === "br") runs.push(run("\n"));
      else walk(node.children, node.type === "strong" ? { ...marks, b: true } : node.type === "em" ? { ...marks, i: true } : { ...marks, href: node.href });
    }
  };
  parseRichText(text, { multiline }).forEach((paragraph, index) => {
    if (index) runs.push(run("\n\n"));
    walk(paragraph, PLAIN);
  });
  return tidyRuns(runs);
}

// ---- writing the format -----------------------------------------------------------------------------------------------
// Each line on its own (no marker spans a line break), trimmed; empty lines split paragraphs, many of them one blank
// line. On a line: links first ([label](href), the marks all its words share outside it), then *italic* around
// **bold**, the spaces at a marker's edge moved outside it, more spaces in a row one. A "*" of the text never carries bold or italic (it would
// read as a marker; the format has no escape) and "]" never stands in a link's label.

function groups(items, keyOf) {
  const out = [];
  for (const item of items) {
    const key = Boolean(keyOf(item));
    if (out.at(-1)?.key === key) out.at(-1).items.push(item);
    else out.push({ key, items: [item] });
  }
  return out;
}

function wrap(text, marker) {
  if (!marker || !text.trim()) return text;
  return `${text.slice(0, text.length - text.trimStart().length)}${marker}${text.trim()}${marker}${text.slice(text.trimEnd().length)}`;
}

const emphasize = atoms => groups(atoms, atom => atom.i).map(({ key: italic, items }) =>
  wrap(groups(items, atom => atom.b).map(({ key: bold, items: inner }) => wrap(inner.map(atom => atom.text).join(""), bold ? "**" : "")).join(""), italic ? "*" : "")).join("");

const starsApart = parts => parts.flatMap(part => part.text.split(/(\*+)/).filter(Boolean)
  .map(text => (text[0] === "*" ? { text, b: false, i: false } : { text, b: part.b, i: part.i })));

function writeLine(runs, links = true) {
  const items = [];
  for (const item of runs) {
    const href = linkable(item.href) ? item.href : null;
    const last = items.at(-1);
    if (href && last?.href === href) last.runs.push(item);
    else items.push({ href, runs: [item] });
  }
  const atoms = items.flatMap(({ href, runs: parts }) => {
    // links: false: a typed or pasted "[text](address)" stays text ("] ("), only the links the text came with are links
    if (!href) return starsApart(links ? parts : parts.map(part => ({ ...part, text: part.text.replace(/\]\(/g, "] (") })));
    const b = parts.every(part => part.b);
    const i = parts.every(part => part.i);
    const label = emphasize(starsApart(parts.map(part => ({ text: part.text.replace(/\]/g, ""), b: part.b && !b, i: part.i && !i }))));
    if (!label.trim()) return [{ text: label, b, i }];
    return [{ text: label.slice(0, label.length - label.trimStart().length), b, i }, { text: `[${label.trim()}](${href})`, b, i },
      { text: label.slice(label.trimEnd().length), b, i }].filter(atom => atom.text);
  });
  // spaces moved out of markers meet the ones beside them: one space (as the page shows them)
  return emphasize(atoms).replace(/ {2,}/g, " ");
}

function trimLine(line) {
  const text = textOf(line);
  const lead = text.length - text.trimStart().length;
  const trail = text.length - text.trimEnd().length;
  return lead + trail >= text.length ? [] : cut(line, lead, text.length - trail)[1];
}

function writeRuns(runs, multiline, links = true) {
  const lines = [[]];
  for (const item of tidyRuns(runs)) {
    item.text.split("\n").forEach((part, index) => {
      if (index) lines.push([]);
      if (part) lines.at(-1).push({ ...item, text: part });
    });
  }
  const written = lines.map(line => writeLine(trimLine(line), links));
  if (!multiline) return written.filter(Boolean).join(" ");
  const paragraphs = [];
  let current = [];
  for (const line of written) {
    if (line) current.push(line);
    else if (current.length) {
      paragraphs.push(current.join("\n"));
      current = [];
    }
  }
  if (current.length) paragraphs.push(current.join("\n"));
  return paragraphs.join("\n\n");
}

/**
 * The runs as a text of the format. Read back (richTextRuns) and written again it gives the same text: what a field
 * saves, a field opened on it saves again unchanged. links: false: text never becomes a new link ("](" written "] (").
 */
export function runsText(runs, { multiline = true, links = true } = {}) {
  let text = writeRuns(runs, multiline, links);
  for (let round = 0; round < 3; round += 1) {
    const again = writeRuns(richTextRuns(text, { multiline }), multiline, links);
    if (again === text) break;
    text = again;
  }
  return text;
}

/**
 * The text as the field would save it: clean, one blank line between paragraphs, no spaces at line ends or inside a
 * marker's edge, an unsafe link's markup gone (its label stays). serializeRichText(draw(parse(x))) gives the same.
 */
export function normalizeRichText(text, { multiline = true, links = true } = {}) {
  return runsText(richTextRuns(text, { multiline }), { multiline, links });
}

// ---- editing the model (pure, for the tests) --------------------------------------------------------------------------

const clamp = (runs, offset) => Math.max(0, Math.min(textOf(runs).length, Number(offset) || 0));

function charAt(runs, index) {
  if (index < 0) return null;
  let at = 0;
  for (const item of runs) {
    if (index < at + item.text.length) return item.text[index - at] === "\n" ? null : item;
    at += item.text.length;
  }
  return null;
}

/** The marks typing at offset gets: the character before (at a line's start the one after); a link only inside one. */
export function marksAt(runs, offset) {
  const before = charAt(runs, offset - 1);
  const after = charAt(runs, offset);
  const base = before ?? after ?? PLAIN;
  return { b: base.b, i: base.i, href: before?.href && before.href === after?.href ? before.href : null };
}

/** Whether every character from start to end has the mark ("b" | "i"); collapsed: what typing there gets. */
export function markActive(runs, start, end, mark) {
  if (start >= end) return Boolean(marksAt(runs, start)[mark]);
  const chars = cut(runs, start, end)[1].filter(item => /[^\n]/.test(item.text));
  return chars.length > 0 && chars.every(item => item[mark]);
}

/** Bold or italic ("b" | "i") on from start to end, or off when all of it has it already. */
export function toggleMark(runs, start, end, mark) {
  const [from, to] = [clamp(runs, start), clamp(runs, end)].sort((a, b) => a - b);
  if (from === to) return tidyRuns(runs);
  const on = !markActive(runs, from, to, mark);
  const [left, middle, right] = cut(runs, from, to);
  return tidyRuns([...left, ...middle.map(item => ({ ...item, [mark]: on })), ...right]);
}

/** A link from start to end (href null: no link there). */
export function setLink(runs, start, end, href = null) {
  const [from, to] = [clamp(runs, start), clamp(runs, end)].sort((a, b) => a - b);
  const [left, middle, right] = cut(runs, from, to);
  return tidyRuns([...left, ...middle.map(item => ({ ...item, href: href || null })), ...right]);
}

/** text in place of start to end, with marks (by default what typing there gets). */
export function insertText(runs, start, end, text, marks = null) {
  const [from, to] = [clamp(runs, start), clamp(runs, end)].sort((a, b) => a - b);
  const [left, , right] = cut(runs, from, to);
  return tidyRuns([...left, run(String(text), marks ?? marksAt(runs, from)), ...right]);
}

/**
 * The whole link a selection is in ({ start, end, href }): collapsed, the link before or after the caret; otherwise one
 * link holding every character of it. null: no link there, or more than one.
 */
export function linkRange(runs, start, end = start) {
  const text = textOf(runs);
  const hrefs = [];
  for (const item of runs) for (let index = 0; index < item.text.length; index += 1) hrefs.push(item.text[index] === "\n" ? null : item.href);
  let at = -1;
  if (start >= end) at = hrefs[start - 1] ? start - 1 : hrefs[start] ? start : -1;
  else {
    const inside = [];
    for (let index = start; index < end; index += 1) if (text[index] !== "\n") inside.push(index);
    if (inside.length && inside.every(index => hrefs[index] && hrefs[index] === hrefs[inside[0]])) at = inside[0];
  }
  if (at < 0) return null;
  const href = hrefs[at];
  let from = at;
  let to = at + 1;
  while (from > 0 && hrefs[from - 1] === href) from -= 1;
  while (to < hrefs.length && hrefs[to] === href) to += 1;
  return { start: from, end: to, href };
}

const WORD = /[\p{L}\p{N}_'’-]/u;

/** The word around a caret inside one ([start, end]); null at a word's edge or between words. */
export function wordAt(text, offset) {
  if (!WORD.test(text[offset - 1] ?? "") || !WORD.test(text[offset] ?? "")) return null;
  let start = offset;
  let end = offset;
  while (start > 0 && WORD.test(text[start - 1])) start -= 1;
  while (end < text.length && WORD.test(text[end])) end += 1;
  return [start, end];
}

// ---- the DOM ----------------------------------------------------------------------------------------------------------

const BLOCK = /^(?:ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DD|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|FOOTER|FORM|H[1-6]|HEADER|HR|LI|MAIN|NAV|OL|P|PRE|SECTION|TABLE|TBODY|TD|TFOOT|TH|THEAD|TR|UL)$/;
const SKIP = /^(?:AUDIO|BUTTON|CANVAS|IFRAME|IMG|INPUT|NOSCRIPT|OBJECT|SCRIPT|SELECT|STYLE|SVG|TEMPLATE|TEXTAREA|VIDEO)$/;
const isBlock = node => node.nodeType === 1 && BLOCK.test(String(node.nodeName).toUpperCase());

/**
 * The runs of an editor's DOM and, for each point ({ node, offset }: a selection's boundary), its offset in them.
 * Only strong/b, em/i, a[href] (a safe link), br and blocks (p, div, li, …: paragraphs) mean something; anything else
 * (pasted or dropped markup) is its text. A block's last <br> only holds an empty line open (a browser's placeholder).
 */
export function readRichText(root, points = []) {
  const runs = [];
  const found = points.map(() => null);
  let length = 0;
  let started = false;
  let open = false;
  let trailingBreak = false;
  const push = (text, marks) => {
    runs.push(run(text, marks));
    length += text.length;
  };
  const begin = () => {
    if (open) return;
    if (started) push("\n\n");
    started = true;
    open = true;
    trailingBreak = false;
  };
  const end = () => {
    if (!open) return;
    if (trailingBreak) {
      runs.pop();
      length -= 1;
      found.forEach((value, index) => { if (value !== null && value > length) found[index] = length; });
    }
    open = false;
    trailingBreak = false;
  };
  const mark = (node, offset, base = length) => points.forEach((point, index) => {
    if (found[index] === null && point.node === node && point.offset === offset) found[index] = base;
  });
  const visit = (node, marks) => {
    if (node.nodeType === 3) {
      const raw = String(node.data ?? "");
      const text = cleanText(raw);
      if (text) begin();
      points.forEach((point, index) => {
        if (found[index] === null && point.node === node) found[index] = length + cleanText(raw.slice(0, point.offset)).length;
      });
      if (text) {
        push(text, marks);
        trailingBreak = false;
      }
      return;
    }
    if (node.nodeType !== 1 && node !== root) return;
    const tag = String(node.nodeName ?? "").toUpperCase();
    if (tag === "BR") {
      begin();
      push("\n");
      trailingBreak = true;
      return;
    }
    if (SKIP.test(tag)) return;
    const href = tag === "A" ? node.getAttribute?.("href") : null;
    const own = tag === "STRONG" || tag === "B" ? { ...marks, b: true } : tag === "EM" || tag === "I" ? { ...marks, i: true }
      : tag === "A" ? { ...marks, href: linkable(href) ? href : null } : marks;
    const block = node !== root && isBlock(node);
    const children = [...node.childNodes];
    if (block) {
      end();
      if (!children.some(isBlock)) begin();
    }
    children.forEach((child, index) => {
      mark(node, index);
      visit(child, own);
    });
    mark(node, children.length);
    if (block) end();
  };
  visit(root, PLAIN);
  end();
  return { runs: tidyRuns(runs), offsets: found.map(value => (value === null ? length : value)) };
}

/** The editor's DOM as a text of the format (see readRichText). */
export function serializeRichText(root, { multiline = true } = {}) {
  return runsText(readRichText(root).runs, { multiline });
}

/**
 * Draws runs into an editor: <p> per paragraph ("\n\n" split from the left), <br> per line break, text in <strong>,
 * <em> and <a href>; an empty paragraph or one ending in a line break gets the browser's placeholder <br>. Returns the
 * places of the caret (for selectRange).
 */
export function drawRichText(root, runs) {
  const doc = root.ownerDocument;
  const model = tidyRuns(runs);
  const text = textOf(model);
  const ranges = [];
  let from = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (text[index] === "\n" && text[index + 1] === "\n") {
      ranges.push([from, index]);
      from = index + 2;
      index += 1;
    }
  }
  ranges.push([from, text.length]);
  const slots = [];
  const paragraphs = ranges.map(([start, end]) => {
    const p = doc.createElement("p");
    slots.push({ kind: "paragraph", node: p, at: start });
    let offset = start;
    let link = null;
    for (const item of cut(model, start, end)[1].flatMap(part => part.text.split(/(\n)/).filter(Boolean).map(text => ({ ...part, text })))) {
      if (item.text === "\n") {
        link = null;
        const br = doc.createElement("br");
        p.append(br);
        slots.push({ kind: "br", node: br, parent: p, at: offset });
        offset += 1;
        continue;
      }
      let parent = p;
      if (item.href) {
        if (link?.href !== item.href) {
          const a = doc.createElement("a");
          a.setAttribute("href", item.href);
          a.setAttribute("title", item.href);
          p.append(a);
          link = { href: item.href, node: a };
        }
        parent = link.node;
      } else link = null;
      const node = doc.createTextNode(item.text);
      let outer = node;
      if (item.b) {
        const strong = doc.createElement("strong");
        strong.append(outer);
        outer = strong;
      }
      if (item.i) {
        const em = doc.createElement("em");
        em.append(outer);
        outer = em;
      }
      parent.append(outer);
      slots.push({ kind: "text", node, at: offset, end: offset + item.text.length });
      offset += item.text.length;
    }
    if (start === end || text[end - 1] === "\n") p.append(doc.createElement("br"));
    return p;
  });
  root.replaceChildren(...paragraphs);
  return slots;
}

const indexIn = (parent, node) => Array.prototype.indexOf.call(parent.childNodes, node);

/** The DOM point ([node, offset]) of a model offset in what drawRichText drew. */
export function pointAt(slots, offset) {
  for (const slot of slots) if (slot.kind === "text" && slot.at <= offset && offset <= slot.end) return [slot.node, offset - slot.at];
  for (const slot of slots) if (slot.kind === "br" && slot.at + 1 === offset) return [slot.parent, indexIn(slot.parent, slot.node) + 1];
  for (const slot of slots) if (slot.kind === "br" && slot.at === offset) return [slot.parent, indexIn(slot.parent, slot.node)];
  for (const slot of slots) if (slot.kind === "paragraph" && slot.at === offset) return [slot.node, 0];
  const last = slots.filter(slot => slot.kind === "paragraph" && slot.at <= offset).at(-1) ?? slots[0];
  return last ? [last.node, 0] : null;
}

// ---- the field --------------------------------------------------------------------------------------------------------

const TOOLS = [
  { command: "bold", words: "richText.bold", key: "B", drawing: "bold" },
  { command: "italic", words: "richText.italic", key: "I", drawing: "italic" },
  { command: "link", words: "richText.link", key: "K", drawing: "link" },
  { command: "undo", words: "richText.undo", key: "Z", drawing: "undo" },
  { command: "redo", words: "richText.redo", key: "Shift+Z", drawing: "redo" }
];

/** The field's markup (escaped; no style attributes: the Mytko CSP has none). */
export function richTextMarkup({ id, label = "", ariaLabel = "", placeholder = "", max = Infinity, rich = true, multiline = true, links = true, mac = false, say }) {
  const ids = { label: `${escapeHtml(id)}-label`, count: `${escapeHtml(id)}-count`, note: `${escapeHtml(id)}-note` };
  const counted = Number.isFinite(max);
  const name = label ? ` aria-labelledby="${ids.label}"` : ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : "";
  const described = ` aria-describedby="${counted ? `${ids.count} ` : ""}${ids.note}"`;
  const hint = placeholder ? ` placeholder="${escapeHtml(placeholder)}"` : "";
  let head = "";
  if (label) head = rich ? `<span class="rich-text__label" id="${ids.label}">${escapeHtml(label)}</span>`
    : `<label class="rich-text__label" id="${ids.label}" for="${escapeHtml(id)}">${escapeHtml(label)}</label>`;
  let field;
  if (!rich) {
    field = multiline
      ? `<textarea class="rich-text__area rich-text__field" id="${escapeHtml(id)}" rows="4"${name}${described}${hint} spellcheck="true"></textarea>`
      : `<input class="rich-text__area rich-text__field" type="text" id="${escapeHtml(id)}"${name}${described}${hint} spellcheck="true">`;
  } else {
    const tools = TOOLS.filter(({ command }) => links || command !== "link").map(({ command, words, key, drawing }, index) => {
      const keys = mac ? `${key.startsWith("Shift+") ? "⇧" : ""}⌘${key.replace("Shift+", "")}` : `Ctrl+${key}`;
      const shortcut = `Control+${key} Meta+${key}`;
      const state = command === "undo" || command === "redo" ? " disabled" : ' aria-pressed="false"';
      return `${command === "undo" ? '<span class="rich-text__sep" aria-hidden="true"></span>' : ""}<button type="button" class="rich-text__tool" data-command="${command}"
        aria-label="${escapeHtml(say(words))}" title="${escapeHtml(`${say(words)} (${keys})`)}" aria-keyshortcuts="${shortcut}"${state} tabindex="${index ? -1 : 0}">${icon(drawing, 18)}</button>`;
    }).join("");
    field = `<div class="rich-text__toolbar" role="toolbar" aria-label="${escapeHtml(say("richText.toolbar"))}" aria-controls="${escapeHtml(id)}">${tools}</div>
      <div class="rich-text__area is-empty" id="${escapeHtml(id)}" contenteditable="true" role="textbox" aria-multiline="${multiline}"${name}${described}${
        placeholder ? ` aria-placeholder="${escapeHtml(placeholder)}" data-placeholder="${escapeHtml(placeholder)}"` : ""} spellcheck="true"></div>`;
  }
  const counter = counted ? `<span class="rich-text__count" id="${ids.count}"><span aria-hidden="true" data-count>0 / ${max}</span>
      <span class="rich-text__sr" data-count-words>${escapeHtml(say("richText.count", { count: 0, max }))}</span></span>` : "";
  return `${head}<div class="rich-text__box">${field}</div>
    <div class="rich-text__foot"><p class="rich-text__note" id="${ids.note}" data-note aria-live="polite" hidden></p>${counter}</div>`;
}

/** The link dialog's markup: the address (and the words, for a new link at the caret), its error, remove for a link. */
export function linkDialogMarkup({ id, href = "", askText = false, remove = false, say }) {
  const base = escapeHtml(id);
  return `<div class="dialog__body">
    <header class="dialog__head"><h2>${escapeHtml(say("richText.linkTitle"))}</h2>
      <button type="button" class="icon-btn" data-close aria-label="${escapeHtml(say("richText.close"))}">${icon("x")}</button></header>
    <form class="rich-text-link" novalidate>
      <label class="field"><span>${escapeHtml(say("richText.linkUrl"))}</span>
        <input type="text" name="href" value="${escapeHtml(href)}" inputmode="url" autocomplete="url" autocapitalize="none" spellcheck="false"
          maxlength="2048" aria-describedby="${base}-link-hint ${base}-link-error"></label>
      <p class="field__hint rich-text-link__hint" id="${base}-link-hint">${escapeHtml(say("richText.linkHint"))}</p>
      ${askText ? `<label class="field"><span>${escapeHtml(say("richText.linkText"))}</span><input type="text" name="text" maxlength="300"></label>` : ""}
      <p class="field-error" id="${base}-link-error" data-error role="alert" hidden></p>
      <div class="dialog__actions">
        ${remove ? `<button type="button" class="btn btn--ghost btn--danger-text dialog__left" data-unlink>${escapeHtml(say("richText.linkRemove"))}</button>` : ""}
        <button type="button" class="btn btn--ghost" data-close>${escapeHtml(say("richText.cancel"))}</button>
        <button type="submit" class="btn btn--primary">${escapeHtml(say("richText.linkSave"))}</button>
      </div>
    </form>
  </div>`;
}

// The message under the field for its problems (the first that matters; "short" only once the field was left).
function message(problems, { touched, max, min, rich, say }) {
  if (problems.includes("html")) return say("richText.noHtml");
  if (problems.includes("link")) return say("richText.badLink");
  if (problems.includes("long")) return say(rich ? "richText.tooLong" : "richText.tooLongPlain", { max });
  if (problems.includes("short") && touched) return say("richText.tooShort", { min });
  return "";
}

/**
 * Mounts the field into container (appended). Options: value, max (characters as saved, markers counted), min,
 * multiline (true), rich (true), links (true; false: no Link button and no Ctrl/Cmd+K, the links of the value stay and
 * their words can change, nothing typed, pasted or dropped becomes a link), placeholder, label (shown above it) or
 * ariaLabel, id, lang, texts / labels (words), onChange(value) after each change by the person. Returns { element, value(), set(value), focus(), valid(),
 * problems(), destroy() }.
 */
export function richTextEditor(container, { value = "", max = Infinity, min = 0, multiline = true, rich = true, links = true, placeholder = "",
  label = "", ariaLabel = "", id = `rich-text-${++count}`, lang = null, texts = {}, labels = {}, onChange = () => {} } = {}) {
  const say = componentTexts(lang, { ...labels, ...texts });
  const doc = container.ownerDocument;
  const view = doc.defaultView ?? globalThis;
  const mac = /Mac|iPhone|iPad/.test(view.navigator?.platform ?? "");
  const element = doc.createElement("div");
  element.className = `rich-text${rich ? "" : " rich-text--plain"}${multiline ? "" : " rich-text--line"}`;
  element.innerHTML = richTextMarkup({ id, label, ariaLabel, placeholder, max, rich, multiline, links, mac, say });
  container.append(element);
  const area = element.querySelector(".rich-text__area");
  const note = element.querySelector("[data-note]");
  const countShown = element.querySelector("[data-count]");
  const countWords = element.querySelector("[data-count-words]");
  const toolbar = element.querySelector(".rich-text__toolbar");
  const tool = command => toolbar?.querySelector(`[data-command="${command}"]`);
  const options = { multiline, links };
  // links: false: the addresses the value came with (set()); a link to any other (a dropped one) is its words alone
  const known = new Set();
  const own = runs => (links ? runs : tidyRuns(runs.map(item => (item.href && !known.has(item.href) ? { ...item, href: null } : item))));
  let last = null;
  let touched = false;
  let destroyed = false;
  const listeners = [];
  const on = (target, type, handler, extra) => {
    target.addEventListener(type, handler, extra);
    listeners.push(() => target.removeEventListener(type, handler, extra));
  };

  // an app's own <label for="id"> names the editable area (a <label> cannot point at a contenteditable)
  if (rich && !label && !ariaLabel) {
    const outer = [...doc.querySelectorAll("label[for]")].find(node => node.htmlFor === id);
    if (outer) {
      outer.id ||= `${id}-label`;
      area.setAttribute("aria-labelledby", outer.id);
      on(outer, "click", () => area.focus());
    }
  }

  // ---- the rich field's state: the drawn model, the selection as offsets, pending marks, the history
  let slots = [];
  let selection = { start: 0, end: 0 };
  let pending = null;
  let composing = false;
  let dialogOpen = false;
  let openBox = null;
  const history = { entries: [], index: -1, at: 0, kind: "" };

  const snapshot = () => own(readRichText(area).runs);
  const current = () => (rich ? runsText(snapshot(), options) : cleanText(area.value, options).trim());

  // the selection inside the area as offsets of the model (false: it is elsewhere)
  const syncSelection = () => {
    const chosen = doc.getSelection?.();
    if (!chosen?.rangeCount) return null;
    const range = chosen.getRangeAt(0);
    if (!area.contains(range.startContainer) || !area.contains(range.endContainer)) return null;
    const read = readRichText(area, [{ node: range.startContainer, offset: range.startOffset }, { node: range.endContainer, offset: range.endOffset }]);
    const [start, end] = read.offsets;
    selection = { start: Math.min(start, end), end: Math.max(start, end) };
    return own(read.runs);
  };

  const select = (start, end) => {
    const chosen = doc.getSelection?.();
    const from = pointAt(slots, start);
    const to = pointAt(slots, end);
    if (!chosen || !from || !to) return;
    const range = doc.createRange();
    range.setStart(...from);
    range.setEnd(...to);
    chosen.removeAllRanges();
    chosen.addRange(range);
  };

  const pressed = (command, value) => tool(command)?.setAttribute("aria-pressed", value ? "true" : "false");
  const showTools = runs => {
    if (!toolbar) return;
    const { start, end } = selection;
    const marks = pending ?? { b: markActive(runs, start, end, "b"), i: markActive(runs, start, end, "i") };
    pressed("bold", marks.b);
    pressed("italic", marks.i);
    pressed("link", Boolean(linkRange(runs, start, end)));
    tool("undo").disabled = history.index <= 0;
    tool("redo").disabled = history.index >= history.entries.length - 1;
  };

  // counter, message, placeholder, toolbar; onChange when the value is new
  const refresh = (runs = rich ? snapshot() : null, { quiet = false } = {}) => {
    const now = rich ? runsText(runs, options) : current();
    const { problems } = checkRichText(now, { max, min, multiline, rich });
    if (countShown) {
      countShown.textContent = `${now.length} / ${max}`;
      countWords.textContent = say("richText.count", { count: now.length, max });
    }
    element.classList.toggle("is-near", now.length <= max && now.length >= max * 0.9);
    element.classList.toggle("is-over", now.length > max);
    const words = message(problems, { touched, max, min, rich, say });
    if (note.textContent !== words) note.textContent = words;
    note.hidden = !words;
    element.classList.toggle("is-invalid", Boolean(words));
    area.setAttribute("aria-invalid", words ? "true" : "false");
    if (rich) {
      area.classList.toggle("is-empty", !textOf(runs));
      showTools(runs);
    }
    if (now !== last) {
      const first = last === null;
      last = now;
      if (!first && !quiet) onChange(now);
    }
  };

  // one step of the history: the model and the selection after a change (typing within a second is one step)
  const remember = (runs, kind = "") => {
    const entry = { runs, start: selection.start, end: selection.end };
    const now = Date.now();
    const top = history.index === history.entries.length - 1;
    if (kind && kind === history.kind && now - history.at < 1000 && top && history.index > 0) history.entries[history.index] = entry;
    else {
      history.entries.splice(history.index + 1);
      history.entries.push(entry);
      if (history.entries.length > 100) history.entries.shift();
      history.index = history.entries.length - 1;
    }
    history.at = now;
    history.kind = kind;
  };

  // draws a model, puts the selection back (when the field has the focus or should get it), remembers the step
  const apply = (runs, start, end, { record = true, focus = true, quiet = false } = {}) => {
    const model = tidyRuns(runs);
    slots = drawRichText(area, model);
    const length = textOf(model).length;
    selection = { start: Math.min(start, length), end: Math.min(end, length) };
    if (focus) {
      if (doc.activeElement !== area) area.focus({ preventScroll: true });
      select(selection.start, selection.end);
    }
    if (record) remember(model);
    refresh(model, { quiet });
  };

  const undo = () => {
    if (history.index <= 0) return;
    history.index -= 1;
    history.kind = "";
    const entry = history.entries[history.index];
    apply(entry.runs, entry.start, entry.end, { record: false });
  };
  const redo = () => {
    if (history.index >= history.entries.length - 1) return;
    history.index += 1;
    history.kind = "";
    const entry = history.entries[history.index];
    apply(entry.runs, entry.start, entry.end, { record: false });
  };

  const insert = (text, marks = null) => {
    const runs = syncSelection() ?? snapshot();
    const { start, end } = selection;
    if (!text && start === end) return;
    apply(insertText(runs, start, end, text, marks), start + text.length, start + text.length);
  };

  // bold or italic: on the selection; a caret inside a word: on that word; else on what is typed next
  const format = mark => {
    const runs = syncSelection() ?? snapshot();
    let { start, end } = selection;
    if (start === end) {
      const word = wordAt(textOf(runs), start);
      if (!word) {
        const marks = pending ?? marksAt(runs, start);
        pending = { ...marks, [mark]: !marks[mark], at: start };
        if (doc.activeElement !== area) {
          apply(runs, start, end, { record: false, quiet: true });
        }
        showTools(runs);
        return;
      }
      [start, end] = word;
    }
    pending = null;
    apply(toggleMark(runs, start, end, mark), selection.start, selection.end);
  };

  const openLink = () => {
    if (dialogOpen) return;
    const runs = syncSelection() ?? snapshot();
    const { start, end } = selection;
    const existing = linkRange(runs, start, end);
    const askText = !existing && start === end;
    let done = false;
    dialogOpen = true;
    const box = openBox = dialog("dialog--form dialog--narrow rich-text-dialog", linkDialogMarkup({ id, href: existing?.href ?? "", askText, remove: Boolean(existing), say }));
    const form = box.querySelector("form");
    const address = form.elements.href;
    const error = form.querySelector("[data-error]");
    const finish = (model, from, to) => {
      done = true;
      box.close();
      apply(model, from, to);
    };
    form.addEventListener("submit", event => {
      event.preventDefault();
      const href = linkHref(address.value);
      if (!href) {
        error.textContent = say("richText.linkInvalid");
        error.hidden = false;
        address.setAttribute("aria-invalid", "true");
        address.focus();
        return;
      }
      if (askText) {
        const words = cleanText(form.elements.text.value, { multiline: false }).trim() || address.value.trim();
        const model = insertText(runs, start, end, words, { ...marksAt(runs, start), href });
        return finish(model, start + words.length, start + words.length);
      }
      const range = existing ?? { start, end };
      finish(setLink(runs, range.start, range.end, href), range.end, range.end);
    });
    address.addEventListener("input", () => {
      error.hidden = true;
      address.removeAttribute("aria-invalid");
    });
    form.querySelector("[data-unlink]")?.addEventListener("click", () => finish(setLink(runs, existing.start, existing.end, null), existing.start, existing.end));
    box.addEventListener("close", () => {
      dialogOpen = false;
      openBox = null;
      // closed without a change: back to the text, the selection as it was
      if (!done && !destroyed) apply(runs, start, end, { record: false, quiet: true });
    });
    address.focus();
    address.select();
  };

  const command = name => {
    if (name === "bold") format("b");
    else if (name === "italic") format("i");
    else if (name === "link" && links) openLink();
    else if (name === "undo") undo();
    else if (name === "redo") redo();
  };

  // the browser's own markup (a <div>, a <span>, a style, text straight in the area): drawn again from what it means
  const foreign = () => [...area.childNodes].some(node => node.nodeType !== 1 || node.nodeName !== "P")
    || area.querySelector(":not(p, br, strong, em, a), p p, strong p, em p, a p, a:not([href]), [style], [class]") !== null;

  const afterInput = kind => {
    const runs = syncSelection() ?? snapshot();
    pending = null;
    if (kind === "insertFromDrop" || foreign()) {
      apply(runs, selection.start, selection.end, { record: false, focus: doc.activeElement === area });
    }
    remember(runs, /^insert(Text|CompositionText|ReplacementText)$/.test(kind) ? "insert" : /^delete/.test(kind) ? "delete" : "");
    refresh(runs);
  };

  if (rich) {
    on(area, "keydown", event => {
      if (event.isComposing || composing) return;
      const key = /^[a-z]$/i.test(event.key) ? event.key.toLowerCase() : String(event.code ?? "").replace(/^Key/, "").toLowerCase();
      if ((event.ctrlKey || event.metaKey) && !event.altKey) {
        const action = { b: "bold", i: "italic", k: links ? "link" : "", z: event.shiftKey ? "redo" : "undo", y: event.metaKey ? "" : "redo" }[key];
        if (action) {
          event.preventDefault();
          command(action);
          return;
        }
        if (key === "u") event.preventDefault(); // no underline in the format
      }
      if (event.key === "Enter") {
        event.preventDefault();
        if (multiline) insert(event.shiftKey ? "\n" : "\n\n", PLAIN);
      }
    });
    on(area, "beforeinput", event => {
      const kind = event.inputType;
      if (kind === "historyUndo" || kind === "historyRedo") {
        event.preventDefault();
        if (kind === "historyUndo") undo();
        else redo();
      } else if (kind === "formatBold" || kind === "formatItalic") {
        event.preventDefault();
        format(kind === "formatBold" ? "b" : "i");
      } else if (kind.startsWith("format") || /^insert(OrderedList|UnorderedList|HorizontalRule|Link)$/.test(kind)) {
        event.preventDefault();
      } else if (kind === "insertParagraph" || kind === "insertLineBreak") {
        event.preventDefault();
        if (multiline) insert(kind === "insertParagraph" ? "\n\n" : "\n", PLAIN);
      } else if (kind === "insertText" && !event.isComposing && event.data) {
        const text = cleanText(event.data, options);
        // the marks chosen for what is typed next, or a character the format does not keep
        if (pending || text !== event.data) {
          event.preventDefault();
          const marks = pending;
          pending = null;
          insert(text, marks);
        }
      }
    });
    on(area, "input", event => {
      if (!composing) afterInput(event.inputType ?? "");
    });
    on(area, "compositionstart", () => { composing = true; });
    on(area, "compositionend", () => {
      composing = false;
      afterInput("insertCompositionText");
    });
    on(area, "paste", event => {
      event.preventDefault();
      const text = cleanText(event.clipboardData?.getData("text/plain") ?? "", options);
      if (text) insert(text);
    });
    on(doc, "selectionchange", () => {
      if (destroyed || composing) return;
      const runs = syncSelection();
      if (!runs) return;
      if (pending && (selection.start !== pending.at || selection.end !== pending.at)) pending = null;
      showTools(runs);
    });
    // the toolbar: a click keeps the selection in the text; arrows move between the buttons (one tab stop)
    on(toolbar, "mousedown", event => {
      if (event.target.closest(".rich-text__tool")) event.preventDefault();
    });
    on(toolbar, "click", event => {
      const button = event.target.closest(".rich-text__tool");
      if (button && !button.disabled) command(button.dataset.command);
    });
    on(toolbar, "keydown", event => {
      const buttons = [...toolbar.querySelectorAll(".rich-text__tool:not(:disabled)")];
      const at = buttons.indexOf(doc.activeElement);
      const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: buttons.length - 1 }[event.key];
      if (next === undefined || at < 0) return;
      event.preventDefault();
      const target = buttons[(next + buttons.length) % buttons.length];
      for (const button of toolbar.querySelectorAll(".rich-text__tool")) button.tabIndex = button === target ? 0 : -1;
      target.focus();
    });
    const name = element.querySelector(".rich-text__label");
    if (name) on(name, "click", () => area.focus());
  } else {
    on(area, "input", () => {
      const cleaned = cleanText(area.value, options);
      if (cleaned !== area.value) {
        const caret = cleanText(area.value.slice(0, area.selectionStart ?? area.value.length), options).length;
        area.value = cleaned;
        area.setSelectionRange?.(caret, caret);
      }
      refresh();
    });
    on(area, "paste", event => {
      const text = event.clipboardData?.getData("text/plain");
      if (text == null) return;
      const cleaned = cleanText(text, options);
      // the browser's own paste (its undo) unless the text needs cleaning
      if (cleaned === text) return;
      event.preventDefault();
      area.setRangeText(cleaned, area.selectionStart, area.selectionEnd, "end");
      refresh();
    });
  }

  // left: a short text says so now; the text shows as it is saved (literal markers typed become what they mean)
  on(element, "focusout", event => {
    if (dialogOpen || (event.relatedTarget && element.contains(event.relatedTarget))) return;
    touched = true;
    if (rich && !composing) {
      const runs = snapshot();
      const saved = richTextRuns(runsText(runs, options), options);
      if (JSON.stringify(saved) !== JSON.stringify(runs)) apply(saved, 0, 0, { record: false, focus: false, quiet: true });
    }
    refresh();
  });

  const set = text => {
    pending = null;
    if (rich) {
      history.entries = [];
      history.index = -1;
      history.kind = "";
      const model = richTextRuns(text, options);
      known.clear();
      for (const item of model) if (item.href) known.add(item.href);
      apply(model, 0, 0, { focus: false, quiet: true });
    } else {
      area.value = cleanText(text, options);
      refresh(null, { quiet: true });
    }
    last = current();
  };
  set(value);

  return {
    element,
    value: current,
    set,
    focus() {
      area.focus();
      if (rich && !syncSelection()) {
        const end = textOf(snapshot()).length;
        apply(snapshot(), end, end, { record: false, quiet: true });
      }
    },
    valid: () => checkRichText(current(), { max, min, multiline, rich }).ok,
    problems: () => checkRichText(current(), { max, min, multiline, rich }).problems,
    destroy() {
      destroyed = true;
      openBox?.close();
      for (const off of listeners.splice(0)) off();
      element.remove();
    }
  };
}
