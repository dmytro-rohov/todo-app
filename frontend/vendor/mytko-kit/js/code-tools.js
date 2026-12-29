// The code field's languages without the DOM (0.28.0): CSS, HTML, JavaScript and JSON read into coloured tokens,
// checked for the mistakes a person makes when typing or pasting code, recognised, and the editing steps of the field
// (Tab, Enter, pairs, comments) as plain text in, text out. Pure ES module: no DOM, no texts, no eval (the Mytko CSP),
// so an app's server imports checkCode() as well and gets the same problems as the field (codes, not words: the field
// says them in the person's language, code-field.js).
//
//   tokenize(text, "css")        [{ type, text, start }] covering the whole text
//   checkCode(text, "css", { forbid: ["@import"] })   [{ line, column, severity, code, offset, length, params }]
//   detectLanguage(text)         "css" | "html" | "js" | "json" | null
//   tabEdit / enterEdit / typeEdit / backspaceEdit / commentEdit / indentLines / outdentLines
//                                { from, to, insert, start, end } (replace from..to with insert, then select start..end)
//                                or null (nothing to do: the browser's own way)
import { CSS_AT_RULES, CSS_PROPERTIES, HTML_ELEMENTS, HTML_OPTIONAL_END, HTML_RAW, HTML_VOID, JS_BEFORE_REGEX, JS_KEYWORDS, JS_LITERALS } from "./code-data.js";

export const CODE_LANGUAGES = ["css", "html", "js", "json"];
export const CODE_LANGUAGE_NAMES = { css: "CSS", html: "HTML", js: "JavaScript", json: "JSON" };

// Every problem code and its severity: an error breaks the code (the browser drops it or reads it otherwise), a
// warning is most likely a typing mistake (an unknown property name).
export const CODE_PROBLEMS = {
  wrongLanguage: "error",
  forbidden: "error",
  unclosedBracket: "error",
  extraBracket: "error",
  mismatchedBracket: "error",
  unclosedComment: "error",
  unclosedString: "error",
  unclosedTemplate: "error",
  // CSS
  missingColon: "error",
  missingProperty: "error",
  emptyValue: "error",
  missingSemicolon: "error",
  outsideRule: "error",
  emptySelector: "error",
  missingBlock: "error",
  unknownProperty: "warning",
  unknownAtRule: "warning",
  badColor: "warning",
  // HTML
  unclosedTag: "error",
  mismatchedTag: "error",
  strayCloseTag: "error",
  unclosedAttribute: "error",
  unclosedTagBracket: "error",
  voidCloseTag: "warning",
  unknownTag: "warning",
  duplicateAttribute: "warning",
  // JSON
  jsonSyntax: "error",
  jsonTrailingComma: "error",
  jsonSingleQuotes: "error",
  jsonUnquotedKey: "error",
  jsonMissingComma: "error",
  jsonMissingColon: "error",
  jsonComment: "error",
  jsonUnexpected: "error",
  jsonUnexpectedEnd: "error",
  jsonBadValue: "error",
  jsonExtra: "error"
};

const MAX_PROBLEMS = 100;
const BRACKETS = { "(": ")", "[": "]", "{": "}", "${": "}" };
const OPENER = { ")": "(", "]": "[", "}": "{" };
const isSpace = char => char === " " || char === "\t" || char === "\n" || char === "\r" || char === "\f";
const isIdentChar = char => char !== undefined && /[\w\u00a0-\uffff-]/.test(char);
const VENDOR = /^-(?:webkit|moz|ms|o|apple|khtml|epub)-/;

const problemOf = (code, offset, length = 1, params = {}) => ({ code, severity: CODE_PROBLEMS[code], offset, length, params });

// ---- lines and columns ----------------------------------------------------------------------------------------------

/** Line and column (both from 1) of an offset in the text. */
export function lineColumn(text, offset) {
  const source = String(text ?? "");
  const at = Math.max(0, Math.min(offset, source.length));
  let line = 1;
  let start = 0;
  for (let n = source.indexOf("\n"); n !== -1 && n < at; n = source.indexOf("\n", n + 1)) {
    line += 1;
    start = n + 1;
  }
  return { line, column: at - start + 1 };
}

/** The offset of a line and column (both from 1), kept inside the text. */
export function offsetAt(text, line, column = 1) {
  const source = String(text ?? "");
  let start = 0;
  for (let n = 1; n < line; n += 1) {
    const next = source.indexOf("\n", start);
    if (next === -1) return source.length;
    start = next + 1;
  }
  const end = source.indexOf("\n", start);
  return Math.min(start + Math.max(0, column - 1), end === -1 ? source.length : end);
}

// ---- names: the closest known one ("colr" -> "color") ---------------------------------------------------------------

// Edits between two names (a swapped pair of letters is one), or limit + 1 when more.
function distance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before = null;
  let row = Array.from({ length: b.length + 1 }, (_, n) => n);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    let best = i;
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (before && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
      best = Math.min(best, next[j]);
    }
    if (best > limit) return limit + 1;
    before = row;
    row = next;
  }
  return row[b.length];
}

function closest(name, known) {
  const limit = Math.min(2, Math.max(1, Math.floor(name.length / 3)));
  let found = null;
  let best = limit + 1;
  for (const candidate of known) {
    const score = distance(name, candidate, limit);
    if (score < best) {
      best = score;
      found = candidate;
    }
  }
  return found;
}

const knownProperty = name => name.startsWith("--") || VENDOR.test(name) || CSS_PROPERTIES.has(name);

// ---- CSS ------------------------------------------------------------------------------------------------------------

// What an at-rule's block holds: what holds where it stands (@media, @supports, …), keyframes, or declarations
// (@font-face, @page, @property, an unknown one; a rule nested there is read as one all the same).
const AT_SAME = new Set(["media", "supports", "document", "layer", "container", "scope", "starting-style"]);

