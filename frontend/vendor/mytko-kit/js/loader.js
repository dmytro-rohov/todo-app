// Mytko Kit: the loader (0.26.0): one spinning circle wherever something loads, so every Mytko page waits the same way.
// Styles: kit.loader (part of kit.components), or styles/dist/loader.css for an app without Sass.
//
//   loader(label, { page, text, hint, compact })   content still to come: the circle in the middle of the space the
//                                                 content will take (role="status"). label is read by screen readers;
//                                                 text: true also shows it under the circle, with hint a quieter second
//                                                 line (a long wait worth explaining). page: true puts it in the middle
//                                                 of the screen (a page's first load); compact: a narrow panel.
//   loaderHtml(label, options)                    the same as HTML (a template); a page's own markup before its script:
//     <div class="loader loader--page" role="status"><span class="spinner spinner--lg" aria-hidden="true"></span>
//     <span class="loader__label">Wczytywanie…</span></div>
//   spinner(size) / spinnerHtml(size)             the circle alone, for a button or a line at work: hidden from screen
//                                                 readers (the button's or the line's words say what happens); size "xs"
//                                                 (inside text) or "lg"
//
// No texts and no imports: the app gives the words in its language. The element versions build nodes (no innerHTML).

const SIZES = ["xs", "lg"];
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);

const spinnerClass = size => `spinner${SIZES.includes(size) ? ` spinner--${size}` : ""}`;

function loaderParts(label, { page = false, text = false, hint = "", compact = false } = {}) {
  const modifiers = [page && "page", text && "text", compact && !page && "compact"].filter(Boolean);
  return {
    className: ["loader", ...modifiers.map(name => `loader--${name}`)].join(" "),
    size: compact && !page ? "" : "lg",
    label: String(label ?? ""),
    hint: text && hint ? String(hint) : ""
  };
}

export function spinnerHtml(size = "") {
  return `<span class="${spinnerClass(size)}" aria-hidden="true"></span>`;
}

export function loaderHtml(label, options) {
  const parts = loaderParts(label, options);
  return `<div class="${parts.className}" role="status">${spinnerHtml(parts.size)}<span class="loader__label">${escapeHtml(parts.label)}</span>` +
    `${parts.hint ? `<span class="loader__hint">${escapeHtml(parts.hint)}</span>` : ""}</div>`;
}

export function spinner(size = "") {
  const circle = document.createElement("span");
  circle.className = spinnerClass(size);
  circle.setAttribute("aria-hidden", "true");
  return circle;
}

export function loader(label, options) {
  const parts = loaderParts(label, options);
  const box = document.createElement("div");
  box.className = parts.className;
  box.setAttribute("role", "status");
  const words = document.createElement("span");
  words.className = "loader__label";
  words.textContent = parts.label;
  box.append(spinner(parts.size), words);
  if (parts.hint) {
    const hint = document.createElement("span");
    hint.className = "loader__hint";
    hint.textContent = parts.hint;
    box.append(hint);
  }
  return box;
}
