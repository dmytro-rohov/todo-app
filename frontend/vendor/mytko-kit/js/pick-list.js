// A pick list (0.20.0): what was found for the person (AI read a screenshot of reviews, the posts of a profile, the rows
// of a file) as cards with a checkbox each, so they choose what to add; nothing is added without their tick.
//
//   const list = pickList({ items: [{ id: "r1", title: "Anna K.", rating: 5, meta: "2 tygodnie temu", text: "…",
//     note: "skrócona", image: "blob:…", checked: true, disabled: false }], max: 6, lang: "pl", onChange: ids => … });
//   dialogBody.append(list.element);     list.selected (ids, in the items' order)     list.setAll(true | false)
//
// max: how many may be ticked (e.g. the room left in the app's own list); at it the other cards cannot be ticked and
// the head says so. A disabled card (e.g. already on the app's list) shows its note and is never ticked. rating: 1 to 5
// stars (read out as "4 of 5"). image: a picture beside the text (https:, blob:, data:image/ or a path of the site;
// anything else is left out). Texts: the kit's i18n, or lang ("uk" | "pl" | "en") for this list alone, with `texts`
// over them (core.js componentTexts). Styles: kit.pick-list (Sass) or styles/dist/pick-list.css.
import { componentTexts, escapeHtml } from "./core.js";
import { icon } from "./icons.js";

let count = 0;

const IMAGE = /^(https:\/\/|blob:|data:image\/(png|jpeg|webp|gif);|\/(?!\/))/i;

/**
 * The state of a choice: how many are ticked, of how many that can be, the room left, and whether max is reached.
 * Disabled items never count. Pure, for the tests.
 */
export function pickCount(items, selected, max = Infinity) {
  const open = items.filter(item => !item.disabled);
  const ticked = open.filter(item => selected.has(item.id)).length;
  const limit = Math.min(max, open.length);
  return { count: ticked, total: open.length, room: Math.max(0, max - ticked), full: ticked >= max, all: open.length > 0 && ticked >= limit };
}

/** The ids ticked at the start: the items marked checked, never a disabled one, at most max (in the items' order). */
export function initialPick(items, max = Infinity) {
  const ids = items.filter(item => item.checked && !item.disabled).map(item => item.id);
  return new Set(ids.slice(0, Math.max(0, max)));
}

/** "Select all": the open items in order up to max; unticking it clears the choice. */
export function pickAll(items, on, max = Infinity) {
  return new Set(on ? items.filter(item => !item.disabled).slice(0, Math.max(0, max)).map(item => item.id) : []);
}

const stars = (rating, say) => {
  const value = Math.round(Number(rating));
  if (!(value >= 1 && value <= 5)) return "";
  const marks = Array.from({ length: 5 }, (_, index) => icon("star", 14, index < value ? "is-on" : "")).join("");
  return `<span class="pick-list__stars" role="img" aria-label="${escapeHtml(say("pickList.rating", { rating: value }))}">${marks}</span>`;
};

/** The list's markup (escaped; no style attributes: the Mytko CSP has none). */
export function pickListMarkup({ id, items, selected = new Set(), max = Infinity, say }) {
  const state = pickCount(items, selected, max);
  const cards = items.map((item, index) => {
    const ticked = selected.has(item.id);
    const locked = item.disabled || (!ticked && state.full);
    const image = typeof item.image === "string" && IMAGE.test(item.image) ? `<img class="pick-list__image" src="${escapeHtml(item.image)}" alt="" loading="lazy">` : "";
    return `<li class="pick-list__item${item.disabled ? " is-disabled" : ""}">
      <label class="pick-list__card" for="${escapeHtml(id)}-${index}">
        <input type="checkbox" class="pick-list__check" id="${escapeHtml(id)}-${index}" data-index="${index}"${ticked ? " checked" : ""}${locked ? " disabled" : ""}>
        ${image}<span class="pick-list__body">
          <span class="pick-list__top">${item.title ? `<strong class="pick-list__title">${escapeHtml(item.title)}</strong>` : ""}${stars(item.rating, say)}${item.meta ? `<span class="pick-list__meta">${escapeHtml(item.meta)}</span>` : ""}</span>
          ${item.text ? `<span class="pick-list__text">${escapeHtml(item.text)}</span>` : ""}
          ${item.note ? `<span class="pick-list__note">${escapeHtml(item.note)}</span>` : ""}
        </span>
      </label>
    </li>`;
  }).join("");
  return `<div class="pick-list__head"${state.total ? "" : " hidden"}>
      <label class="pick-list__all"><input type="checkbox" data-all${state.all ? " checked" : ""}> <span>${escapeHtml(say("pickList.all"))}</span></label>
      <span class="pick-list__count" data-count aria-live="polite">${escapeHtml(say("pickList.count", { count: state.count, total: state.total }))}</span>
    </div>
    <p class="pick-list__limit" data-limit${state.full && state.total > max ? "" : " hidden"}>${escapeHtml(say("pickList.limit", { max }))}</p>
    <ul class="pick-list__items">${cards}</ul>
    <p class="pick-list__empty"${items.length ? " hidden" : ""}>${escapeHtml(say("pickList.empty"))}</p>`;
}

export function pickList({ id = `pick-list-${++count}`, items = [], max = Infinity, lang = null, texts = {}, onChange = () => {} } = {}) {
  const say = componentTexts(lang, texts);
  const element = document.createElement("div");
  element.className = "pick-list";
  let selected = initialPick(items, max);

  const draw = () => {
    // the focused card keeps the focus after a redraw (keyboard: space, then tab on)
    const focused = element.querySelector(".pick-list__check:focus")?.dataset.index;
    element.innerHTML = pickListMarkup({ id, items, selected, max, say });
    const all = element.querySelector("[data-all]");
    const state = pickCount(items, selected, max);
    if (all) all.indeterminate = state.count > 0 && !state.all;
    if (focused !== undefined) element.querySelector(`.pick-list__check[data-index="${focused}"]`)?.focus();
  };
  const changed = () => {
    draw();
    onChange(items.filter(item => selected.has(item.id)).map(item => item.id));
  };

  element.addEventListener("change", event => {
    const box = event.target;
    if (box.matches("[data-all]")) {
      selected = pickAll(items, box.checked, max);
      return changed();
    }
    const item = items[Number(box.dataset.index)];
    if (!item || item.disabled) return;
    if (box.checked && !selected.has(item.id) && selected.size < max) selected.add(item.id);
    else if (!box.checked) selected.delete(item.id);
    changed();
  });
  draw();

  return {
    element,
    get selected() { return items.filter(item => selected.has(item.id)).map(item => item.id); },
    setAll(on) { selected = pickAll(items, on, max); changed(); }
  };
}
