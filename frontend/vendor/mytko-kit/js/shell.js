// The app shell shared by the Mytko apps (Finance is the reference, Mytko Workflow draws the same): the sidebar on
// computers (brand, the views, the profile view and the account at the foot, collapsible to a rail of icons), the tab
// bar on phones, page heads and "soon" cards. Only markup: the app keeps its views, its state and its click handling
// (data-view="<name>", data-collapse, data-logout, data-add, data-more).
//
// A view is { icon: "<kit icon name>", label: "<text key>" } (more fields are the app's own).
//
// The Settings / Profile blocks every app has (settings.js, which still works) are here too: one file for both.
import { LANG, LANGUAGES, appInfo, escapeHtml, initials, t } from "./core.js";
import { icon } from "./icons.js";
import { brandMark, SCALES, dialog, dialogHead, savedScale } from "./ui.js";
import { MYTKO_APPS, otherApps } from "./apps.js";

const LOGO = "./icons/icon-192.png";

export { brandMark };
const brand = () => `<span class="brand">${brandMark()}<strong>${escapeHtml(appInfo().short)}</strong></span>`;

// Light or dark at a press (0.40.0): theme.js does the click; the styles show the sun or the moon (kit.calm-shell).
export function themeButton() {
  return `<button type="button" class="icon-btn theme-btn" data-theme-toggle aria-label="${escapeHtml(t("theme.toggle"))}" title="${escapeHtml(t("theme.toggle"))}">${icon("sun")}${icon("moon")}</button>`;
}

// The phone's header (0.40.0): the mark and the app's name, tools (raw HTML) and the theme's button on the right. Hidden
// on computers, where the sidebar has them.
export function phoneBar({ tools = "" } = {}) {
  return `<header class="phone-bar">${brand()}<div class="phone-bar__tools">${tools}${themeButton()}</div></header>`;
}

// A view's title row: its icon tile, the name and a lead line; actions: buttons on the right (raw HTML).
export function pageHead(view, lead, actions = "") {
  return `<header class="page-head">
    <div class="page-head__title"><span class="page-head__icon">${icon(view.icon, 26)}</span><div>
      <h1>${escapeHtml(t(view.label))}</h1><p>${escapeHtml(lead)}</p></div></div>
    ${actions ? `<div class="page-head__actions">${actions}</div>` : ""}
  </header>`;
}

// A view that arrives in a later stage: "page.<name>.lead" and "page.<name>.soon" are the app's texts, view.stage the
// plan's stage.
export function renderSoon(name, view) {
  return `${pageHead(view, t(`page.${name}.lead`))}
    <section class="soon">
      <span class="soon__icon">${icon(view.icon, 30)}</span>
      <div class="soon__text">
        <p class="soon__title">${escapeHtml(t("soon.title"))} <span class="chip chip--stage">${escapeHtml(t("soon.stage", { stage: view.stage }))}</span></p>
        <p>${escapeHtml(t(`page.${name}.soon`))}</p>
      </div>
    </section>`;
}

export function navItem(name, view, active) {
  const on = name === active;
  return `<button type="button" class="nav-item${on ? " is-active" : ""}" data-view="${name}"${on ? ' aria-current="page"' : ""} title="${escapeHtml(t(view.label))}">
    ${icon(view.icon)}<span>${escapeHtml(t(view.label))}</span></button>`;
}

// The account's round badge: its initials (an app with photos passes its own avatar HTML to sidebar()).
export function initialsAvatar(user, className = "avatar--lime") {
  return `<span class="avatar${className ? ` ${className}` : ""}">${escapeHtml(initials(user.name))}</span>`;
}

// The other Mytko apps (apps.js), as links under the views or in the phone's "more" sheet: a different address, so a
// plain link (on an iPhone, an app from the Home Screen opens it in its own browser sheet). "" when there is none.
export function appLinks({ current = appInfo().id, apps = MYTKO_APPS } = {}) {
  const others = otherApps(current, apps);
  if (!others.length) return "";
  return `<nav class="mytko-apps" aria-label="${escapeHtml(t("apps.title"))}">
      <p class="mytko-apps__title">${escapeHtml(t("apps.title"))}</p>
      ${others.map(app => `<a class="nav-item mytko-apps__item" href="${escapeHtml(app.url)}" rel="noopener" title="${escapeHtml(app.name)}" aria-label="${escapeHtml(app.name)}">${icon(app.icon)}<span>${escapeHtml(app.name)}</span></a>`).join("")}
    </nav>`;
}

