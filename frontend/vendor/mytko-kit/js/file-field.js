// A file field (0.15.0): one area to click or drop files on (drag and drop on computers), the chosen files listed by
// name and size, each with a remove button, and what was refused said under it (a kind it does not take, too big, too
// many). The input stays a real <input type="file"> inside the area's <label>: the keyboard, screen readers and the
// phone's own picker (camera, files, cloud) work as with any file input.
//
//   const field = fileField({ id: "offer-file", label: "Dodaj plik", hint: "PDF, DOCX, ODT, TXT, do 10 MB",
//     accept: DOCUMENT_ACCEPT, maxBytes: 10 * 1024 * 1024, max: 1, lang: "pl", onChange: files => … });
//   form.append(field.element);     field.files (also set)     field.clear()     field.error("…") / field.error(null)
//
// max: how many files (1: a new one replaces the chosen one). accept: like the input's attribute (".pdf",
// "application/pdf", "image/*"); the browser's picker filters by it, a dropped file is checked against it here (the
// app's server still checks the content). Texts: the kit's i18n, or lang ("uk" | "pl" | "en") for this field alone,
// with `texts` over them (core.js componentTexts). Styles: kit.file-field (Sass) or styles/dist/file-field.css.
import { componentTexts, escapeHtml } from "./core.js";
import { icon } from "./icons.js";

let count = 0;

// Whether a file is one `accept` takes: by its name's extension or its type ("image/*" for any picture).
export function acceptsFile(file, accept = "") {
  const rules = String(accept).split(",").map(rule => rule.trim().toLowerCase()).filter(Boolean);
  if (!rules.length) return true;
  const name = String(file?.name ?? "").toLowerCase();
  const type = String(file?.type ?? "").toLowerCase();
  return rules.some(rule => (rule.startsWith(".") ? name.endsWith(rule)
    : rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule));
}

