// A field for code (0.28.0): custom CSS, HTML, JavaScript or JSON written the way a code editor feels, anywhere in a
// Mytko app (first: the custom CSS of buttons in Website Factory).
//
//   const field = codeField({ label: "Własny CSS", value: saved, language: "css", forbid: ["@import"], lang: "pl",
//     onChange: (value, { language, problems }) => save(value) });
//   box.append(field.element);
//   field.value   field.value = "…"   field.language   field.setLanguage("html")   field.problems   field.check()
//   field.focus()   field.destroy()
//
// The text is a real <textarea> (a form value, the phone's keyboard, every screen reader), with a highlighted copy
// behind it (<pre aria-hidden="true">, the same font and size, its scroll kept in step) and line numbers beside it.
// Keys: Tab indents (two spaces; over a selection every line), Shift+Tab outdents, Enter keeps the indentation (one
// more after "{", "(", "[" or an opening tag; a closer goes to its own line), "}" on an empty line goes one level out,
// brackets and quotes come in pairs (a typed closer steps over), Backspace takes an empty pair away, Ctrl/Cmd+/ a
// comment of the language, Ctrl/Cmd+] and [ indent and outdent. The browser's undo keeps working (the edits go
// through execCommand("insertText") where the browser has it). Escape, then Tab leaves the field (WCAG 2.1.2; a
// hidden hint says so): Tab alone stays inside.
// The code is checked 300 ms after the last change (code-tools.js checkCode): the problems in the person's words with
// their line and column, a mark on their line numbers and under their place in the code, a list under the field where
// a click puts the cursor on the problem. languages: more than one gives a switch; "auto" recognises the language.
// Texts: the kit's i18n, or lang ("uk" | "pl" | "en") with `texts` over them (core.js componentTexts). Styles:
// kit.code-field (Sass) or styles/dist/code-field.css. No style attributes, no inline handlers (the Mytko CSP): the
// rows and the gutter's width go to CSS custom properties through the CSSOM, as paint() does.
import { componentTexts, escapeHtml } from "./core.js";
import { icon } from "./icons.js";
import {
  CODE_LANGUAGES, CODE_LANGUAGE_NAMES, CODE_PROBLEMS, applyEdit, backspaceEdit, checkCode, codeHtml, commentEdit, detectLanguage, enterEdit,
  indentLines, jsonErrorOffset, languageScores, lineColumn, offsetAt, outdentLines, tabEdit, tokenize, typeEdit
} from "./code-tools.js";

export {
  CODE_LANGUAGES, CODE_LANGUAGE_NAMES, CODE_PROBLEMS, applyEdit, backspaceEdit, checkCode, codeHtml, commentEdit, detectLanguage, enterEdit,
  indentLines, jsonErrorOffset, languageScores, lineColumn, offsetAt, outdentLines, tabEdit, tokenize, typeEdit
};

let count = 0;
const CHECK_MS = 300;
const UNIT = "  ";
const MODES = ["auto", ...CODE_LANGUAGES];
const MODIFIERS = new Set(["Shift", "Control", "Alt", "Meta", "CapsLock", "Fn", "AltGraph"]);

/** The modes a field offers, in order: languages (and "auto") the kit knows, the starting one among them. */
export function codeModes(language, languages = [language]) {
  const list = [...new Set((Array.isArray(languages) ? languages : [languages]).map(String).filter(item => MODES.includes(item)))];
  if (MODES.includes(language) && !list.includes(language)) list.unshift(language);
  return list.length ? list : ["css"];
}

/** A problem in words: its code's text filled with its params, and "Did you mean …?" when it has a suggestion. */
export function codeProblemText(problem, say) {
  const params = { ...(problem.params ?? {}) };
  if (problem.code === "wrongLanguage") for (const key of ["found", "expected"]) params[key] = CODE_LANGUAGE_NAMES[params[key]] ?? params[key];
  const words = say(`codeField.problem.${problem.code}`, params);
  return params.suggestion ? `${words} ${say("codeField.didYouMean", params)}` : words;
}

/** The line under the field: no problems, or how many errors and warnings. */
export function codeSummary(problems, say) {
  if (!problems.length) return say("codeField.ok");
  const errors = problems.filter(item => item.severity === "error").length;
  const warnings = problems.length - errors;
  return [errors ? say("codeField.errors", { count: errors }) : "", warnings ? say("codeField.warnings", { count: warnings }) : ""].filter(Boolean).join(", ");
}