// The same links as a Settings / Profile block (0.11.2): an icon and a heading like the other blocks, no separator —
// for an app whose phone has no "more" sheet (Fitness). "" when there is no other app.
export function appsBlock({ current = appInfo().id, apps = MYTKO_APPS } = {}) {
  const others = otherApps(current, apps);
  if (!others.length) return "";
  return `<section class="settings-block">
        <h2 class="settings-block__title">${icon("layers")}${escapeHtml(t("apps.title"))}</h2>
        <nav class="mytko-apps mytko-apps--block" aria-label="${escapeHtml(t("apps.title"))}">
          ${others.map(app => `<a class="nav-item mytko-apps__item" href="${escapeHtml(app.url)}" rel="noopener" aria-label="${escapeHtml(app.name)}">${icon(app.icon)}<span>${escapeHtml(app.name)}</span></a>`).join("")}
        </nav>
      </section>`;
}

// views: [[name, view], …] in the main list; foot: [name, view] above the account (the settings / profile view).
// avatar: HTML of the account's badge (default: initials on lime). apps (0.9.0): true, or appLinks' options — the
// other Mytko apps under the views (default: none, as before). mark (0.40.0): the calm look's sidebar, the Mytko mark with
// the app's name and the theme's button, then one panel with the rest.
export function sidebar({ views, foot, active, collapsed = false, user, avatar = null, apps = null, mark = false }) {
  const app = appInfo();
  return `<aside class="sidebar" aria-label="${escapeHtml(t("nav.main"))}">
    <div class="sidebar__brand">
      ${mark ? `${brand()}${themeButton()}` : `<img src="${LOGO}" alt="" width="44" height="44">
      <span><strong>Mytko</strong><small>${escapeHtml(app.short)}</small></span>`}
      <button type="button" class="icon-btn sidebar__collapse" data-collapse aria-label="${escapeHtml(t(collapsed ? "nav.expand" : "nav.collapse"))}"
        aria-pressed="${collapsed}">${icon("sidebar")}</button>
    </div>
    ${mark ? `<div class="sidebar__panel">` : ""}<nav class="sidebar__nav">${views.map(([name, view]) => navItem(name, view, active)).join("")}</nav>
    ${apps ? appLinks(apps === true ? {} : apps) : ""}
    <div class="sidebar__foot">
      ${foot ? navItem(foot[0], foot[1], active) : ""}
      <div class="profile">
        ${avatar ?? initialsAvatar(user)}
        <span class="profile__text"><strong>${escapeHtml(user.name)}</strong><small>${escapeHtml(t(`role.${user.role}`))}</small></span>
        <button type="button" class="icon-btn" data-logout aria-label="${escapeHtml(t("nav.logout"))}" title="${escapeHtml(t("nav.logout"))}">${icon("logout")}</button>
      </div>
    </div>${mark ? "</div>" : ""}
  </aside>`;
}

export function tabItem(name, view, active, iconSize = 24) {
  const on = name === active;
  return `<button type="button" class="tabbar__item${on ? " is-active" : ""}" data-view="${name}"${on ? ' aria-current="page"' : ""}>
      ${icon(view.icon, iconSize)}<span>${escapeHtml(t(view.label))}</span></button>`;
}

// The phone tab bar: items [[name, view], …]. add: { label, after } puts the big "+" (data-add) after that many items;
// more: { active } ends the bar with "more" (data-more; openMore() shows the rest).
export function tabBar({ items, active, iconSize = 24, add = null, more = null }) {
  const tabs = items.map(([name, view]) => tabItem(name, view, active, iconSize));
  if (add) tabs.splice(add.after, 0, `<button type="button" class="tabbar__add" data-add aria-label="${escapeHtml(add.label)}">${icon("plus", 28)}</button>`);
  if (more) tabs.push(`<button type="button" class="tabbar__item${more.active ? " is-active" : ""}" data-more aria-haspopup="dialog">${icon("more", iconSize)}<span>${escapeHtml(t("nav.more"))}</span></button>`);
  return `<nav class="tabbar" aria-label="${escapeHtml(t("nav.main"))}">${tabs.join("")}</nav>`;
}

// The phone's "more" sheet: the views that do not fit the tab bar, then signing out. apps (0.9.0): as in sidebar().
export function openMore({ views, active, onPick, onLogout, apps = null }) {
  const element = dialog("dialog--sheet", `<div class="dialog__body">
    ${dialogHead(t("nav.more"))}
    <nav class="sheet-nav" aria-label="${escapeHtml(t("nav.more"))}">
      ${views.map(([name, view]) => `<button type="button" class="nav-item${name === active ? " is-active" : ""}" data-view="${name}"${name === active ? ' aria-current="page"' : ""}>
        ${icon(view.icon)}<span>${escapeHtml(t(view.label))}</span></button>`).join("")}
      <button type="button" class="nav-item nav-item--danger" data-logout>${icon("logout")}<span>${escapeHtml(t("nav.logout"))}</span></button>
    </nav>
    ${apps ? appLinks(apps === true ? {} : apps) : ""}
  </div>`);
  element.addEventListener("click", event => {
    const view = event.target.closest("[data-view]")?.dataset.view;
    if (view) { element.close(); onPick(view); }
    if (event.target.closest("[data-logout]")) { element.close(); onLogout(); }
  });
  return element;
}

