// The renderer of Mytko's legal texts (0.24.0): the privacy policy (privacy.js) and the terms of service (terms.js) are
// data of one shape (locales/privacy.js, locales/terms.js) and this module makes HTML of either. No DOM: runs in the
// page, on an app's server and in Node (the build tools, the tests).
//
// A kind names the text: "privacy" gives <article class="privacy">, sections id="privacy-<id>", references
// href="#privacy-<id>", <body class="privacy-page"> and errors "privacy: …"; "terms" the same with terms.
//
// A text: { version, effective, flags?, langs: { <lang>: { title, subtitle?, intro, unpublished, name, languages,
// sections } } }. A section: { id, number?, title, anchor?, flag?, blocks, sections? } (anchor: one more fixed id, on its
// heading, e.g. "zwroty"). A block: { p }, { ul: [item] }, { ol: [item], start? } (start: the first item's number, for
// numbering that goes on across parts), { address: [line] }, { table: { head, rows } }, each with an optional flag. A
// list item: inline, or { text, blocks?, flag? }. A table row: [cell] or { cells, flag }. Inline text: a string, or a
// list of strings and { b }, { code }, { a, href } (https:, mailto:, tel:), { ref: sectionId, text }, { lang, text },
// { flag, text }. Placeholders in strings: {version}, {effective}.
//
// Every word of the text is escaped; no style attributes, scripts or event handlers, so a page with a CSP without
// unsafe-inline shows it as it is. Links only to https:, mailto: and tel:; one outside mytko.dev gets
// rel="external noopener noreferrer". A part with a flag is left out unless the app turns the flag on (the defaults are
// the text's flags).

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = value => String(value).replace(/[&<>"']/g, char => ENTITIES[char]);
const DATE_LOCALES = { pl: "pl-PL", uk: "uk-UA", en: "en-GB" };
const SAFE_HREF = /^(?:https:\/\/[^\s"'<>`]+|mailto:[^\s"'<>`]+|tel:\+?[0-9]+)$/;
const OWN_SITE = /^https:\/\/(?:[a-z0-9-]+\.)*mytko\.dev(?:[/?#]|$)/i;
const ITEM_KEYS = new Set(["text", "blocks", "flag"]);
const NOUNS = { privacy: "the policy", terms: "the terms" };

/** The flags in effect: each of the text's flags, from `flags` when given there (true only for true), else its default. */
export function legalFlags(flags = {}, text = {}) {
  return Object.fromEntries(Object.entries(text.flags ?? {}).map(([name, fallback]) =>
    [name, flags?.[name] === undefined ? fallback === true : flags[name] === true]));
}

/** "2026-12-05" in the language's words: "5 grudnia 2026", "5 грудня 2026 р.", "5 December 2026". */
export function legalDate(day, lang = "pl", kind = "legal") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(day))) throw new TypeError(`${kind}: a day is "YYYY-MM-DD", not ${day}`);
  return new Intl.DateTimeFormat(DATE_LOCALES[lang] ?? lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${day}T00:00:00Z`));
}

/** One version of a text from an archive { "<version>": text }: the current one when `version` is not given. */
export function legalVersion(versions, version, current, kind = "legal") {
  const key = version === undefined || version === null ? current : String(version);
  if (!Object.hasOwn(versions, key)) throw new RangeError(`${kind}: no version "${key}" (${Object.keys(versions).join(", ")})`);
  return versions[key];
}

/** The text as one <article class="<kind>">: h{level} title, h{level+1} sections, h{level+2} their parts. */
export function renderLegal(text, kind, { lang = "pl", flags, level = 1 } = {}) {
  const ctx = context(text, kind, lang, flags, level);
  const { words } = ctx;
  const head = [`<header class="${kind}__head">`, `<h${ctx.level} class="${kind}__title">${inline(words.title, ctx)}</h${ctx.level}>`,
    ...(words.subtitle === undefined ? [] : [`<p class="${kind}__subtitle">${inline(words.subtitle, ctx)}</p>`]),
    ...words.intro.map(line => `<p class="${kind}__meta">${inline(line, ctx)}</p>`), "</header>"];
  const sections = words.sections.map(node => section(node, ctx, 1)).filter(Boolean);
  return [`<article class="${kind}" lang="${escape(lang)}">`, ...head, ...sections, "</article>"].join("\n");
}

/**
 * A whole page: the text in <main>, the stylesheet linked (no inline styles), <title> "<title> | <site>". alternates:
 * { pl, uk, en } addresses of the text in each language: <link rel="alternate" hreflang> and links to switch the
 * language. pdf: a page to print into a PDF (no language links, body.<kind>-page--pdf, the light Mytko tokens).
 */
export function legalDocument(text, kind, { lang = "pl", flags, level = 1, stylesheet, alternates = null, site = "Mytko", pdf = false } = {}) {
  const ctx = context(text, kind, lang, flags, level);
  const { words } = ctx;
  const others = pdf ? [] : Object.keys(text.langs).filter(code => alternates?.[code]);
  checkHref(stylesheet, kind, true);
  for (const code of others) checkHref(alternates[code], kind, true);
  const head = ['<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escape(`${plain(words.title)} | ${site}`)}</title>`,
    ...(words.subtitle === undefined ? [] : [`<meta name="description" content="${escape(plain(words.subtitle))}">`]),
    `<link rel="stylesheet" href="${escape(stylesheet)}">`,
    ...others.map(code => `<link rel="alternate" hreflang="${escape(code)}" href="${escape(alternates[code])}">`)];
  const nav = others.length > 1 ? [`<nav class="${kind}-page__langs" aria-label="${escape(plain(words.languages))}">`,
    ...others.map(code => `<a href="${escape(alternates[code])}" hreflang="${escape(code)}" lang="${escape(code)}"${code === lang ? ' aria-current="page"' : ""}>${escape(plain(text.langs[code].name))}</a>`),
    "</nav>"] : [];
  return ["<!doctype html>", `<html lang="${escape(lang)}"${pdf ? ' data-theme="light"' : ""}>`, "<head>", ...head, "</head>", `<body class="${kind}-page${pdf ? ` ${kind}-page--pdf` : ""}">`,
    `<main class="${kind}-page__main">`, ...nav, renderLegal(text, kind, { lang, flags, level }), "</main>", "</body>", "</html>", ""].join("\n");
}

/**
 * 0.29.1: a date that ends with its own dot ("16 грудня 2026 р.") takes the sentence's dot after it (one dot, not two).
 * The versions archived before stay exactly as they were published, their double dot too: what clients accepted.
 */
const PUBLISHED_WITH_TWO_DOTS = { privacy: ["1.0", "1.1", "1.2"], terms: ["1.0"] };

function context(text, kind, lang, flags, level) {
  const words = text.langs[lang];
  if (!words) throw new RangeError(`${kind}: no text in "${lang}" (${Object.keys(text.langs).join(", ")})`);
  const effective = text.effective
    ? `<time datetime="${escape(text.effective)}">${escape(legalDate(text.effective, lang, kind))}</time>`
    : escape(words.unpublished);
  const top = Math.min(Math.max(Math.trunc(Number(level)) || 1, 1), 4);
  const oneDot = !(PUBLISHED_WITH_TWO_DOTS[kind] ?? []).includes(text.version);
  return { kind, words, level: top, on: legalFlags(flags, text), values: { version: escape(text.version), effective }, oneDot };
}

const shown = (node, ctx) => node.flag === undefined || ctx.on[node.flag] === true;

// The words alone (a <title>, an attribute): every part, flags or not, without markup.
function plain(node) {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(plain).join("");
  return plain(node.b ?? node.code ?? node.a ?? node.text ?? "");
}

// In the text: https:, mailto:, tel: only. An app's own addresses (alternates, the stylesheet) may also be paths of its
// site (no colon, so no scheme).
function checkHref(href, kind, path = false) {
  if (typeof href === "string" && (SAFE_HREF.test(href) || (path && /^[^\s"'<>`:]+$/.test(href)))) return href;
  throw new TypeError(`${kind}: not a link ${NOUNS[kind] ?? "the text"} may have: ${href}`);
}

function inline(node, ctx) {
  // A date that ends with its own dot ("16 грудня 2026 р.", in its <time>) takes the sentence's dot: one dot (ctx.oneDot).
  if (typeof node === "string") return escape(node).replace(/\{(version|effective)\}(\.?)/g, (_, name, dot) => (dot && ctx.oneDot && String(ctx.values[name]).replace(/<[^>]*>/g, "").endsWith(".") ? ctx.values[name] : `${ctx.values[name]}${dot}`));
  if (Array.isArray(node)) return node.map(part => inline(part, ctx)).join("");
  if (!node || typeof node !== "object") throw new TypeError(`${ctx.kind}: not text: ${node}`);
  if ("flag" in node) return shown(node, ctx) ? inline(node.text, ctx) : "";
  if ("b" in node) return `<strong>${inline(node.b, ctx)}</strong>`;
  if ("code" in node) return `<code>${escape(node.code)}</code>`;
  if ("a" in node) {
    const href = checkHref(node.href, ctx.kind);
    const rel = href.startsWith("https:") && !OWN_SITE.test(href) ? ' rel="external noopener noreferrer"' : "";
    return `<a href="${escape(href)}"${rel}>${inline(node.a, ctx)}</a>`;
  }
  if ("ref" in node) return `<a href="#${ctx.kind}-${escape(node.ref)}">${inline(node.text, ctx)}</a>`;
  if ("lang" in node) return `<span lang="${escape(node.lang)}">${inline(node.text, ctx)}</span>`;
  throw new TypeError(`${ctx.kind}: unknown text part ${Object.keys(node).join(", ")}`);
}

function block(node, ctx) {
  if (!shown(node, ctx)) return "";
  if ("p" in node) return `<p>${inline(node.p, ctx)}</p>`;
  if ("ul" in node) return list("<ul>", "</ul>", node.ul, ctx);
  if ("ol" in node) {
    if (node.start !== undefined && !(Number.isSafeInteger(node.start) && node.start > 0)) {
      throw new TypeError(`${ctx.kind}: a numbered list starts at a whole number above 0, not ${node.start}`);
    }
    return list(node.start === undefined ? "<ol>" : `<ol start="${node.start}">`, "</ol>", node.ol, ctx);
  }
  if ("address" in node) return `<address class="${ctx.kind}__address">${node.address.map(line => inline(line, ctx)).join("<br>")}</address>`;
  if ("table" in node) return table(node.table, ctx);
  throw new TypeError(`${ctx.kind}: unknown block ${Object.keys(node).join(", ")}`);
}

function list(open, close, entries, ctx) {
  const items = entries.map(entry => item(entry, ctx)).filter(Boolean);
  return items.length ? [open, ...items, close].join("\n") : "";
}

function item(node, ctx) {
  const isItem = node && typeof node === "object" && !Array.isArray(node) && "text" in node && Object.keys(node).every(key => ITEM_KEYS.has(key));
  if (!isItem) return `<li>${inline(node, ctx)}</li>`;
  if (!shown(node, ctx)) return "";
  const inner = (node.blocks ?? []).map(entry => block(entry, ctx)).filter(Boolean);
  return inner.length ? [`<li>${inline(node.text, ctx)}`, ...inner, "</li>"].join("\n") : `<li>${inline(node.text, ctx)}</li>`;
}

// A table: column headers, the first cell of a row as its header; data-label (the column's name) lets the
// stylesheet stack a row on a phone.
function table({ head, rows }, ctx) {
  const labels = head.map(cell => escape(plain(cell)));
  const body = rows.filter(row => Array.isArray(row) || shown(row, ctx)).map(row => (Array.isArray(row) ? row : row.cells))
    .map(cells => `<tr>${cells.map((cell, index) => (index === 0
      ? `<th scope="row">${inline(cell, ctx)}</th>`
      : `<td data-label="${labels[index]}">${inline(cell, ctx)}</td>`)).join("")}</tr>`);
  return [`<div class="${ctx.kind}__table">`, "<table>", `<thead><tr>${head.map(cell => `<th scope="col">${inline(cell, ctx)}</th>`).join("")}</tr></thead>`,
    "<tbody>", ...body, "</tbody>", "</table>", "</div>"].join("\n");
}

function section(node, ctx, depth) {
  if (!shown(node, ctx)) return "";
  const { kind } = ctx;
  const tag = `h${ctx.level + depth}`;
  const number = node.number ? `<span class="${kind}__number">${escape(depth === 1 ? `${node.number}.` : node.number)}</span> ` : "";
  const anchor = node.anchor === undefined ? "" : ` id="${escape(node.anchor)}"`;
  const heading = `<${tag} class="${depth === 1 ? `${kind}__heading` : `${kind}__subheading`}"${anchor}>${number}${inline(node.title, ctx)}</${tag}>`;
  const blocks = node.blocks.map(entry => block(entry, ctx)).filter(Boolean);
  const parts = (node.sections ?? []).map(entry => section(entry, ctx, depth + 1)).filter(Boolean);
  return [`<section class="${kind}__section" id="${kind}-${escape(node.id)}">`, heading, ...blocks, ...parts, "</section>"].join("\n");
}