// "350 KB", "1,2 MB" in the language's number format.
export function fileSize(bytes, lang = "uk") {
  const locale = { uk: "uk-UA", pl: "pl-PL", en: "en-GB" }[lang] ?? lang;
  const mb = bytes >= 1024 * 1024;
  const value = mb ? bytes / 1024 / 1024 : Math.max(1, Math.round(bytes / 1024));
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: mb ? 1 : 0 }).format(value)} ${mb ? "MB" : "KB"}`;
}

/**
 * The files to keep after a choice or a drop: the ones already there (max 1: replaced), the new ones that fit, and the
 * reasons for the rest (in words). Pure, for the tests.
 */
export function pickFiles(current, added, { accept = "", maxBytes = Infinity, max = 1, lang = "uk", say = componentTexts(lang) } = {}) {
  const kept = max === 1 ? [] : [...current];
  const errors = [];
  for (const file of added) {
    if (!acceptsFile(file, accept)) errors.push(say("fileField.wrongType", { name: file.name }));
    else if (file.size > maxBytes) errors.push(say("fileField.tooBig", { name: file.name, max: fileSize(maxBytes, lang) }));
    else if (kept.length >= max) { errors.push(say("fileField.tooMany", { max })); break; }
    else kept.push(file);
  }
  // nothing new fitted: the chosen file stays
  return { files: max === 1 && !kept.length ? [...current] : kept, errors };
}

/** The field's markup (escaped; no style attributes: the Mytko CSP has none). */
export function fileFieldMarkup({ id, label = "", hint = "", accept = "", max = 1, say }) {
  return `<label class="file-field__drop" for="${escapeHtml(id)}">
      <span class="file-field__icon" aria-hidden="true">${icon("upload", 22)}</span>
      <span class="file-field__text"><strong>${escapeHtml(label || say(max === 1 ? "fileField.choose" : "fileField.chooseMany"))}</strong>
        <span>${escapeHtml(say(max === 1 ? "fileField.drop" : "fileField.dropMany"))}</span></span>
      <input type="file" id="${escapeHtml(id)}" class="file-field__input"${accept ? ` accept="${escapeHtml(accept)}"` : ""}${max === 1 ? "" : " multiple"}
        aria-describedby="${escapeHtml(id)}-hint ${escapeHtml(id)}-error">
    </label>
    <p class="file-field__hint" id="${escapeHtml(id)}-hint"${hint ? "" : " hidden"}>${escapeHtml(hint)}</p>
    <ul class="file-field__list" data-files hidden></ul>
    <p class="field-error" id="${escapeHtml(id)}-error" data-error role="alert" hidden></p>`;
}

export function fileField({ id = `file-field-${++count}`, label = "", hint = "", accept = "", maxBytes = Infinity, max = 1, files = [], lang = null,
  texts = {}, onChange = () => {} } = {}) {
  const say = componentTexts(lang, texts);
  // sizes in the field's language, else the page's
  const sizeLang = lang || (typeof document !== "undefined" && document.documentElement.lang) || "uk";
  const element = document.createElement("div");
  element.className = "file-field";
  element.innerHTML = fileFieldMarkup({ id, label, hint, accept, max, say });
  const drop = element.querySelector(".file-field__drop");
  const input = element.querySelector("input");
  const list = element.querySelector("[data-files]");
  const errorBox = element.querySelector("[data-error]");
  let chosen = [...files];

  const error = text => {
    errorBox.textContent = text ?? "";
    errorBox.hidden = !text;
    input.setAttribute("aria-invalid", text ? "true" : "false");
  };
  const draw = () => {
    list.hidden = !chosen.length;
    list.innerHTML = chosen.map((file, index) => `<li class="file-field__file">${icon(/^image\//.test(file.type ?? "") ? "image" : "file", 18)}
      <span class="file-field__name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
      <span class="file-field__size">${escapeHtml(fileSize(file.size, sizeLang))}</span>
      <button type="button" class="file-field__remove" data-remove="${index}" aria-label="${escapeHtml(say("fileField.remove", { name: file.name }))}">${icon("x", 16)}</button></li>`).join("");
  };
  const add = added => {
    if (!added.length) return;
    const picked = pickFiles(chosen, added, { accept, maxBytes, max, lang: sizeLang, say });
    error(picked.errors.join(" ") || null);
    const changed = picked.files.length !== chosen.length || picked.files.some((file, index) => file !== chosen[index]);
    chosen = picked.files;
    draw();
    if (changed) onChange([...chosen]);
  };

  input.addEventListener("change", () => {
    add([...input.files]);
    // the same file can be chosen again after it was removed
    input.value = "";
  });
  list.addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    chosen = chosen.filter((file, index) => index !== Number(button.dataset.remove));
    error(null);
    draw();
    onChange([...chosen]);
    input.focus();
  });
  // Drag and drop: the area shows it takes the files; a drop next to it does not open them in the tab.
  let depth = 0;
  drop.addEventListener("dragenter", event => { if (input.disabled) return; event.preventDefault(); depth++; drop.classList.add("is-over"); });
  drop.addEventListener("dragover", event => { if (input.disabled) return; event.preventDefault(); event.dataTransfer.dropEffect = "copy"; });
  drop.addEventListener("dragleave", () => { if (--depth <= 0) { depth = 0; drop.classList.remove("is-over"); } });
  drop.addEventListener("drop", event => {
    event.preventDefault();
    depth = 0;
    drop.classList.remove("is-over");
    if (!input.disabled) add([...(event.dataTransfer?.files ?? [])]);
  });
  draw();

  return {
    element,
    get files() { return [...chosen]; },
    // the app's own rule over the field's (e.g. one document among the photos): the files shown, without onChange
    set files(list) { chosen = [...list]; draw(); },
    clear() { chosen = []; error(null); draw(); },
    error,
    set disabled(value) { input.disabled = Boolean(value); element.classList.toggle("is-disabled", Boolean(value)); },
    get disabled() { return input.disabled; }
  };
}