// ---- settings.js ------------------------------------------------------------------------------------------------------

// The blocks of the Settings / Profile view that every Mytko app has: the account (how it signed in, a member's own
// password, logging out), the interface language (kept on the account) and the interface size (kept on this device).
// The app's click handling: data-password (accounts.js openPassword), data-logout; change events on name="lang"
// (PATCH /api/me, then useLang) and name="scale" (ui-scale.js saveScale).

const CODES = { uk: "УКР", pl: "PL" };

// The language radio cards; row: side by side (forms).
export function languageOptions(name, selected = LANG, { row = false } = {}) {
  return `<div class="scale-options${row ? " scale-options--row" : ""}" role="radiogroup" aria-label="${escapeHtml(t("settings.language"))}">${Object.entries(LANGUAGES).map(([value, label]) =>
    `<label class="check" lang="${value}"><input type="radio" name="${name}" value="${value}"${value === selected ? " checked" : ""}>${label}<span class="scale-options__code">${CODES[value]}</span></label>`).join("")}</div>`;
}

// method: how this session signed in ("password" or "mytko"). avatar: the account's badge HTML (default: initials);
// buttons: the app's own buttons, before "change password" / "log out".
export function accountBlock(user, method = "password", { avatar = null, buttons = "" } = {}) {
  return `<section class="settings-block">
        <h2 class="settings-block__title">${icon("user")}${escapeHtml(t("settings.account"))}</h2>
        <div class="account">
          ${avatar ?? initialsAvatar(user, "avatar--lime avatar--lg")}
          <div class="account__text"><strong>${escapeHtml(user.name)}</strong>
            <span>${escapeHtml(t("settings.login"))}: <b>${escapeHtml(user.login)}</b></span></div>
          <span class="chip chip--role">${escapeHtml(t(`role.${user.role}`))}</span>
        </div>
        <p class="settings-block__note">${escapeHtml(t(`settings.method.${method === "mytko" ? "mytko" : "password"}`))}${user.role === "admin" ? ` · ${escapeHtml(t("settings.adminPassword"))}` : ""}</p>
        <div class="settings-block__buttons">
          ${buttons}${user.role === "admin" ? "" : `<button type="button" class="btn btn--ghost" data-password>${icon("key")}<span>${escapeHtml(t("settings.changePassword"))}</span></button>`}
          <button type="button" class="btn btn--ghost" data-logout>${icon("logout")}<span>${escapeHtml(t("settings.logout"))}</span></button>
        </div>
      </section>`;
}

export function languageBlock() {
  return `<section class="settings-block">
        <h2 class="settings-block__title">${icon("globe")}${escapeHtml(t("settings.language"))}</h2>
        <p class="settings-block__note">${escapeHtml(t("settings.languageHint"))}</p>
        ${languageOptions("lang")}
      </section>`;
}

export function scaleBlock() {
  const scale = savedScale();
  const label = value => (value === "auto" ? t(globalThis.document?.documentElement?.dataset?.look === "calm" ? "settings.scale.autoCalm" : "settings.scale.auto") : `${Math.round(Number(value) * 100)}%`);
  return `<section class="settings-block">
        <h2 class="settings-block__title">${icon("sliders")}${escapeHtml(t("settings.scale"))}</h2>
        <p class="settings-block__note">${escapeHtml(t("settings.scaleHint"))}</p>
        <div class="scale-options" role="radiogroup" aria-label="${escapeHtml(t("settings.scale"))}">${SCALES.map(value =>
          `<label class="check"><input type="radio" name="scale" value="${value}"${value === scale ? " checked" : ""}>${escapeHtml(label(value))}</label>`).join("")}</div>
      </section>`;
}

// The theme (0.40.0; theme.js does the change event): the device's, light or dark, kept on this device.
export function themeBlock() {
  const chosen = globalThis.mytkoTheme?.choice() ?? "system";
  return `<section class="settings-block">
        <h2 class="settings-block__title">${icon("sun")}${escapeHtml(t("settings.theme"))}</h2>
        <p class="settings-block__note">${escapeHtml(t("settings.themeHint"))}</p>
        <div class="scale-options" role="radiogroup" aria-label="${escapeHtml(t("settings.theme"))}">${["system", "light", "dark"].map(value =>
          `<label class="check"><input type="radio" name="theme" value="${value}"${value === chosen ? " checked" : ""}>${escapeHtml(t(`settings.theme.${value}`))}</label>`).join("")}</div>
      </section>`;
}
