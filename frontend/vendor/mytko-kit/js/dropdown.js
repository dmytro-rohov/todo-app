// A drop-down list in the Mytko look (0.25.0) in place of the browser's own pop-up of a <select>, which no page can
// style (and which differs on every system).
//
//   const field = dropdown(select, { mirror: ["data-key"] });   one select (it must have a parent)
//   field.open()  field.close()  field.refresh()  field.destroy()  field.isOpen  field.trigger  field.list  field.select
//   const watch = enhanceSelects(document, { observe: true });   every drop-down select there and, with observe, each
//   watch.disconnect()                                            one added later (an app drawing its views anew)
//
// The <select> stays where it was, out of sight (dropdown__native, aria-hidden, tabindex -1), so nothing else changes:
// a form sends it, code reads and sets .value and .selectedIndex and listens for change and input as before (a choice
// in the list fires input and change on it; a value set from code, options added, removed or renamed, a form reset
// redraw the field). Focus given to it (its <label>, .focus(), an app putting the focus back after a redraw) goes to
// the field. Its disabled, hidden, required, aria-invalid, aria-describedby, aria-label, aria-labelledby and title, and
// the attributes named in `mirror` (e.g. an app's data-key for its focus restore), are kept in step on the field.
// enhanceSelects leaves out a select with multiple, size > 1 or data-native (a list, not a drop-down).
//
// Accessibility: the WAI-ARIA select-only combobox (APG): the field is role="combobox", named by the select's labels;
// the list is role="listbox" with role="option" rows (aria-selected: the value; aria-activedescendant: the row the keys
// are on). Keys: Down, Up, Enter or Space open it; then Down, Up, Home, End, PageDown, PageUp move, typing the start
// of a name finds it, Enter or Space chooses, Alt+Up chooses, Escape closes and keeps the value, Tab chooses and moves
// on. A click or tap outside closes it without a change. The list opens below the field or above it when there is
// more room there, scrolls when long and is shown in the top layer (popover), so no scrolling box or dialog cuts it.
// No texts of its own. No style attributes or inline handlers (the Mytko CSP): its place goes to CSS custom properties
// through the CSSOM, as paint() does. Styles: kit.dropdown (Sass) or styles/dist/dropdown.css.
import { icon } from "./icons.js";

let count = 0;
const instances = new WeakMap();
const TYPEAHEAD_MS = 500;
const PAGE = 10;
// The select's own attributes the field carries, so what is said and shown about the select is said about the field.
const MIRRORED = ["aria-invalid", "aria-describedby", "title"];
// The top layer: the list above every scrolling box, transform and dialog (Chrome 114, Safari 17, Firefox 125); an
// older browser gets a fixed list with a z-index.
const POPOVER = typeof HTMLElement === "function" && Object.hasOwn(HTMLElement.prototype, "popover");

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
// core.js escapeHtml would load the kit's texts as well; the list has none.
const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ESCAPES[char]);

/**
 * The rows of a select as the list shows them, in order: { index (the option's index in select.options), value,
 * label, disabled, group } where group is { label } of its <optgroup> (the same object for the rows of one group) or
 * null. A hidden option is left out; an option of a disabled group is disabled. Pure enough for the tests: anything
 * with options of { value, label, text, disabled, hidden, parentElement }.
 */
export function dropdownItems(select) {
  const groups = new Map();
  const items = [];
  Array.from(select.options ?? [], (option, index) => {
    if (option.hidden) return;
    const parent = option.parentElement;
    const group = parent && String(parent.tagName).toUpperCase() === "OPTGROUP" ? parent : null;
    if (group && !groups.has(group)) groups.set(group, { label: String(group.label ?? "") });
    items.push({
      index,
      value: String(option.value ?? ""),
      label: String(option.label || option.text || "").replace(/\s+/g, " ").trim(),
      disabled: Boolean(option.disabled || group?.disabled),
      group: group ? groups.get(group) : null
    });
  });
  return items;
}

/**
 * Where the keys go from row `from` (-1: none yet): "next", "previous", "first", "last", "pageDown", "pageUp" (10 rows),
 * over disabled rows, never past either end (APG). The same row when there is nowhere to go.
 */