/** The list of problems: one button each (a click puts the cursor there), its kind and place said to a screen reader. */
export function codeProblemsMarkup(problems, say) {
  return problems.map(item => {
    const kind = item.severity === "error" ? "error" : "warning";
    const where = say("codeField.at", { line: item.line, column: item.column });
    return `<li><button type="button" class="code-field__problem is-${kind}" data-offset="${Number(item.offset) || 0}" data-length="${Number(item.length) || 0}">`
      + `${icon(kind === "error" ? "warningCircle" : "warning", 16, "code-field__icon")}<span class="code-field__where" aria-hidden="true">${item.line}:${item.column}</span>`
      + `<span class="code-field__message"><span class="code-field__sr">${escapeHtml(say(`codeField.${kind}`))}, ${escapeHtml(where)}: </span>`
      + `${escapeHtml(item.message ?? item.code)}</span></button></li>`;
  }).join("");
}

/** The field's markup (escaped; no style attributes: the Mytko CSP has none). */
export function codeFieldMarkup({ id, label = "", ariaLabel = "", hint = "", modes = ["css"], mode = modes[0], rows = 8, maxLength = null,
  readonly = false, placeholder = "", name = "", say }) {
  const base = escapeHtml(id);
  const ids = { hint: `${base}-hint`, keys: `${base}-keys`, status: `${base}-status`, count: `${base}-count` };
  const switcher = modes.length > 1 ? `<div class="seg code-field__langs" role="group" aria-label="${escapeHtml(say("codeField.languages"))}">${modes.map(item =>
    `<button type="button" data-language="${item}" aria-pressed="${item === mode}">${escapeHtml(item === "auto" ? say("codeField.auto") : CODE_LANGUAGE_NAMES[item])}</button>`).join("")}</div>` : "";
  const detected = modes.includes("auto") ? '<span class="code-field__detected" data-detected></span>' : "";
  const head = label || switcher || detected
    ? `<div class="code-field__head">${label ? `<label class="code-field__label" for="${base}">${escapeHtml(label)}</label>` : ""}${detected}${switcher}</div>` : "";
  const described = [hint ? ids.hint : "", readonly ? "" : ids.keys, ids.status, maxLength ? ids.count : ""].filter(Boolean).join(" ");
  const attributes = ['class="code-field__input"', `id="${base}"`, `rows="${rows}"`, name ? `name="${escapeHtml(name)}"` : "",
    maxLength ? `maxlength="${maxLength}"` : "", placeholder ? `placeholder="${escapeHtml(placeholder)}"` : "",
    !label && ariaLabel ? `aria-label="${escapeHtml(ariaLabel)}"` : "", `aria-describedby="${described}"`, readonly ? "readonly" : "",
    // no spelling, no corrections, no capitals, no translation, no writing assistant drawing over the code
    'wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" translate="no" data-gramm="false" data-enable-grammarly="false"'
  ].filter(Boolean).join(" ");
  return `${head}${hint ? `<p class="code-field__hint" id="${ids.hint}">${escapeHtml(hint)}</p>` : ""}`
    + '<div class="code-field__box"><div class="code-field__gutter" aria-hidden="true"><div class="code-field__lines"></div></div>'
    + `<div class="code-field__editor"><pre class="code-field__highlight" aria-hidden="true"></pre><textarea ${attributes}></textarea></div></div>`
    + (readonly ? "" : `<p class="code-field__sr" id="${ids.keys}">${escapeHtml(say("codeField.keys"))}</p>`)
    + `<div class="code-field__foot"><p class="code-field__status" id="${ids.status}" data-status aria-live="polite"></p>`
    + (maxLength ? `<span class="code-field__count" id="${ids.count}"><span aria-hidden="true" data-count>0 / ${maxLength}</span>`
      + `<span class="code-field__sr" data-count-words>${escapeHtml(say("codeField.count", { count: 0, max: maxLength }))}</span></span>` : "")
    + `</div><ul class="code-field__problems" aria-label="${escapeHtml(say("codeField.problems"))}" hidden></ul>`;
}

