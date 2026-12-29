// Settings: everything about the account and this device in one view, as in the other Mytko apps: the account, the
// accounts and AI (the owner), notifications, the theme, the language and the interface size. The blocks are the Mytko
// Kit's (shell.js, push.js; theme.js handles the theme itself). Drawn once when opened: refreshSettings() renews only the
// account and the owner's blocks (the state of Workflow), so the switches keep their state while the tasks reload in the background.
import { escapeHtml } from "../../vendor/mytko-kit/js/core.js";
import { icon } from "../../vendor/mytko-kit/js/icons.js";
import { mountPushBlock, pushBlock } from "../../vendor/mytko-kit/js/push.js";
import { languageOptions, scaleBlock, themeBlock } from "../../vendor/mytko-kit/js/shell.js";
import { saveScale } from "../../vendor/mytko-kit/js/ui.js";
import { LANG, setLang } from "../i18n.js";
import { isMember, me, store } from "./app.js";
import { avatarHtml } from "./avatar.js";

const title = (iconName, text) => `<h2 class="settings-block__title">${icon(iconName)}${text}</h2>`;

function accountHtml() {
  const person = me();
  const mytko = store.session?.method === "mytko";
  return `${title("user", "Konto")}
    <div class="account">
      <button type="button" class="avatar-edit" data-action="avatar" aria-label="Zdjęcie profilowe" title="Zdjęcie profilowe">${avatarHtml(person, "avatar--lime avatar--lg")}<span class="avatar-edit__badge" aria-hidden="true">${icon("camera", 12)}</span></button>
      <div class="account__text"><strong>${escapeHtml(person.name)}</strong><span>Login: <b translate="no">${escapeHtml(store.session?.login || "")}</b></span></div>
      <span class="chip chip--role">${isMember() ? "Członek" : "Administrator"}</span>
    </div>
    <p class="settings-block__note">${mytko ? "Zalogowano kontem Mytko." : "Zalogowano loginem i hasłem."}</p>
    <div class="settings-block__buttons">
      <button type="button" class="btn btn--ghost" data-action="avatar">${icon("camera")}<span>Zmień zdjęcie</span></button>
      ${isMember() ? `<button type="button" class="btn btn--ghost" data-action="password">${icon("key")}<span>Zmień hasło</span></button>` : ""}
      <button type="button" class="btn btn--ghost" data-action="logout">${icon("logout")}<span>Wyloguj</span></button>
    </div>`;
}

// The owner's: the accounts and "AI i Workflow" open as dialogs, each with a line that says what is there.
function ownerHtml() {
  const workflow = store.settings?.workflow;
  const state = !workflow?.configured ? ["off", "Workflow: nie skonfigurowane"] : !workflow.enabled ? ["off", "Workflow: wyłączone"]
    : workflow.active ? ["ok", "Workflow: aktywne"] : ["idle", "Workflow: brak kontaktu"];
  return `<section class="settings-block">
      ${title("users", "Konta")}
      <p class="settings-block__note">Osoby, które mają własne konto w Tasks: ich hasła, blokada i nowe konta.</p>
      <div class="settings-block__buttons"><button type="button" class="btn btn--ghost" data-action="accounts">${icon("users")}<span>Zarządzaj kontami</span></button></div>
    </section>
    <section class="settings-block">
      <div class="settings-block__head">${title("sparkles", "AI i Workflow")}<span class="status-pill status-pill--${state[0]}"><i></i>${state[1]}</span></div>
      <p class="settings-block__note">Połączenie z Mytko Workflow, AI i to, jak zadania programistyczne tam trafiają.</p>
      <div class="settings-block__buttons"><button type="button" class="btn btn--ghost" data-action="ai-settings">${icon("sliders")}<span>Otwórz ustawienia AI</span></button></div>
    </section>`;
}

export function renderSettings() {
  return `<div class="settings">
    <section class="settings-block" data-settings-account>${accountHtml()}</section>
    ${isMember() ? "" : `<div class="settings" data-settings-owner>${ownerHtml()}</div>`}
    ${pushBlock()}
    ${themeBlock()}
    <section class="settings-block">
      ${title("globe", "Język")}
      <p class="settings-block__note">Ustawienie tego urządzenia.</p>
      ${languageOptions("lang", LANG)}
    </section>
    ${scaleBlock()}
  </div>`;
}

export function afterSettingsRender(view) {
  mountPushBlock(view.querySelector("[data-push-block]"));
}

export function refreshSettings(view) {
  view.querySelector("[data-settings-account]").innerHTML = accountHtml();
  const owner = view.querySelector("[data-settings-owner]");
  if (owner) owner.innerHTML = ownerHtml();
}

export function bindSettings(root) {
  root.addEventListener("change", event => {
    if (!event.target.closest(".settings")) return;
    if (event.target.name === "lang" && event.target.value !== LANG) setLang(event.target.value);
    if (event.target.name === "scale") saveScale(event.target.value);
  });
}