export function moveIndex(items, from, move) {
  const open = position => position >= 0 && position < items.length && !items[position].disabled;
  const scan = (start, step) => {
    for (let position = start; position >= 0 && position < items.length; position += step) if (open(position)) return position;
    return -1;
  };
  const step = (position, direction, times) => {
    let at = position;
    for (let n = 0; n < times; n += 1) {
      const next = scan(at < 0 ? (direction > 0 ? 0 : items.length - 1) : at + direction, direction);
      if (next < 0) break;
      at = next;
    }
    return at;
  };
  let found = -1;
  if (move === "first") found = scan(0, 1);
  else if (move === "last") found = scan(items.length - 1, -1);
  else if (move === "next") found = step(from, 1, 1);
  else if (move === "previous") found = step(from, -1, 1);
  else if (move === "pageDown") found = step(from, 1, PAGE);
  else if (move === "pageUp") found = step(from, -1, PAGE);
  return found >= 0 ? found : from;
}

/**
 * Typing a name: the first open row (after `from`, round the end) whose label starts with what was typed, ignoring
 * case. Typing more letters keeps the row while it still matches; one letter again and again goes through the rows
 * that start with it (as a select does). -1 when none.
 */
export function matchIndex(items, from, typed) {
  const query = String(typed ?? "").toLocaleLowerCase();
  if (!query || !items.length) return -1;
  const repeated = [...query].every(char => char === query[0]);
  const needle = repeated ? query[0] : query;
  const start = repeated || from < 0 ? from + 1 : from;
  for (let n = 0; n < items.length; n += 1) {
    const position = (start + n + items.length) % items.length;
    const item = items[position];
    if (!item.disabled && item.label.toLocaleLowerCase().startsWith(needle)) return position;
  }
  return -1;
}

/**
 * Where the list goes, in CSS pixels of the screen: below the field, or above it when it does not fit below and
 * there is more room above; as tall as it is or as the room allows (it scrolls then); its left edge at the field's,
 * moved in when it would leave the screen. anchor: the field's box; list: the list's own size; view: the screen.
 */
export function placeList(anchor, list, view, { gap = 4, margin = 8 } = {}) {
  const below = Math.max(0, view.height - anchor.bottom - gap - margin);
  const above = Math.max(0, anchor.top - gap - margin);
  const up = list.height > below && above > below;
  const height = Math.floor(Math.min(list.height, up ? above : below));
  const left = Math.max(margin, Math.min(anchor.left, view.width - margin - list.width));
  return { side: up ? "above" : "below", top: Math.round(up ? anchor.top - gap - height : anchor.bottom + gap), left: Math.round(left), height };
}

/** The list's rows (escaped; no style attributes). selected: the select's selectedIndex; active: the row of the keys. */
export function dropdownMarkup({ id, items, selected = -1, active = -1 }) {
  let html = "";
  let group = null;
  items.forEach((item, position) => {
    if ((item.group ?? null) !== group) {
      if (group) html += "</div>";
      group = item.group ?? null;
      if (group) html += `<div class="dropdown__group" role="group" aria-label="${escape(group.label)}"><div class="dropdown__group-label" aria-hidden="true">${escape(group.label)}</div>`;
    }
    html += `<div class="dropdown__option${position === active ? " is-active" : ""}" role="option" id="${escape(id)}-option-${item.index}" data-position="${position}" aria-selected="${item.index === selected}"${item.disabled ? ' aria-disabled="true"' : ""}>`
      + `<span class="dropdown__label">${escape(item.label)}</span>${icon("check", 16, "dropdown__check")}</div>`;
  });
  if (group) html += "</div>";
  return html;
}

/** The field of a select the kit already drew, or null. */
export function dropdownOf(select) {
  return instances.get(select) ?? null;
}

// A form reset puts each select back after its reset event: the fields follow (one listener for all of them).
let resets = false;
function listenResets() {
  if (resets) return;
  resets = true;
  document.addEventListener("reset", event => {
    const form = event.target;
    setTimeout(() => { for (const control of form?.elements ?? []) instances.get(control)?.refresh(); });
  }, true);
}