/**
 * The field. Options: id, label (shown above it) or ariaLabel, hint (a line under the label), value, language ("css",
 * "html", "js", "json" or "auto"), languages (more than one: a switch; may hold "auto"), rows (8: its height in lines;
 * the person can make it taller), maxLength, forbid (what the field does not take: "@import", "url()", "<script>"),
 * lang and texts (words), placeholder, name (the textarea's, for a form), readonly, onChange(value, { language,
 * problems }) after each change by the person (problems: of the last check), onCheck(problems, { language }) after
 * each check. Returns { element, input, value, language, mode, setLanguage(), problems, check(), focus(), destroy() }.
 */
export function codeField({ id = `code-field-${++count}`, label = "", ariaLabel = "", hint = "", value = "", language = "css", languages = [language],
  rows = 8, maxLength = null, forbid = [], lang = null, texts = {}, placeholder = "", name = "", readonly = false,
  onChange = () => {}, onCheck = () => {} } = {}) {
  const say = componentTexts(lang, texts);
  const modes = codeModes(language, languages);
  const known = modes.filter(item => item !== "auto");
  const among = known.length ? known : CODE_LANGUAGES;
  const max = Number.isFinite(maxLength) && maxLength > 0 ? Math.floor(maxLength) : null;
  const lines = Math.max(2, Math.round(Number(rows)) || 8);
  let mode = MODES.includes(language) ? language : modes[0];

  const doc = globalThis.document;
  const element = doc.createElement("div");
  element.className = `code-field${readonly ? " is-readonly" : ""}`;
  element.innerHTML = codeFieldMarkup({ id, label, ariaLabel, hint, modes, mode, rows: lines, maxLength: max, readonly, placeholder, name, say });
  element.style.setProperty("--code-rows", String(lines));
  const area = element.querySelector(".code-field__input");
  const copy = element.querySelector(".code-field__highlight");
  const gutter = element.querySelector(".code-field__lines");
  const status = element.querySelector("[data-status]");
  const list = element.querySelector(".code-field__problems");
  const shown = element.querySelector("[data-detected]");
  const switcher = element.querySelector(".code-field__langs");
  const countShown = element.querySelector("[data-count]");
  const countWords = element.querySelector("[data-count-words]");
  area.value = String(value ?? "");

  let detected = null;
  let problems = [];
  // the problems drawn in the copy: moved with the edits until the next check
  let marks = [];
  let timer = 0;
  let escaped = false;
  let lineCount = 0;
  let current = 0;
  let summary = null;
  let previous = area.value;
  const effective = () => (mode === "auto" ? detected : mode);

  const follow = () => {
    copy.scrollTop = area.scrollTop;
    copy.scrollLeft = area.scrollLeft;
    gutter.scrollTop = area.scrollTop;
  };

  // the line numbers: an error's line red, a warning's amber (the words are in the list under the field)
  function markGutter() {
    const rows = gutter.children;
    for (const row of rows) {
      row.classList.remove("is-error", "is-warning");
      row.removeAttribute("title");
    }
    for (const item of problems) {
      const row = rows[item.line - 1];
      if (!row || row.classList.contains("is-error")) continue;
      row.classList.remove("is-warning");
      row.classList.add(item.severity === "error" ? "is-error" : "is-warning");
      row.title = item.message ?? item.code;
    }
  }

  function showCurrent() {
    const text = area.value;
    const at = area.selectionStart ?? 0;
    let line = 1;
    for (let n = text.indexOf("\n"); n !== -1 && n < at; n = text.indexOf("\n", n + 1)) line += 1;
    if (line === current && gutter.children[line - 1]?.classList.contains("is-current")) return;
    gutter.children[current - 1]?.classList.remove("is-current");
    current = line;
    gutter.children[line - 1]?.classList.add("is-current");
  }

  // the copy, the line numbers and the counter: right after every change
  function paint() {
    const text = area.value;
    copy.innerHTML = codeHtml(text, effective(), { problems: marks });
    let total = 1;
    for (let n = text.indexOf("\n"); n !== -1; n = text.indexOf("\n", n + 1)) total += 1;
    if (total !== lineCount) {
      lineCount = total;
      gutter.innerHTML = Array.from({ length: total }, (_, n) => `<span class="code-field__num">${n + 1}</span>`).join("");
      element.style.setProperty("--code-digits", String(String(total).length));
      current = 0;
      markGutter();
    }
    if (max) {
      countShown.textContent = `${text.length} / ${max}`;
      countWords.textContent = say("codeField.count", { count: text.length, max });
      element.classList.toggle("is-near", text.length >= max * 0.9);
    }
    follow();
    showCurrent();
  }

  function check(notify = true) {
    clearTimeout(timer);
    timer = 0;
    const text = area.value;
    if (mode === "auto") detected = detectLanguage(text, { among });
    const language = effective();
    problems = language ? checkCode(text, language, { forbid }).map(item => ({ ...item, message: codeProblemText(item, say) })) : [];
    marks = problems;
    element.dataset.language = language ?? "";
    if (shown) {
      shown.textContent = mode !== "auto" || !text.trim() ? "" : language ? say("codeField.detected", { language: CODE_LANGUAGE_NAMES[language] }) : say("codeField.undetected");
    }
    list.innerHTML = codeProblemsMarkup(problems, say);
    list.hidden = !problems.length;
    const errors = problems.filter(item => item.severity === "error").length;
    const next = text.trim() && language ? codeSummary(problems, say) : "";
    const state = errors ? "error" : problems.length ? "warning" : "ok";
    if (next !== summary || status.dataset.state !== state) {
      summary = next;
      status.dataset.state = state;
      status.innerHTML = next ? `${icon(errors ? "warningCircle" : problems.length ? "warning" : "checkCircle", 16, "code-field__icon")}<span>${escapeHtml(next)}</span>` : "";
    }
    if (errors) area.setAttribute("aria-invalid", "true");
    else area.removeAttribute("aria-invalid");
    element.classList.toggle("is-invalid", errors > 0);
    element.classList.toggle("has-warnings", !errors && problems.length > 0);
    paint();
    markGutter();
    if (notify) onCheck(problems.slice(), { language });
    return problems.slice();
  }

  // Marks after an edit move with the text; the ones where it changed go until the next check.
  function moveMarks(before, after) {
    if (!marks.length) return;
    const limit = Math.min(before.length, after.length);
    let start = 0;
    while (start < limit && before.charCodeAt(start) === after.charCodeAt(start)) start += 1;
    let tail = 0;
    while (tail < limit - start && before.charCodeAt(before.length - 1 - tail) === after.charCodeAt(after.length - 1 - tail)) tail += 1;
    const end = before.length - tail;
    const delta = after.length - before.length;
    marks = marks.filter(item => item.offset + Math.max(item.length, 1) <= start || item.offset >= end)
      .map(item => (item.offset >= end ? { ...item, offset: item.offset + delta } : item));
  }

  // An edit of code-tools.js, made the way the person's typing is (undo keeps it), the selection after it.
  function run(edit) {
    if (!edit) return;
    const before = area.value;
    if (edit.insert !== before.slice(edit.from, edit.to)) {
      if (max && before.length - (edit.to - edit.from) + edit.insert.length > max) return;
      area.setSelectionRange(edit.from, edit.to);
      let done = false;
      try {
        done = doc.execCommand(edit.insert ? "insertText" : "delete", false, edit.insert);
      } catch {
        done = false;
      }
      if (!done || area.value === before) {
        area.setRangeText(edit.insert, edit.from, edit.to, "end");
        area.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
    area.setSelectionRange(edit.start, edit.end);
    showCurrent();
  }

  // The cursor's line in sight (a click in the list of problems).
  function reveal(offset) {
    const { line, column } = lineColumn(area.value, offset);
    const style = getComputedStyle(area);
    const size = parseFloat(style.fontSize) || 14;
    const raw = parseFloat(style.lineHeight);
    const height = !raw ? size * 1.6 : raw < 4 ? raw * size : raw;
    const top = (line - 1) * height;
    if (top < area.scrollTop || top + height > area.scrollTop + area.clientHeight - height) area.scrollTop = Math.max(0, top - area.clientHeight / 2);
    const left = (column - 1) * size * 0.6;
    if (left < area.scrollLeft || left > area.scrollLeft + area.clientWidth - 4 * size) area.scrollLeft = Math.max(0, left - area.clientWidth / 2);
    follow();
  }

  function setMode(next) {
    if (!MODES.includes(next)) return;
    mode = next;
    for (const button of switcher?.querySelectorAll("[data-language]") ?? []) button.setAttribute("aria-pressed", String(button.dataset.language === mode));
    check();
  }

  area.addEventListener("input", () => {
    const text = area.value;
    moveMarks(previous, text);
    previous = text;
    paint();
    clearTimeout(timer);
    timer = setTimeout(() => check(), CHECK_MS);
    onChange(text, { language: effective(), problems: problems.slice() });
  });
  area.addEventListener("scroll", follow, { passive: true });
  for (const type of ["keyup", "mouseup", "focus"]) area.addEventListener(type, showCurrent);
  area.addEventListener("blur", () => { escaped = false; });

  area.addEventListener("keydown", event => {
    if (readonly || event.isComposing || event.defaultPrevented) return;
    const { key } = event;
    if (MODIFIERS.has(key)) return;
    if (key === "Escape") {
      // the first Escape lets the next Tab out (and leaves a dialog around the field open)
      if (!escaped) {
        escaped = true;
        event.preventDefault();
        event.stopPropagation();
      }
      return;
    }
    const start = area.selectionStart;
    const end = area.selectionEnd;
    const text = area.value;
    const language = effective() ?? "text";
    const command = event.ctrlKey || event.metaKey;
    if (key === "Tab" && !command && !event.altKey) {
      if (escaped) {
        escaped = false;
        return;
      }
      event.preventDefault();
      run(tabEdit(text, start, end, { shift: event.shiftKey, unit: UNIT }));
      return;
    }
    escaped = false;
    if (command && !event.altKey && (key === "/" || event.code === "Slash")) {
      event.preventDefault();
      run(commentEdit(text, start, end, { language }));
    } else if (command && !event.altKey && !event.shiftKey && (key === "]" || key === "[")) {
      event.preventDefault();
      run((key === "]" ? indentLines : outdentLines)(text, start, end, { unit: UNIT }));
    } else if (command || event.altKey) {
      // the browser's and the system's own shortcuts
    } else if (key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      run(enterEdit(text, start, end, { language, unit: UNIT }));
    } else if (key === "Backspace") {
      const edit = backspaceEdit(text, start, end);
      if (edit) {
        event.preventDefault();
        run(edit);
      }
    } else if (key.length === 1) {
      const edit = typeEdit(text, start, end, key, { language, unit: UNIT });
      if (edit) {
        event.preventDefault();
        run(edit);
      }
    }
  });

  // a line number: the cursor at that line's start (a drag still selects text in the field itself)
  gutter.addEventListener("mousedown", event => {
    const row = event.target instanceof Element ? event.target.closest(".code-field__num") : null;
    if (!row) return;
    event.preventDefault();
    const line = [...gutter.children].indexOf(row) + 1;
    const startAt = offsetAt(area.value, line, 1);
    const next = area.value.indexOf("\n", startAt);
    area.focus({ preventScroll: true });
    area.setSelectionRange(startAt, next === -1 ? area.value.length : next + 1);
    showCurrent();
  });

  list.addEventListener("click", event => {
    const button = event.target instanceof Element ? event.target.closest("[data-offset]") : null;
    if (!button) return;
    const offset = Math.min(area.value.length, Number(button.dataset.offset) || 0);
    area.focus({ preventScroll: true });
    area.setSelectionRange(offset, Math.min(area.value.length, offset + (Number(button.dataset.length) || 0)));
    reveal(offset);
    showCurrent();
  });

  switcher?.addEventListener("click", event => {
    const button = event.target instanceof Element ? event.target.closest("[data-language]") : null;
    if (!button || button.dataset.language === mode) return;
    setMode(button.dataset.language);
    onChange(area.value, { language: effective(), problems: problems.slice() });
  });

  check(false);

  return {
    element,
    input: area,
    get value() { return area.value; },
    set value(next) {
      area.value = String(next ?? "");
      previous = area.value;
      marks = [];
      check();
    },
    /** The language the code is read in: the chosen one, or in "auto" the recognised one (null: none yet). */
    get language() { return effective(); },
    /** What the switch says: a language or "auto". */
    get mode() { return mode; },
    setLanguage: setMode,
    get problems() { return problems.slice(); },
    check: () => check(),
    focus: () => area.focus(),
    destroy() {
      clearTimeout(timer);
      element.remove();
    }
  };
}