function scanCss(text, from, to, out, forbid) {
  const { tokens, problems } = out;
  const tok = (type, start, end) => { if (end > start) tokens.push([type, start, end]); };
  const fail = (...args) => problems.push(problemOf(...args));
  const stack = [];
  let i = from;

  // A CSS string ends at its quote or, unclosed, at the line's end.
  const skipString = start => {
    const quote = text[start];
    let j = start + 1;
    while (j < to && text[j] !== quote && text[j] !== "\n") j += text[j] === "\\" ? 2 : 1;
    if (j < to && text[j] === quote) return { end: j + 1, closed: true };
    return { end: Math.min(j, to), closed: false };
  };
  const string = () => {
    const start = i;
    const { end, closed } = skipString(i);
    i = end;
    if (!closed) fail("unclosedString", start, i - start, { quote: text[start] });
    tok("string", start, i);
  };
  const comment = () => {
    const start = i;
    const close = text.indexOf("*/", i + 2);
    if (close === -1 || close + 2 > to) {
      fail("unclosedComment", start, 2, { open: "/*", close: "*/" });
      i = to;
    } else i = close + 2;
    tok("comment", start, i);
  };
  const gap = (limit = to) => {
    while (i < limit) {
      if (isSpace(text[i])) {
        const start = i;
        while (i < limit && isSpace(text[i])) i += 1;
        tok("text", start, i);
      } else if (text[i] === "/" && text[i + 1] === "*") comment();
      else break;
    }
  };
  const isUrl = j => /^url\(/i.test(text.slice(j, j + 4)) && !isIdentChar(text[j - 1]);
  // Where the statement at `start` ends: its first { ; or } outside strings, comments and url(…).
  const statementEnd = start => {
    let j = start;
    while (j < to) {
      const char = text[j];
      if (char === "{" || char === "}" || char === ";") return j;
      if (char === '"' || char === "'") j = skipString(j).end;
      else if (char === "/" && text[j + 1] === "*") {
        const close = text.indexOf("*/", j + 2);
        j = close === -1 || close + 2 > to ? to : close + 2;
      } else if ((char === "u" || char === "U") && isUrl(j) && !/^url\(\s*["']/i.test(text.slice(j, j + 12))) {
        const close = text.indexOf(")", j);
        const line = text.indexOf("\n", j);
        j = close === -1 || close > to || (line !== -1 && line < close) ? (line === -1 || line > to ? to : line) : close + 1;
      } else j += 1;
    }
    return to;
  };

  // A value or an at-rule's prelude: numbers with units, colours, strings, functions, !important, brackets.
  const value = end => {
    const open = [];
    while (i < end) {
      const char = text[i];
      const start = i;
      if (isSpace(char) || (char === "/" && text[i + 1] === "*")) gap(end);
      else if (char === '"' || char === "'") string();
      else if (char === "#") {
        const name = /^#[\w-]*/.exec(text.slice(i, Math.min(end, i + 40)))[0];
        i += name.length;
        if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(name)) fail("badColor", start, name.length, { value: name });
        tok("color", start, i);
      } else if (/[\d.+-]/.test(char) && !isIdentChar(text[i - 1]) && /^[+-]?(?:\d|\.\d)/.test(text.slice(i, i + 3))) {
        const number = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?(?:%|[a-z]+)?/i.exec(text.slice(i, Math.min(end, i + 40)))[0];
        i += number.length;
        tok("number", start, i);
      } else if (char === "!" && /^!\s*important\b/i.test(text.slice(i, i + 16))) {
        i += /^!\s*important/i.exec(text.slice(i, i + 16))[0].length;
        tok("important", start, i);
      } else if (isIdentChar(char) || char === "\\") {
        const name = /^(?:\\.|[\w\u00a0-\uffff-])+/.exec(text.slice(i, Math.min(end, i + 200)))?.[0] ?? char;
        i += name.length;
        if (text[i] === "(") {
          const lower = name.toLowerCase();
          if (forbid.has(`${lower}()`)) fail("forbidden", start, name.length, { name: `${lower}()` });
          tok("function", start, i);
          if (lower === "url" && !/^\(\s*["']/.test(text.slice(i, i + 12))) {
            // url(…) without quotes: one piece up to its ")"
            const close = text.indexOf(")", i);
            const stop = close === -1 || close >= end ? end : close;
            tok("punct", i, i + 1);
            tok("string", i + 1, stop);
            if (stop === close) {
              tok("punct", stop, stop + 1);
              i = stop + 1;
            } else {
              fail("unclosedBracket", i, 1, { open: "(", close: ")" });
              i = stop;
            }
          }
        } else tok("value", start, i);
      } else if (char === "(" || char === "[") {
        open.push(i);
        i += 1;
        tok("punct", start, i);
      } else if (char === ")" || char === "]") {
        const last = open.length ? text[open[open.length - 1]] : null;
        if (last === OPENER[char]) open.pop();
        else if (last) {
          fail("mismatchedBracket", i, 1, { open: last, close: char, expected: BRACKETS[last] });
          open.pop();
        } else fail("extraBracket", i, 1, { open: OPENER[char], close: char });
        i += 1;
        tok("punct", start, i);
      } else {
        i += 1;
        tok("punct", start, i);
      }
    }
    for (const at of open) fail("unclosedBracket", at, 1, { open: text[at], close: BRACKETS[text[at]] });
  };

  // A selector up to `end` (its "{"): one coloured piece, its strings and comments apart, brackets checked.
  const selector = end => {
    const open = [];
    let start = i;
    const flush = () => { tok("selector", start, i); };
    while (i < end) {
      const char = text[i];
      if (char === '"' || char === "'" || (char === "/" && text[i + 1] === "*")) {
        flush();
        if (char === "/") comment();
        else string();
        start = i;
        continue;
      }
      if (char === "(" || char === "[") open.push(i);
      else if (char === ")" || char === "]") {
        const last = open.length ? text[open[open.length - 1]] : null;
        if (last === OPENER[char]) open.pop();
        else if (last) {
          fail("mismatchedBracket", i, 1, { open: last, close: char, expected: BRACKETS[last] });
          open.pop();
        } else fail("extraBracket", i, 1, { open: OPENER[char], close: char });
      }
      i += 1;
    }
    flush();
    for (const at of open) fail("unclosedBracket", at, 1, { open: text[at], close: BRACKETS[text[at]] });
  };

  // Strings (unless kept) and comments as spaces: what is left is the code itself.
  const plain = (start, end, strings = false) => {
    let result = "";
    let j = start;
    while (j < end) {
      const char = text[j];
      if ((char === '"' || char === "'") && !strings) {
        const stop = Math.min(end, skipString(j).end);
        result += " ".repeat(stop - j);
        j = stop;
      } else if (char === "/" && text[j + 1] === "*") {
        const close = text.indexOf("*/", j + 2);
        const stop = close === -1 || close + 2 > end ? end : close + 2;
        result += text.slice(j, stop).replace(/[^\n]/g, " ");
        j = stop;
      } else {
        result += char;
        j += 1;
      }
    }
    return result;
  };

  // A declaration "name: value" up to `end` (its ";", "}" or the end).
  const declaration = end => {
    const start = i;
    const name = /^(?:--[\w\u00a0-\uffff-]*|-?[A-Za-z_\u00a0-\uffff][\w\u00a0-\uffff-]*)/.exec(text.slice(i, Math.min(end, i + 200)))?.[0];
    if (!name) {
      const words = text.slice(i, end).trim();
      fail("missingProperty", i, Math.max(1, Math.min(words.length, 40)));
      value(end);
      return;
    }
    tok("property", i, i + name.length);
    i += name.length;
    gap(end);
    if (text[i] !== ":") {
      fail("missingColon", start, name.length, { name });
      value(end);
      return;
    }
    tok("punct", i, i + 1);
    i += 1;
    const from = i;
    // a next line that is a declaration of its own: the ";" between them is missing
    const rest = plain(from, end);
    let stop = end;
    for (const match of rest.matchAll(/\n[ \t]*(--[\w-]+|-?[A-Za-z][\w-]*)[ \t]*:(?!:)/g)) {
      if (knownProperty(match[1].toLowerCase())) {
        stop = from + match.index;
        break;
      }
    }
    value(stop);
    const lower = name.toLowerCase();
    if (!plain(from, stop, true).trim()) fail("emptyValue", start, name.length, { name });
    if (!knownProperty(lower)) {
      const suggestion = problems.length < MAX_PROBLEMS ? closest(lower, CSS_PROPERTIES) : null;
      fail("unknownProperty", start, name.length, suggestion ? { name, suggestion } : { name });
    }
    if (stop < end) {
      // the value ends at that line: a missing ";" (or no value at all, said above)
      const words = plain(from, stop, true);
      if (words.trim()) fail("missingSemicolon", from + words.trimEnd().length, 0, { name });
      i = stop;
    }
  };

  const atRule = parent => {
    const start = i;
    const name = /^@[\w-]*/.exec(text.slice(i, i + 80))[0];
    const lower = name.slice(1).toLowerCase();
    tok("at", start, start + name.length);
    i += name.length;
    if (forbid.has(`@${lower}`)) fail("forbidden", start, name.length, { name: `@${lower}` });
    else if (!lower || (!CSS_AT_RULES.has(lower) && !VENDOR.test(lower))) {
      const suggestion = lower && problems.length < MAX_PROBLEMS ? closest(lower, CSS_AT_RULES) : null;
      fail("unknownAtRule", start, name.length, suggestion ? { name, suggestion: `@${suggestion}` } : { name });
    }
    const end = statementEnd(i);
    value(end);
    i = end;
    if (text[end] === "{") {
      const bare = lower.replace(VENDOR, "");
      const kind = bare === "keyframes" ? "frames" : AT_SAME.has(bare) ? parent : "decls";
      tok("punct", end, end + 1);
      stack.push({ kind, at: end });
      i = end + 1;
    } else if (text[end] === ";") {
      tok("punct", end, end + 1);
      i = end + 1;
    }
  };

  while (true) {
    gap();
    if (i >= to) break;
    const char = text[i];
    const kind = stack.length ? stack[stack.length - 1].kind : "rules";
    if (char === "}") {
      if (stack.length) stack.pop();
      else fail("extraBracket", i, 1, { open: "{", close: "}" });
      tok("punct", i, i + 1);
      i += 1;
    } else if (char === ";") {
      tok("punct", i, i + 1);
      i += 1;
    } else if (char === "@") atRule(kind);
    else if (char === "{") {
      fail("emptySelector", i);
      tok("punct", i, i + 1);
      stack.push({ kind: "decls", at: i });
      i += 1;
    } else {
      const end = statementEnd(i);
      // "color: red" and a nested rule on the next line: the ";" between them is missing
      const words = kind === "decls" && text[end] === "{" ? plain(i, end) : "";
      const line = /^(--[\w-]+|-?[A-Za-z][\w-]*)[ \t]*:(?!:)[^\n]*\S[^\n]*\n/.exec(words);
      if (line && knownProperty(line[1].toLowerCase()) && words.slice(line[0].length).trim()) {
        const stop = i + line[0].length - 1;
        const after = i + line[0].trimEnd().length;
        declaration(stop);
        fail("missingSemicolon", after, 0, { name: line[1] });
        i = stop;
      } else if (text[end] === "{") {
        selector(end);
        tok("punct", end, end + 1);
        stack.push({ kind: "decls", at: end });
        i = end + 1;
      } else if (kind === "decls") declaration(end);
      else {
        // a statement without a block where rules stand: a declaration out of its rule, or a selector without one
        const words = plain(i, end).trim();
        const named = /^(--[\w-]+|-?[A-Za-z][\w-]*)\s*:(?!:)/.exec(words);
        if (named && knownProperty(named[1].toLowerCase())) {
          fail("outsideRule", i, named[1].length, { name: named[1] });
          declaration(end);
        } else {
          fail("missingBlock", i, Math.max(1, words.length), { name: words.length > 40 ? `${words.slice(0, 39)}…` : words });
          selector(end);
        }
      }
    }
  }
  for (const block of stack) fail("unclosedBracket", block.at, 1, { open: "{", close: "}" });
}

// ---- HTML -----------------------------------------------------------------------------------------------------------

function scanHtml(text, from, to, out, forbid) {
  const { tokens, problems } = out;
  const tok = (type, start, end) => { if (end > start) tokens.push([type, start, end]); };
  const fail = (...args) => problems.push(problemOf(...args));
  const stack = [];
  const NAME = /[A-Za-z][\w:.-]*/y;
  let foreign = 0;
  let i = from;

  const spaces = () => {
    const start = i;
    while (i < to && isSpace(text[i])) i += 1;
    tok("text", start, i);
  };
  const words = (start, end) => {
    let j = start;
    for (const match of text.slice(start, end).matchAll(/&(?:#\d+|#x[\da-f]+|[a-z][a-z\d]*);/gi)) {
      tok("text", j, start + match.index);
      tok("entity", start + match.index, start + match.index + match[0].length);
      j = start + match.index + match[0].length;
    }
    tok("text", j, end);
  };
  const nameAt = at => {
    NAME.lastIndex = at;
    return NAME.exec(text)?.[0] ?? "";
  };
  const tagEnd = () => {
    // the rest of a closing tag up to its ">"
    const start = i;
    while (i < to && text[i] !== ">" && text[i] !== "<") i += 1;
    tok("text", start, i);
    if (text[i] === ">") {
      tok("punct", i, i + 1);
      i += 1;
      return true;
    }
    return false;
  };

  const openTag = () => {
    const start = i;
    const name = nameAt(i + 1);
    const lower = name.toLowerCase();
    tok("punct", i, i + 1);
    tok("tag", i + 1, i + 1 + name.length);
    i += 1 + name.length;
    const seen = new Set();
    let closed = false;
    let selfClosing = false;
    let type = "";
    while (i < to) {
      const char = text[i];
      if (isSpace(char)) spaces();
      else if (char === ">") {
        tok("punct", i, i + 1);
        i += 1;
        closed = true;
        break;
      } else if (char === "/" && text[i + 1] === ">") {
        tok("punct", i, i + 2);
        i += 2;
        closed = true;
        selfClosing = true;
        break;
      } else if (char === "<") break;
      else if (char === "/" || char === '"' || char === "'" || char === "=") {
        tok("punct", i, i + 1);
        i += 1;
      } else {
        // an attribute: name, optionally = and a value
        const attrStart = i;
        while (i < to && !isSpace(text[i]) && !/["'<>/=]/.test(text[i])) i += 1;
        const attr = text.slice(attrStart, i);
        tok("attr", attrStart, i);
        if (seen.has(attr.toLowerCase())) fail("duplicateAttribute", attrStart, attr.length, { name: attr });
        seen.add(attr.toLowerCase());
        let j = i;
        while (j < to && isSpace(text[j])) j += 1;
        if (text[j] !== "=") continue;
        tok("text", i, j);
        tok("punct", j, j + 1);
        i = j + 1;
        spaces();
        const quote = text[i];
        const valueStart = i;
        if (quote === '"' || quote === "'") {
          const close = text.indexOf(quote, i + 1);
          const inside = text.slice(i + 1, close === -1 || close > to ? to : close);
          if (close === -1 || close >= to || /<\/?[A-Za-z!]/.test(inside)) {
            // no closing quote, or it comes only after another tag began: the value runs on
            fail("unclosedAttribute", i, 1, { name: attr, quote });
            const gt = text.indexOf(">", i + 1);
            i = gt === -1 || gt > to ? to : gt;
          } else i = close + 1;
        } else while (i < to && !isSpace(text[i]) && text[i] !== ">" && text[i] !== "<") i += 1;
        tok("string", valueStart, i);
        if (attr.toLowerCase() === "type") type = text.slice(valueStart, i).replace(/["']/g, "").toLowerCase();
      }
    }
    if (!closed) fail("unclosedTagBracket", start, name.length + 1, { name });
    if (forbid.has(`<${lower}>`)) fail("forbidden", start, name.length + 1, { name: `<${lower}>` });
    else if (!foreign && !lower.includes("-") && !HTML_ELEMENTS.has(lower)) {
      const suggestion = problems.length < MAX_PROBLEMS ? closest(lower, HTML_ELEMENTS) : null;
      fail("unknownTag", start + 1, name.length, suggestion ? { name, suggestion: `<${suggestion}>` } : { name });
    }
    // void, closed by "/>" in SVG, or not finished by ">" (what follows is not its content)
    if ((HTML_VOID.has(lower) && !foreign) || (selfClosing && foreign) || !closed) return;
    const isForeign = lower === "svg" || lower === "math";
    stack.push({ name: lower, at: start, length: name.length + 1, foreign: isForeign });
    if (isForeign) foreign += 1;
    if (closed && !foreign && HTML_RAW.has(lower)) {
      // <style> and <script>: their own language inside, up to their end tag
      const match = new RegExp(`</${lower}[\\s>/]`, "i").exec(text.slice(i, to));
      const end = match ? i + match.index : to;
      if (lower === "style") scanCss(text, i, end, out, forbid);
      else if (lower === "script" && /json/.test(type)) scanJson(text, i, end, out);
      else if (lower === "script") scanJs(text, i, end, out);
      else words(i, end);
      i = end;
    }
  };

  const closeTag = () => {
    const start = i;
    const name = nameAt(i + 2);
    const lower = name.toLowerCase();
    tok("punct", i, i + 2);
    tok("tag", i + 2, i + 2 + name.length);
    i += 2 + name.length;
    if (!tagEnd()) fail("unclosedTagBracket", start, name.length + 2, { name: `/${name}` });
    const length = name.length + 2;
    if (HTML_VOID.has(lower) && !foreign) {
      fail("voidCloseTag", start, length, { name });
      return;
    }
    let index = stack.length - 1;
    while (index >= 0 && stack[index].name !== lower) index -= 1;
    if (index < 0) {
      fail("strayCloseTag", start, length, { name });
      return;
    }
    const open = stack.slice(index + 1).filter(item => !HTML_OPTIONAL_END.has(item.name));
    if (open.length) fail("mismatchedTag", start, length, { name, expected: open[open.length - 1].name });
    for (const item of stack.splice(index)) if (item.foreign) foreign -= 1;
  };

  while (i < to) {
    const lt = text.indexOf("<", i);
    const next = lt === -1 || lt >= to ? to : lt;
    if (next > i) {
      words(i, next);
      i = next;
      continue;
    }
    if (text.startsWith("<!--", i)) {
      const start = i;
      const close = text.indexOf("-->", i + 4);
      if (close === -1 || close + 3 > to) {
        fail("unclosedComment", start, 4, { open: "<!--", close: "-->" });
        i = to;
      } else i = close + 3;
      tok("comment", start, i);
    } else if (text[i + 1] === "!" || text[i + 1] === "?") {
      const start = i;
      const close = text.indexOf(">", i);
      i = close === -1 || close >= to ? to : close + 1;
      tok("doctype", start, i);
    } else if (text[i + 1] === "/" && /[A-Za-z]/.test(text[i + 2] ?? "")) closeTag();
    else if (/[A-Za-z]/.test(text[i + 1] ?? "")) openTag();
    else {
      tok("text", i, i + 1);
      i += 1;
    }
  }
  for (const item of stack) if (!HTML_OPTIONAL_END.has(item.name)) fail("unclosedTag", item.at, item.length, { name: item.name });
}

// ---- JavaScript -----------------------------------------------------------------------------------------------------

function scanJs(text, from, to, out) {
  const { tokens, problems } = out;
  const tok = (type, start, end) => { if (end > start) tokens.push([type, start, end]); };
  const fail = (...args) => problems.push(problemOf(...args));
  const stack = [];
  let previous = null;
  let i = from;

  // the rest of a template literal from i: up to its closing ` or a ${ (then code again, back here after its })
  const template = (tick, start = i) => {
    while (i < to) {
      const char = text[i];
      if (char === "\\") i += 2;
      else if (char === "`") {
        i += 1;
        tok("string", start, i);
        previous = "string";
        return;
      } else if (char === "$" && text[i + 1] === "{") {
        tok("string", start, i);
        tok("punct", i, i + 2);
        stack.push({ char: "${", at: i, tick });
        i += 2;
        previous = "(";
        return;
      } else i += 1;
    }
    i = Math.min(i, to);
    tok("string", start, i);
    fail("unclosedTemplate", tick, 1);
  };
  const regex = () => {
    let j = i + 1;
    let inClass = false;
    while (j < to) {
      const char = text[j];
      if (char === "\n") return false;
      if (char === "\\") j += 1;
      else if (char === "[") inClass = true;
      else if (char === "]") inClass = false;
      else if (char === "/" && !inClass) break;
      j += 1;
    }
    if (j >= to) return false;
    j += 1;
    while (j < to && /[a-z]/i.test(text[j])) j += 1;
    tok("regex", i, j);
    i = j;
    previous = "regex";
    return true;
  };
  const regexAllowed = () => previous === null || (previous.length <= 3 && !/[)\]\w]/.test(previous)) || JS_BEFORE_REGEX.has(previous);

  while (i < to) {
    const char = text[i];
    const start = i;
    if (isSpace(char)) {
      while (i < to && isSpace(text[i])) i += 1;
      tok("text", start, i);
    } else if (char === "/" && text[i + 1] === "/") {
      const end = text.indexOf("\n", i);
      i = end === -1 || end > to ? to : end;
      tok("comment", start, i);
    } else if (char === "/" && text[i + 1] === "*") {
      const close = text.indexOf("*/", i + 2);
      if (close === -1 || close + 2 > to) {
        fail("unclosedComment", start, 2, { open: "/*", close: "*/" });
        i = to;
      } else i = close + 2;
      tok("comment", start, i);
    } else if (char === "/" && regexAllowed() && regex()) {
      // a regular expression literal
    } else if (char === '"' || char === "'") {
      i += 1;
      while (i < to && text[i] !== char && text[i] !== "\n") i += text[i] === "\\" ? 2 : 1;
      i = Math.min(i, to);
      if (text[i] === char && i < to) i += 1;
      else fail("unclosedString", start, i - start, { quote: char });
      tok("string", start, i);
      previous = "string";
    } else if (char === "`") {
      i += 1;
      template(start, start);
    } else if (/\d/.test(char) || (char === "." && /\d/.test(text[i + 1] ?? ""))) {
      const number = /^(?:0[xX][\da-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?)n?/.exec(text.slice(i, Math.min(to, i + 80)))[0];
      i += number.length;
      tok("number", start, i);
      previous = "number";
    } else if (/[A-Za-z_$\u00a0-\uffff]/.test(char)) {
      const word = /^[\w$\u00a0-\uffff]+/.exec(text.slice(i, Math.min(to, i + 200)))[0];
      i += word.length;
      const member = text[start - 1] === "." && text[start - 2] !== ".";
      let type = "name";
      if (!member && JS_LITERALS.has(word)) type = "literal";
      else if (!member && JS_KEYWORDS.has(word)) type = "keyword";
      else if (/^\s*\(/.test(text.slice(i, i + 20))) type = "function";
      tok(type, start, i);
      previous = type === "keyword" ? word : "name";
    } else if (char === "(" || char === "[" || char === "{") {
      stack.push({ char, at: i });
      i += 1;
      tok("punct", start, i);
      previous = char;
    } else if (char === ")" || char === "]" || char === "}") {
      const top = stack[stack.length - 1];
      i += 1;
      tok("punct", start, i);
      previous = char;
      if (top && top.char === "${" && char === "}") {
        stack.pop();
        template(top.tick);
        continue;
      }
      if (top && top.char === OPENER[char]) stack.pop();
      else if (!top) fail("extraBracket", start, 1, { open: OPENER[char], close: char });
      else {
        let index = stack.length - 1;
        while (index >= 0 && stack[index].char !== OPENER[char]) index -= 1;
        if (index >= 0) {
          fail("mismatchedBracket", start, 1, { open: top.char, close: char, expected: BRACKETS[top.char] });
          stack.length = index;
        } else fail("extraBracket", start, 1, { open: OPENER[char], close: char });
      }
    } else {
      const operator = /^(?:=>|[=!]==?|[<>]=?|&&=?|\|\|=?|\?\?=?|\?\.|\.\.\.|\+\+|--|[-+*/%&|^~!?:;,.=<>@#])/.exec(text.slice(i, i + 4))?.[0] ?? char;
      i += operator.length;
      tok("punct", start, i);
      previous = operator;
    }
  }
  for (const item of stack) fail("unclosedBracket", item.at, item.char.length, { open: item.char, close: BRACKETS[item.char] });
}

// ---- JSON -----------------------------------------------------------------------------------------------------------

function scanJson(text, from, to, out) {
  const { tokens } = out;
  const tok = (type, start, end) => { if (end > start) tokens.push([type, start, end]); };
  let i = from;
  while (i < to) {
    const char = text[i];
    const start = i;
    if (isSpace(char)) {
      while (i < to && isSpace(text[i])) i += 1;
      tok("text", start, i);
    } else if (char === '"' || char === "'") {
      i += 1;
      while (i < to && text[i] !== char && text[i] !== "\n") i += text[i] === "\\" ? 2 : 1;
      i = Math.min(to, text[i] === char ? i + 1 : i);
      tok(/^\s*:/.test(text.slice(i, i + 40)) ? "key" : "string", start, i);
    } else if (char === "/" && (text[i + 1] === "/" || text[i + 1] === "*")) {
      const close = text[i + 1] === "/" ? text.indexOf("\n", i) : text.indexOf("*/", i + 2);
      i = close === -1 || close > to ? to : text[i + 1] === "/" ? close : close + 2;
      tok("comment", start, i);
    } else if (/[\d-]/.test(char)) {
      i += /^-?[\d.eE+-]*/.exec(text.slice(i, i + 80))[0].length || 1;
      tok("number", start, i);
    } else if (/[A-Za-z_$]/.test(char)) {
      const word = /^[\w$]+/.exec(text.slice(i, i + 80))[0];
      i += word.length;
      tok(word === "true" || word === "false" || word === "null" ? "literal" : /^\s*:/.test(text.slice(i, i + 40)) ? "key" : "text", start, i);
    } else {
      i += 1;
      tok("punct", start, i);
    }
  }
  out.problems.push(...checkJson(text.slice(from, to)).map(item => ({ ...item, offset: item.offset + from })));
}

/** The offset JSON.parse names in its message ("position 12", "line 2 column 3"); the text's end when none. */
export function jsonErrorOffset(message, text) {
  const source = String(text ?? "");
  const position = /position (\d+)/.exec(message);
  if (position) return Math.min(Number(position[1]), source.length);
  const place = /line (\d+) column (\d+)/.exec(message);
  if (place) return offsetAt(source, Number(place[1]), Number(place[2]));
  return source.length;
}

// The JSON grammar, read by hand for a mistake a person can fix: where and which (JSON.parse says only "Unexpected
// token"). null when it finds none (or the nesting is deeper than it reads: JSON.parse's place then).
const JSON_DEPTH = 400;
function jsonMistake(text) {
  let i = 0;
  let depth = 0;
  const fail = (code, offset, length = 1, params = {}) => { throw problemOf(code, offset, length, params); };
  const space = () => {
    while (i < text.length) {
      if (isSpace(text[i])) i += 1;
      else if (text[i] === "/" && (text[i + 1] === "/" || text[i + 1] === "*")) fail("jsonComment", i, 2);
      else break;
    }
  };
  const word = () => /^[\w$.+-]+/.exec(text.slice(i, i + 80))?.[0] ?? text[i];
  const string = () => {
    const start = i;
    i += 1;
    while (i < text.length && text[i] !== '"') {
      const code = text.charCodeAt(i);
      if (text[i] === "\n") fail("unclosedString", start, i - start, { quote: '"' });
      if (code < 0x20) fail("jsonUnexpected", i, 1, { char: JSON.stringify(text[i]).slice(1, -1) });
      if (text[i] === "\\") {
        if (!/^\\(?:["\\/bfnrt]|u[\da-fA-F]{4})/.test(text.slice(i, i + 6))) fail("jsonUnexpected", i, 2, { char: text.slice(i, i + 2) });
        i += text[i + 1] === "u" ? 6 : 2;
      } else i += 1;
    }
    if (i >= text.length) fail("unclosedString", start, i - start, { quote: '"' });
    i += 1;
  };
  const value = () => {
    space();
    const char = text[i];
    if (i >= text.length) fail("jsonUnexpectedEnd", text.length, 0);
    if (char === "{") return object();
    if (char === "[") return array();
    if (char === '"') return string();
    if (char === "'") fail("jsonSingleQuotes", i);
    if (/[\d-]/.test(char)) {
      const number = word();
      if (!/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(number)) fail("jsonBadValue", i, number.length, { value: number });
      i += number.length;
      return;
    }
    if (/[\w$.+]/.test(char)) {
      const name = word();
      if (name !== "true" && name !== "false" && name !== "null") fail("jsonBadValue", i, name.length, { value: name });
      i += name.length;
      return;
    }
    fail("jsonUnexpected", i, 1, { char });
  };
  const items = (close, item) => {
    depth += 1;
    if (depth > JSON_DEPTH) throw new RangeError("deep");
    i += 1;
    space();
    if (text[i] === close) {
      i += 1;
      depth -= 1;
      return;
    }
    while (true) {
      item();
      space();
      if (text[i] === close) {
        i += 1;
        depth -= 1;
        return;
      }
      if (i >= text.length) fail("jsonUnexpectedEnd", text.length, 0);
      if (text[i] !== ",") {
        if (/["'\w{[\-]/.test(text[i])) fail("jsonMissingComma", i, 0);
        fail("jsonUnexpected", i, 1, { char: text[i] });
      }
      const comma = i;
      i += 1;
      space();
      if (text[i] === close) fail("jsonTrailingComma", comma);
    }
  };
  const object = () => items("}", () => {
    space();
    const char = text[i];
    if (char === "'") fail("jsonSingleQuotes", i);
    if (char !== undefined && /[A-Za-z_$]/.test(char)) {
      const name = word();
      fail("jsonUnquotedKey", i, name.length, { name });
    }
    if (char !== '"') {
      if (i >= text.length) fail("jsonUnexpectedEnd", text.length, 0);
      fail("jsonUnexpected", i, 1, { char });
    }
    string();
    space();
    if (text[i] !== ":") fail("jsonMissingColon", i, 0);
    i += 1;
    value();
  });
  const array = () => items("]", value);
  try {
    value();
    space();
    if (i < text.length) fail("jsonExtra", i, Math.min(text.length - i, 40));
    return null;
  } catch (problem) {
    if (problem && problem.code) return problem;
    if (problem instanceof RangeError) return null;
    throw problem;
  }
}

function checkJson(text) {
  if (!text.trim()) return [];
  try {
    JSON.parse(text);
    return [];
  } catch (error) {
    const found = jsonMistake(text);
    return [found ?? problemOf("jsonSyntax", jsonErrorOffset(String(error?.message ?? ""), text), 1)];
  }
}

// ---- reading a text -------------------------------------------------------------------------------------------------

function forbidSet(forbid) {
  return new Set((Array.isArray(forbid) ? forbid : [forbid]).filter(Boolean).map(item => String(item).trim().toLowerCase()));
}

function scan(text, language, forbid = new Set()) {
  const out = { tokens: [], problems: [] };
  if (language === "css") scanCss(text, 0, text.length, out, forbid);
  else if (language === "html") scanHtml(text, 0, text.length, out, forbid);
  else if (language === "js") scanJs(text, 0, text.length, out);
  else if (language === "json") scanJson(text, 0, text.length, out);
  return out;
}

/**
 * The text as coloured pieces: [{ type, text, start }] in order, together the whole text. Types: text, comment,
 * string, number, punct; CSS selector, at, property, value, function, color, important; HTML tag, attr, entity,
 * doctype (and the CSS or JavaScript of <style> and <script>); JavaScript keyword, literal, name, function, regex;
 * JSON key, literal. language "auto" detects it; an unknown one is a single text piece.
 */
export function tokenize(text, language) {
  const source = String(text ?? "");
  const lang = language === "auto" ? detectLanguage(source) : language;
  return pieces(source, scan(source, lang).tokens);
}

function pieces(source, raw) {
  const list = [];
  let at = 0;
  const add = (type, start, end) => {
    if (end <= start) return;
    const last = list[list.length - 1];
    if (last && last.type === "text" && type === "text") last.text += source.slice(start, end);
    else list.push({ type, text: source.slice(start, end), start });
  };
  for (const [type, start, end] of raw) {
    if (start < at) continue;
    add("text", at, start);
    add(type, start, end);
    at = end;
  }
  add("text", at, source.length);
  return list;
}

// ---- which language -------------------------------------------------------------------------------------------------

// Strings and comments of any of the languages as spaces (for the scores; the same length as the text).
const blankAll = text => text.replace(/\/\*[\s\S]*?(?:\*\/|$)|<!--[\s\S]*?(?:-->|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?/g,
  match => match.replace(/[^\n]/g, " "));
// (a word of JavaScript: not part of a CSS name such as @import or -webkit-x)
const JS_SIGNS = /(?<![@.\w$-])(?:function\s*[\w$]*\s*\(|(?:const|let|var)\s+[\w$]+\s*=|return\b[^\n]*;|(?:if|for|while|switch)\s*\(|class\s+\w+\s*(?:extends\b|\{)|import\s+[\w{*]|export\s+(?:default|const|function|class|let)\b|new\s+[A-Z]\w*\s*\(|(?:await|typeof)\s+[\w$]|(?:console|document|window)\.\w)|=>|[=!]==/g;
const HTML_SIGNS = /<\/?[A-Za-z][\w-]*(?:\s[^<>]*)?\/?>/g;
const CSS_DECLARATION = /(?:^|[{;\s])(--[\w-]+|-?[A-Za-z][\w-]*)\s*:(?!:)\s*[^;{}:\n]+(?=[;}\n]|$)/g;
// a selector and its block: empty, with a declaration or with a nested rule
const CSS_BLOCK = /(?:^|[};\n])\s*([^{}();=<>!\s][^{}();=<>!\n]*)\{\s*(?:\}|(?:--[\w-]+|-?[A-Za-z][\w-]*)\s*:|[.#&@:[])/g;
const CSS_AT = /(?:^|[\s;{}])@(?:media|import|keyframes|font-face|supports|layer|container|charset|property|page|namespace)\b/g;

/** How much the text looks like each language (0: not at all); the scores detectLanguage() compares. */
export function languageScores(text) {
  const source = String(text ?? "");
  const scores = { css: 0, html: 0, js: 0, json: 0 };
  const trimmed = source.trim();
  if (!trimmed) return scores;
  if (/^[{[]/.test(trimmed)) {
    try {
      JSON.parse(trimmed);
      scores.json = 10;
    } catch {
      // JSON with a mistake in it: an object or array with "keys":
      if (/^[{[]\s*[{[]?\s*"[^"\n]*"\s*:/.test(trimmed)) scores.json = 3;
    }
  }
  const code = blankAll(source);
  scores.html = (code.match(HTML_SIGNS)?.length ?? 0) + (/<!doctype\b/i.test(source) ? 5 : 0) + (/<!--/.test(source) ? 1 : 0);
  // CSS and JavaScript outside the tags (and outside <style> and <script>)
  const outside = code.replace(/<(style|script)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi, " ").replace(/<\/?[A-Za-z!][^<>]*>/g, " ");
  scores.js = 2 * (outside.match(JS_SIGNS)?.length ?? 0);
  for (const match of outside.matchAll(CSS_DECLARATION)) if (knownProperty(match[1].toLowerCase())) scores.css += 1;
  for (const match of outside.replace(/\[[^[\]\n]*\]/g, "[]").matchAll(CSS_BLOCK)) if (!/^\s*(?:if|for|while|switch|function|catch|else|do|try|class|=>)\b/.test(match[1]) && match[1].trim()) scores.css += 2;
  scores.css += 2 * (outside.match(CSS_AT)?.length ?? 0);
  if (scores.json === 10) scores.css = 0;
  return scores;
}

/**
 * The language the text is most likely in: "json" (an object or array JSON.parse reads), "html" (tags), "css"
 * (selectors with { property: value }), "js" (function, const, =>, …), or null (empty or none of them). among: only
 * these languages.
 */
export function detectLanguage(text, { among = CODE_LANGUAGES } = {}) {
  const scores = languageScores(text);
  let found = null;
  for (const language of ["json", "html", "css", "js"]) {
    if (among.includes(language) && scores[language] > 0 && (!found || scores[language] > scores[found])) found = language;
  }
  return found;
}

// Code of another language than the field's: the whole text (nothing of its own language in it) or a piece of it
// (tags in CSS, a function in CSS, CSS rules in HTML text): one problem, where it starts.
function wrongLanguage(text, language, tokens) {
  const scores = languageScores(text);
  const others = CODE_LANGUAGES.filter(other => other !== language && !(language === "js" && other === "json"));
  const best = others.reduce((top, other) => (scores[other] > (top ? scores[top] : 0) ? other : top), null);
  const first = text.length - text.trimStart().length;
  if (best && !scores[language] && scores[best] >= 2) return problemOf("wrongLanguage", first, 1, { found: best, expected: language });
  // the code alone: its strings and comments as spaces
  let code = "";
  let at = 0;
  for (const { type, text: piece, start } of pieces(text, tokens)) {
    code += text.slice(at, start) + (type === "string" || type === "comment" || type === "regex" ? piece.replace(/[^\n]/g, " ") : piece);
    at = start + piece.length;
  }
  const signs = { html: new RegExp(HTML_SIGNS.source), js: new RegExp(JS_SIGNS.source) };
  if (language === "css" || language === "js") {
    const tag = signs.html.exec(code) ?? /<!--|<!doctype/i.exec(code);
    if (tag) return problemOf("wrongLanguage", tag.index, tag[0].length, { found: "html", expected: language });
  }
  if (language === "css") {
    const script = signs.js.exec(code);
    if (script) return problemOf("wrongLanguage", script.index, script[0].length, { found: "js", expected: language });
  }
  if (language === "js") {
    const rule = /(?:^|\n)[ \t]*(?:[.#][A-Za-z][\w-]*|@media)[^\n{;=()]*\{\s*(--[\w-]+|[a-z-]+)\s*:/.exec(code);
    if (rule && knownProperty(rule[1])) return problemOf("wrongLanguage", rule.index + rule[0].search(/\S/), 1, { found: "css", expected: language });
  }
  if (language === "html") {
    // the text between the tags (not <style> or <script>)
    const block = /\{\s*(--[\w-]+|-?[A-Za-z][\w-]*)\s*:[^{}]*\}/y;
    for (const piece of pieces(text, tokens).filter(item => item.type === "text")) {
      // a rule: "{ property: … }" after a selector (each "{" once: no regular expression running over the text again)
      const words = piece.text;
      for (let at = words.indexOf("{"); at !== -1; at = words.indexOf("{", at + 1)) {
        block.lastIndex = at;
        const rule = block.exec(words);
        if (!rule || !knownProperty(rule[1].toLowerCase())) continue;
        let start = at;
        while (start > 0 && !"{};<>\n".includes(words[start - 1])) start -= 1;
        while (start < at && isSpace(words[start])) start += 1;
        if (start < at) return problemOf("wrongLanguage", piece.start + start, 1, { found: "css", expected: language });
      }
      const script = signs.js.exec(words);
      if (script) return problemOf("wrongLanguage", piece.start + script.index, script[0].length, { found: "js", expected: language });
    }
  }
  return null;
}

/**
 * The problems of the text in a language, in order: [{ line, column, severity, code, offset, length, params }].
 * line and column count from 1; offset and length are the place in the text; params fill the problem's words
 * (codeField's texts: codeField.problem.<code>). Code that looks like another language gives only that
 * (wrongLanguage): its own problems would say nothing useful. forbid: at-rules ("@import"), CSS functions ("url()")
 * and HTML elements ("<script>") the field does not take. language "auto" detects it first ([] when it cannot).
 * At most 100 problems.
 */
export function checkCode(text, language, { forbid = [], among } = {}) {
  const source = String(text ?? "");
  const lang = language === "auto" ? detectLanguage(source, among ? { among } : undefined) : language;
  if (!CODE_LANGUAGES.includes(lang) || !source.trim()) return [];
  const { tokens, problems } = scan(source, lang, forbidSet(forbid));
  const foreign = wrongLanguage(source, lang, tokens);
  return finish(source, foreign ? [foreign] : problems);
}

function finish(text, problems) {
  const starts = [0];
  for (let n = text.indexOf("\n"); n !== -1; n = text.indexOf("\n", n + 1)) starts.push(n + 1);
  const place = offset => {
    let low = 0;
    let high = starts.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (starts[middle] <= offset) low = middle;
      else high = middle - 1;
    }
    return { line: low + 1, column: offset - starts[low] + 1 };
  };
  const seen = new Set();
  return problems
    .filter(item => {
      const key = `${item.code}:${item.offset}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.offset - b.offset || (a.severity === b.severity ? 0 : a.severity === "error" ? -1 : 1))
    .slice(0, MAX_PROBLEMS)
    .map(({ code, severity, offset, length, params }) => ({ ...place(offset), severity, code, offset, length, params }));
}

// ---- the highlighted copy -------------------------------------------------------------------------------------------

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = value => value.replace(/[&<>"']/g, char => ESCAPES[char]);

/**
 * The highlighted copy of the text the field draws behind its <textarea>: escaped, one <span class="tk-<type>"> per
 * coloured piece, the places of problems marked tk-error / tk-warning (wavy underline). No style attributes. A text
 * that ends with a line break gets one space more, so the copy is as tall as the textarea's text.
 */
export function codeHtml(text, language, { problems = [], tokens = null } = {}) {
  const source = String(text ?? "");
  const list = tokens ?? tokenize(source, language);
  let marks = null;
  if (problems.length) {
    marks = new Uint8Array(source.length + 1);
    for (const { offset, length, severity } of problems) {
      let start = offset;
      let end = offset + length;
      if (length <= 0) {
        start = offset > 0 && source[offset - 1] !== "\n" ? offset - 1 : offset;
        end = start + 1;
      }
      const level = severity === "error" ? 2 : 1;
      for (let n = Math.max(0, start); n < Math.min(end, source.length); n += 1) if (source[n] !== "\n" && marks[n] < level) marks[n] = level;
    }
  }
  let html = "";
  for (const { type, text: piece, start } of list) {
    let from = 0;
    while (from < piece.length) {
      const level = marks ? marks[start + from] : 0;
      let to = from + 1;
      while (to < piece.length && (marks ? marks[start + to] : 0) === level) to += 1;
      const words = escape(piece.slice(from, to));
      const names = [type === "text" ? "" : `tk-${type}`, level === 2 ? "tk-error" : level === 1 ? "tk-warning" : ""].filter(Boolean).join(" ");
      html += names ? `<span class="${names}">${words}</span>` : words;
      from = to;
    }
  }
  return source.endsWith("\n") || !source ? `${html} ` : html;
}

// ---- editing (text in, text out) ------------------------------------------------------------------------------------

const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };
const CLOSERS = new Set([")", "]", "}"]);
const lineStartOf = (text, at) => text.lastIndexOf("\n", at - 1) + 1;
const lineEndOf = (text, at) => {
  const end = text.indexOf("\n", at);
  return end === -1 ? text.length : end;
};

/** The text after an edit, and the selection then. */
export function applyEdit(text, edit) {
  const source = String(text ?? "");
  if (!edit) return { value: source, start: source.length, end: source.length };
  return { value: source.slice(0, edit.from) + edit.insert + source.slice(edit.to), start: edit.start, end: edit.end };
}

// The whole lines a selection touches (one ending at a line's start leaves that line out).
function linesOf(text, start, end) {
  const first = lineStartOf(text, start);
  const lastAt = end > start && end > first && text[end - 1] === "\n" ? end - 1 : end;
  const last = lineEndOf(text, lastAt);
  return { first, last, lines: text.slice(first, last).split("\n") };
}

// A place in the edited lines after each line changed at its column `at` by `delta` characters.
function mapper(first, changes) {
  return position => {
    let shift = 0;
    let lineStart = first;
    for (const { at, delta, length } of changes) {
      const lineEnd = lineStart + length;
      if (position <= lineEnd && position >= lineStart) {
        const column = position - lineStart;
        if (delta > 0) return position + shift + (column >= at && (column > 0 || at > 0) ? delta : 0);
        return position + shift - Math.max(0, Math.min(column - at, -delta));
      }
      shift += delta;
      lineStart = lineEnd + 1;
    }
    return position + shift;
  };
}

/** Every line the selection touches one level in (unit, two spaces): Tab over several lines, Ctrl+]. */
export function indentLines(text, start, end = start, { unit = "  " } = {}) {
  const source = String(text ?? "");
  const { first, last, lines } = linesOf(source, start, end);
  const changes = lines.map(line => ({ at: 0, delta: line.trim() ? unit.length : 0, length: line.length }));
  if (!changes.some(change => change.delta)) return null;
  const map = mapper(first, changes);
  return { from: first, to: last, insert: lines.map(line => (line.trim() ? unit + line : line)).join("\n"), start: map(start), end: map(end) };
}

/** Every line the selection touches one level out (a tab or up to unit's length of spaces): Shift+Tab, Ctrl+[. */
export function outdentLines(text, start, end = start, { unit = "  " } = {}) {
  const source = String(text ?? "");
  const { first, last, lines } = linesOf(source, start, end);
  const cut = line => (line.startsWith("\t") ? 1 : Math.min(unit.length, /^ */.exec(line)[0].length));
  const changes = lines.map(line => ({ at: 0, delta: -cut(line), length: line.length }));
  if (!changes.some(change => change.delta)) return null;
  const map = mapper(first, changes);
  return { from: first, to: last, insert: lines.map(line => line.slice(cut(line))).join("\n"), start: map(start), end: map(end) };
}

/** Tab: spaces to the next level (two spaces) in place of the selection; over several lines, they all move in. */
export function tabEdit(text, start, end = start, { shift = false, unit = "  " } = {}) {
  const source = String(text ?? "");
  if (shift) return outdentLines(source, start, end, { unit });
  if (source.slice(start, end).includes("\n")) return indentLines(source, start, end, { unit });
  const column = start - lineStartOf(source, start);
  const insert = unit === "\t" ? "\t" : " ".repeat(unit.length - (column % unit.length));
  return { from: start, to: end, insert, start: start + insert.length, end: start + insert.length };
}

/**
 * Enter: the new line keeps the line's indentation, one level more after "{", "(", "[" or an opening HTML tag; between
 * a pair ("{|}", "<div>|</div>") the closer goes to a line of its own below.
 */
export function enterEdit(text, start, end = start, { language = "css", unit = "  " } = {}) {
  const source = String(text ?? "");
  const lineStart = lineStartOf(source, start);
  const before = source.slice(lineStart, start);
  const head = before.trimEnd();
  const indent = /^[ \t]*/.exec(before)[0];
  const after = source.slice(end, lineEndOf(source, end));
  const tail = after.trimStart();
  const last = head.slice(-1);
  let opens = last === "{" || last === "(" || last === "[";
  let closes = opens && tail.startsWith(PAIRS[last]);
  if (!opens && language === "html") {
    const tag = /<([A-Za-z][\w-]*)(?:\s[^<>]*)?>$/.exec(head);
    if (tag && !HTML_VOID.has(tag[1].toLowerCase()) && !head.endsWith("/>")) {
      opens = true;
      closes = new RegExp(`^</${tag[1]}\\s*>`, "i").test(tail);
    }
  }
  const from = head ? lineStart + head.length : start;
  const to = end + (after.length - tail.length);
  if (opens && closes) {
    const insert = `\n${indent}${unit}\n${indent}`;
    const caret = from + 1 + indent.length + unit.length;
    return { from, to, insert, start: caret, end: caret };
  }
  const insert = `\n${indent}${opens ? unit : ""}`;
  return { from, to, insert, start: from + insert.length, end: from + insert.length };
}

// Inside a string or a comment at `at` (quotes are not paired there).
function insideText(text, at, language) {
  const piece = tokenize(text, language).find(item => item.start < at && at <= item.start + item.text.length);
  if (!piece || (piece.type !== "string" && piece.type !== "comment")) return false;
  if (at < piece.start + piece.text.length) return true;
  const words = piece.text;
  if (piece.type === "comment") return !(words.endsWith("*/") || words.endsWith("-->")) && words.startsWith("/*");
  return words.length < 2 || words[words.length - 1] !== words[0];
}

/**
 * A typed character the field handles itself, or null (the browser types it):
 * - "(", "[", "{" and quotes come with their closer (only before a space, a closer or the line's end; quotes not
 *   after a letter or inside a string); with a selection, they wrap it;
 * - a closer or quote right before the same one steps over it;
 * - "}", ")" or "]" on a line of spaces only goes one level out first.
 */
export function typeEdit(text, start, end = start, char, { language = "css", unit = "  " } = {}) {
  const source = String(text ?? "");
  const quote = char === '"' || char === "'" || char === "`";
  if ((char === "`" && language !== "js") || (char === "'" && language === "json")) return null;
  if (start !== end) {
    if (!PAIRS[char] || CLOSERS.has(char)) return null;
    return { from: start, to: end, insert: char + source.slice(start, end) + PAIRS[char], start: start + 1, end: end + 1 };
  }
  const next = source[start] ?? "";
  const previous = source[start - 1] ?? "";
  if ((CLOSERS.has(char) || quote) && next === char) return { from: start, to: start, insert: "", start: start + 1, end: start + 1 };
  if (CLOSERS.has(char)) {
    const before = source.slice(lineStartOf(source, start), start);
    if (!before || before.trim()) return null;
    const cut = before.endsWith("\t") ? 1 : Math.min(unit.length, before.length);
    return { from: start - cut, to: start, insert: char, start: start - cut + 1, end: start - cut + 1 };
  }
  if (!PAIRS[char]) return null;
  if (next && !/[\s)\]};,:>]/.test(next)) return null;
  if (quote && (/[\w\u00c0-\uffff]/.test(previous) || previous === char || insideText(source, start, language))) return null;
  return { from: start, to: start, insert: char + PAIRS[char], start: start + 1, end: start + 1 };
}

/** Backspace between an empty pair ("(|)", "\"|\"") takes both away; null otherwise. */
export function backspaceEdit(text, start, end = start) {
  const source = String(text ?? "");
  if (start !== end || start === 0) return null;
  const previous = source[start - 1];
  if (!PAIRS[previous] || PAIRS[previous] !== source[start]) return null;
  return { from: start - 1, to: start + 1, insert: "", start: start - 1, end: start - 1 };
}

const BLOCK_COMMENTS = { css: ["/*", "*/"], html: ["<!--", "-->"] };

/**
 * Ctrl/Cmd+/: the lines (or the selection inside one line) in a comment of the language, or out of it when they are
 * one already: /* … *\/ in CSS, <!-- … --> in HTML, // on every line in JavaScript. JSON has no comments: null.
 */
export function commentEdit(text, start, end = start, { language = "css" } = {}) {
  const source = String(text ?? "");
  if (language === "js") {
    const { first, last, lines } = linesOf(source, start, end);
    const filled = lines.filter(line => line.trim());
    if (!filled.length) return null;
    const commented = filled.every(line => /^\s*\/\//.test(line));
    const indent = Math.min(...filled.map(line => /^\s*/.exec(line)[0].length));
    const changes = lines.map(line => {
      if (!line.trim()) return { at: 0, delta: 0, length: line.length };
      if (commented) {
        const match = /^(\s*)\/\/ ?/.exec(line);
        return { at: match[1].length, delta: -(match[0].length - match[1].length), length: line.length };
      }
      return { at: indent, delta: 3, length: line.length };
    });
    const insert = lines.map(line => {
      if (!line.trim()) return line;
      return commented ? line.replace(/^(\s*)\/\/ ?/, "$1") : `${line.slice(0, indent)}// ${line.slice(indent)}`;
    }).join("\n");
    const map = mapper(first, changes);
    return { from: first, to: last, insert, start: map(start), end: map(end) };
  }
  const marks = BLOCK_COMMENTS[language];
  if (!marks) return null;
  const [open, close] = marks;
  let from = start;
  let to = end;
  if (start === end || source.slice(start, end).includes("\n")) {
    const lines = linesOf(source, start, end);
    const body = source.slice(lines.first, lines.last);
    from = lines.first + (body.length - body.trimStart().length);
    to = lines.last - (body.length - body.trimEnd().length);
    if (from >= to) return null;
  }
  const body = source.slice(from, to);
  const clamp = (position, low, high) => Math.max(low, Math.min(position, high));
  if (body.length >= open.length + close.length && body.startsWith(open) && body.endsWith(close)) {
    let inner = body.slice(open.length, body.length - close.length);
    let lead = open.length;
    if (inner.startsWith(" ")) {
      inner = inner.slice(1);
      lead += 1;
    }
    if (inner.endsWith(" ")) inner = inner.slice(0, -1);
    const map = position => (position <= from ? position : clamp(position - lead, from, from + inner.length));
    return { from, to, insert: inner, start: map(start), end: start === end ? map(start) : map(end) };
  }
  const insert = `${open} ${body} ${close}`;
  if (start !== end) return { from, to, insert, start: from, end: from + insert.length };
  const caret = start < from ? start : clamp(start + open.length + 1, from, from + insert.length);
  return { from, to, insert, start: caret, end: caret };
}