export function dropdown(select, { mirror = [] } = {}) {
  const known = instances.get(select);
  if (known) return known;
  const id = `dropdown-${++count}`;
  const native = {
    value: Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value"),
    selectedIndex: Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "selectedIndex")
  };
  const before = { tabindex: select.getAttribute("tabindex"), hidden: select.getAttribute("aria-hidden") };

  const trigger = document.createElement("div");
  trigger.className = "dropdown__trigger";
  trigger.id = `${id}-field`;
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", `${id}-list`);
  trigger.innerHTML = `<span class="dropdown__value"></span>${icon("chevronDown", 16, "dropdown__chevron")}`;
  const shown = trigger.firstElementChild;
  const list = document.createElement("div");
  list.className = "dropdown__list";
  list.id = `${id}-list`;
  list.setAttribute("role", "listbox");
  if (POPOVER) list.setAttribute("popover", "manual");
  else list.hidden = true;

  let items = [];
  let active = -1;
  let isOpen = false;
  let typed = "";
  let typedAt = 0;
  let frame = 0;

  const disabled = () => trigger.getAttribute("aria-disabled") === "true";
  const setOrRemove = (node, name, value) => (value === null || value === undefined || value === "" ? node.removeAttribute(name) : node.setAttribute(name, value));

  /** The field as the select is now: its value's words, state and name. */
  function sync() {
    const option = select.options[native.selectedIndex.get.call(select)];
    shown.textContent = option ? (option.label || option.text).replace(/\s+/g, " ").trim() : "";
    trigger.hidden = select.hidden;
    const off = select.matches(":disabled");
    setOrRemove(trigger, "aria-disabled", off ? "true" : null);
    trigger.tabIndex = off ? -1 : 0;
    setOrRemove(trigger, "aria-required", select.required ? "true" : null);
    for (const name of [...MIRRORED, ...mirror]) setOrRemove(trigger, name, select.getAttribute(name));
    // The name: the select's own aria-labelledby or aria-label, else its <label>s (one without an id gets one).
    const labels = Array.from(select.labels ?? [], (label, n) => label.id || (label.id = `${id}-label${n ? `-${n}` : ""}`)).join(" ");
    const labelledby = select.getAttribute("aria-labelledby") || labels;
    for (const node of [trigger, list]) {
      setOrRemove(node, "aria-labelledby", labelledby);
      setOrRemove(node, "aria-label", labelledby ? null : select.getAttribute("aria-label"));
    }
    if (off || trigger.hidden) close();
  }

  /** The field and its list right after the select (a select moved by the app takes them along; a removed one too). */
  function attach() {
    if (!select.isConnected) {
      if (trigger.isConnected && trigger.parentNode !== select.parentNode) { close(); trigger.remove(); list.remove(); }
      if (!select.parentNode) return;
    }
    if (select.nextElementSibling !== trigger || trigger.nextElementSibling !== list) select.after(trigger, list);
  }

  function draw() {
    list.innerHTML = dropdownMarkup({ id, items, selected: native.selectedIndex.get.call(select), active });
  }

  /** The row the keys are on: marked, read out (aria-activedescendant) and scrolled into the list's view. */
  function setActive(position) {
    if (position < 0 || position >= items.length) return;
    active = position;
    for (const row of list.querySelectorAll(".dropdown__option.is-active")) row.classList.remove("is-active");
    const row = list.querySelector(`[data-position="${position}"]`);
    if (!row) return;
    row.classList.add("is-active");
    trigger.setAttribute("aria-activedescendant", row.id);
    // By hand, not scrollIntoView: that would scroll the page too.
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    const edge = parseFloat(getComputedStyle(list).paddingTop) || 0;
    if (top - edge < list.scrollTop) list.scrollTop = top - edge;
    else if (bottom + edge > list.scrollTop + list.clientHeight) list.scrollTop = bottom + edge - list.clientHeight;
  }

  function place() {
    frame = 0;
    if (!isOpen) return;
    if (!trigger.isConnected || trigger.hidden) return close();
    const box = trigger.getBoundingClientRect();
    const view = { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight };
    // the field scrolled out of sight: the list goes with it
    if (box.bottom < 0 || box.top > view.height) return close();
    list.style.setProperty("--dropdown-min", `${box.width}px`);
    list.style.removeProperty("--dropdown-max");
    const spot = placeList(box, { width: list.offsetWidth, height: list.offsetHeight }, view);
    list.style.setProperty("--dropdown-left", `${spot.left}px`);
    list.style.setProperty("--dropdown-top", `${spot.top}px`);
    list.style.setProperty("--dropdown-max", `${spot.height}px`);
    list.dataset.side = spot.side;
  }
  const replace = event => {
    if (event?.type === "scroll" && event.target === list) return;
    if (!frame) frame = requestAnimationFrame(place);
  };
  const outside = event => {
    if (!trigger.contains(event.target) && !list.contains(event.target)) close();
  };

  function open(move = null) {
    if (isOpen || disabled() || trigger.hidden) return;
    attach();
    items = dropdownItems(select);
    if (!items.length) return;
    isOpen = true;
    const current = items.findIndex(item => item.index === native.selectedIndex.get.call(select));
    active = move ? moveIndex(items, current, move) : current >= 0 && !items[current].disabled ? current : moveIndex(items, -1, "first");
    draw();
    trigger.setAttribute("aria-expanded", "true");
    if (POPOVER) list.showPopover();
    else list.hidden = false;
    place();
    setActive(active);
    document.addEventListener("pointerdown", outside, true);
    addEventListener("scroll", replace, { capture: true, passive: true });
    addEventListener("resize", replace, { passive: true });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    typed = "";
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    if (POPOVER) {
      try { list.hidePopover(); } catch { /* already hidden: the list left the page with the field */ }
    } else list.hidden = true;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    document.removeEventListener("pointerdown", outside, true);
    removeEventListener("scroll", replace, { capture: true });
    removeEventListener("resize", replace);
  }

  /** The row at `position` becomes the value: input and change on the select, as when a person picks in a select. */
  function choose(position) {
    const item = items[position];
    if (!item || item.disabled || item.index === native.selectedIndex.get.call(select)) return;
    native.selectedIndex.set.call(select, item.index);
    sync();
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  // The list closes first: the app's change listener may draw the view anew (and the field with it).
  const chooseAndClose = position => { close(); choose(position); };

  function type(char) {
    const now = Date.now();
    typed = now - typedAt < TYPEAHEAD_MS ? typed + char : char;
    typedAt = now;
    if (!isOpen) open();
    if (!isOpen) return;
    const found = matchIndex(items, active, typed);
    if (found >= 0) setActive(found);
  }

  trigger.addEventListener("keydown", event => {
    if (disabled() || event.isComposing) return;
    const { key, altKey, ctrlKey, metaKey } = event;
    if (key === "Tab") {
      if (isOpen) chooseAndClose(active);
      return;
    }
    const typing = key.length === 1 && !altKey && !ctrlKey && !metaKey && (key !== " " || (typed !== "" && Date.now() - typedAt < TYPEAHEAD_MS));
    if (typing) {
      event.preventDefault();
      type(key);
      return;
    }
    if (!isOpen) {
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ") open();
      else if (key === "Home" || key === "End") open(key === "Home" ? "first" : "last");
      else return;
      event.preventDefault();
      return;
    }
    const moves = { ArrowDown: "next", ArrowUp: "previous", Home: "first", End: "last", PageDown: "pageDown", PageUp: "pageUp" };
    if ((key === "ArrowUp" && altKey) || key === "Enter" || key === " ") chooseAndClose(active);
    // Escape closes the list only (not the dialog the field is in).
    else if (key === "Escape") { close(); event.stopPropagation(); }
    else if (moves[key]) setActive(moveIndex(items, active, moves[key]));
    else return;
    event.preventDefault();
  });
  // A click on the field opens or closes it; preventDefault: a <label> around it does not click the select as well.
  trigger.addEventListener("click", event => {
    event.preventDefault();
    if (isOpen) close();
    else open();
  });
  trigger.addEventListener("focus", sync);
  trigger.addEventListener("focusout", event => {
    const to = event.relatedTarget;
    if (isOpen && to !== select && to !== trigger && !list.contains(to)) close();
  });
  // The field keeps the focus while the list is used with a pointer.
  list.addEventListener("mousedown", event => event.preventDefault());
  list.addEventListener("click", event => {
    event.preventDefault();
    const row = event.target instanceof Element ? event.target.closest(".dropdown__option") : null;
    if (!row || row.getAttribute("aria-disabled") === "true") return;
    chooseAndClose(Number(row.dataset.position));
  });
  // A mouse over a row puts the keys there too, as in a select (a touch does not: it scrolls).
  list.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;
    const row = event.target instanceof Element ? event.target.closest(".dropdown__option") : null;
    if (row && row.getAttribute("aria-disabled") !== "true" && Number(row.dataset.position) !== active) setActive(Number(row.dataset.position));
  });

  const forward = () => { if (!disabled() && !trigger.hidden) trigger.focus({ preventScroll: true }); };
  select.addEventListener("focus", forward);
  select.addEventListener("change", sync);
  select.addEventListener("input", sync);
  // A value set from code (select.value = …, selectedIndex) shows at once; the select itself works as before.
  for (const name of ["value", "selectedIndex"]) {
    Object.defineProperty(select, name, {
      configurable: true,
      enumerable: true,
      get() { return native[name].get.call(this); },
      set(next) { native[name].set.call(this, next); sync(); if (isOpen) draw(); }
    });
  }
  const observer = new MutationObserver(() => {
    sync();
    if (isOpen) {
      items = dropdownItems(select);
      if (!items.length) return close();
      active = Math.min(active, items.length - 1);
      draw();
      setActive(active);
      place();
    }
  });

  const hadFocus = document.activeElement === select;
  select.classList.add("dropdown__native");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  attach();
  sync();
  observer.observe(select, { attributes: true, childList: true, subtree: true, characterData: true });
  listenResets();
  // focused before the kit drew its field (an app putting the focus back right after a redraw): the field has it now
  if (hadFocus) forward();

  const controller = {
    trigger,
    list,
    select,
    get isOpen() { return isOpen; },
    open: () => open(),
    close,
    refresh() {
      attach();
      sync();
      if (isOpen) { items = dropdownItems(select); draw(); setActive(Math.min(active, items.length - 1)); place(); }
    },
    destroy() {
      close();
      observer.disconnect();
      select.removeEventListener("focus", forward);
      select.removeEventListener("change", sync);
      select.removeEventListener("input", sync);
      delete select.value;
      delete select.selectedIndex;
      select.classList.remove("dropdown__native");
      setOrRemove(select, "tabindex", before.tabindex);
      setOrRemove(select, "aria-hidden", before.hidden);
      trigger.remove();
      list.remove();
      instances.delete(select);
    }
  };
  instances.set(select, controller);
  return controller;
}

/** A select the kit draws as a drop-down: one value, shown as one line (not multiple, not a list of size > 1). */
export function isDropdown(select) {
  return Boolean(select) && String(select.tagName).toUpperCase() === "SELECT" && !select.multiple && !(Number(select.size) > 1) && !select.hasAttribute("data-native");
}

const selectsIn = node => (node.nodeType !== 1 ? [] : node.tagName === "SELECT" ? [node] : [...node.querySelectorAll("select")]);

/**
 * Every drop-down select in `root` (a document or an element) as the kit's field; options go to each dropdown().
 * observe: true keeps watching root, so a select added later (a view drawn anew) gets its field at once, before the
 * page is painted, and a select the app moves or removes takes its field along.
 */
export function enhanceSelects(root = document, { observe = false, ...options } = {}) {
  const top = root.nodeType === 9 ? root.documentElement : root;
  const visit = node => {
    for (const select of selectsIn(node)) {
      const known = instances.get(select);
      if (known) known.refresh();
      else if (select.isConnected && isDropdown(select)) dropdown(select, options);
    }
  };
  visit(top);
  if (!observe) return { disconnect() {} };
  const observer = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.removedNodes) for (const select of selectsIn(node)) instances.get(select)?.refresh();
      for (const node of record.addedNodes) visit(node);
    }
  });
  observer.observe(top, { childList: true, subtree: true });
  return { disconnect: () => observer.disconnect() };
}
