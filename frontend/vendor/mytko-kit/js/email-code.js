// Signing in with a code from the e-mail (0.14.0, backend/email-code.js): the kit's <dialog> (a bottom sheet on phones)
// with two steps — the address (prefilled, editable), then the code (one field, paste-friendly, sent by itself once
// complete) with a new code after a countdown.
//
//   emailCodeLogin({ email, ...emailCodeApi(), onDone })                    an app with the kit's router (Express)
//   emailCodeLogin({ email, request, verify, onDone, lang: "en" })          an app with its own server (Website Factory)
//
// request(email, { lang }) and verify(email, code) resolve with the server's answer — the core's { ok, error,
// retryAfterMs, attemptsLeft } — whatever its HTTP status, or reject when the call failed (its message is shown; the
// kit's ApiError carries the answer as data). onDone(answer) gets verify's answer once the code is right.
// Texts: the kit's i18n (the app's language, its own words over the kit's); or lang ("uk" | "pl" | "en") for this
// dialog alone — English is there for the e-mail code only, for an app outside the kit's two languages — with `texts`
// ({ key: words }) over the kit's.
//
// Other ways in (0.16.0): alternatives [{ id, label, logo, onSelect }] are buttons over the e-mail form, then the
// divider "or with an e-mail code". logo: "google" (the kit's Google mark and Google's button colours) or an <svg>
// string from the app's code. onSelect({ close, error, busy, signal }) runs in the click (a popup may open there):
// close() closes the dialog, error(text) shows text in the dialog's error box (error() hides it), busy(true | false)
// disables the buttons, signal aborts when the dialog closes (e.g. to cancel oauthPopup).
import { LANG, componentTexts, escapeHtml } from "./core.js";
import { dialog } from "./ui.js";
import { icon } from "./icons.js";
import { request as kitRequest } from "./http.js";

const RESEND_MS = 60 * 1000;
// a loose check before asking the server (it decides: backend/email-code.js normalizeEmail)
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ERRORS = {
  "invalid-email": "emailCode.error.invalidEmail",
  "too-soon": "emailCode.error.tooSoon",
  "rate-limited": "emailCode.error.rateLimited",
  "invalid-code": "emailCode.error.invalidCode",
  expired: "emailCode.error.expired",
  "too-many-attempts": "emailCode.error.tooManyAttempts"
};

// The kit's router (backend/routes/email-code.js) through the kit's request().
export function emailCodeApi({ base = "/api/auth/email-code", request = kitRequest } = {}) {
  return {
    request: (email, { lang } = {}) => request(`${base}/request`, { method: "POST", body: lang ? { email, lang } : { email } }),
    verify: (email, code) => request(`${base}/verify`, { method: "POST", body: { email, code } })
  };
}

// The words of the dialog: say(key, params) (core.js componentTexts).
export function emailCodeTexts(lang = null, own = {}) {
  return componentTexts(lang, own);
}

// What a person types or pastes ("123 456", "123-456", the line of the e-mail): its digits, at most `length`.
export function codeDigits(value, length = 6) {
  return String(value ?? "").replace(/\D/g, "").slice(0, length);
}

// A refusal of the server in words.
export function emailCodeError(answer, say = emailCodeTexts()) {
  const text = say(ERRORS[answer?.error] ?? "emailCode.error.failed");
  return answer?.error === "invalid-code" && Number.isInteger(answer.attemptsLeft) ? `${text} ${say("emailCode.attemptsLeft", { count: answer.attemptsLeft })}` : text;
}

// "0:42", "12:05": the wait before a new code.
export function waitText(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// Google's "G" (its sign-in branding: the four colours, never changed), 18 px (1.125rem) in a 48 × 48 box.
export const GOOGLE_LOGO = `<svg viewBox="0 0 48 48" width="1.125rem" height="1.125rem" aria-hidden="true" focusable="false">
  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
</svg>`;

// The buttons of the other ways in and the divider under them ("" without any): one full-width button each, the logo
// beside the label. The label is escaped; an <svg> logo is the app's own markup and goes in as it is.
export function alternativesMarkup(alternatives = [], say) {
  if (!alternatives.length) return "";
  const buttons = alternatives.map((alternative, index) => {
    const google = alternative.logo === "google";
    const logo = google ? GOOGLE_LOGO : typeof alternative.logo === "string" && /^\s*<svg[\s>]/i.test(alternative.logo) ? alternative.logo.trim() : "";
    const label = alternative.label ?? (google ? say("oauth.google") : alternative.id);
    const mark = logo ? `<span class="email-code__alt-logo" aria-hidden="true">${logo}</span>` : "";
    return `<button type="button" class="email-code__alt${google ? " email-code__alt--google" : ""}" data-alt="${index}">${mark}<span class="email-code__alt-label">${escapeHtml(label)}</span></button>`;
  });
  return `<div class="email-code__alts" data-alts>
    ${buttons.join("\n    ")}
  </div>
  <p class="email-code__or"><span>${escapeHtml(say("emailCode.or"))}</span></p>
  `;
}

let count = 0;

export function emailStep({ email = "", say, length = 6, id = "email-code", alternatives = [] }) {
  return `${alternativesMarkup(alternatives, say)}<form class="email-code__form" novalidate>
    <p class="email-code__lead">${escapeHtml(say("emailCode.lead", { length }))}</p>
    <label class="field"><span>${escapeHtml(say("emailCode.email"))}</span>
      <input type="email" name="email" value="${escapeHtml(email)}" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false"
        maxlength="254" required aria-describedby="${id}-error"></label>
    <p class="field-error" id="${id}-error" data-error role="alert" hidden></p>
    <div class="dialog__actions"><button type="submit" class="btn btn--primary">${escapeHtml(say("emailCode.send"))}</button></div>
  </form>`;
}

// notice: emailCode.sentTo | sentAgain | alreadySent
export function codeStep({ email, say, length = 6, notice = "emailCode.sentTo", id = "email-code" }) {
  return `<form class="email-code__form" novalidate>
    <p class="email-code__lead" id="${id}-sent">${escapeHtml(say(notice))} <strong>${escapeHtml(email)}</strong>
      <button type="button" class="email-code__link" data-change>${escapeHtml(say("emailCode.change"))}</button></p>
    <label class="field"><span>${escapeHtml(say("emailCode.code"))}</span>
      <input class="email-code__code" type="text" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" spellcheck="false"
        required aria-describedby="${id}-sent ${id}-error"></label>
    <p class="field-error" id="${id}-error" data-error role="alert" hidden></p>
    <p class="email-code__hint">${escapeHtml(say("emailCode.hint"))}</p>
    <div class="email-code__actions">
      <button type="button" class="email-code__link" data-resend>${escapeHtml(say("emailCode.resend"))}</button>
      <button type="submit" class="btn btn--primary">${escapeHtml(say("emailCode.verify"))}</button>
    </div>
  </form>`;
}

// Opens the dialog; returns it (closing it ends the flow without signing in). length: the digits of a code (the
// server's createEmailCodes length).
export function emailCodeLogin({ email = "", request, verify, onDone = () => {}, lang = null, texts = {}, length = 6, alternatives = [] } = {}) {
  if (typeof request !== "function" || typeof verify !== "function") throw new Error("emailCodeLogin needs request and verify");
  if (!Array.isArray(alternatives) || !alternatives.every(item => item && typeof item.id === "string" && typeof item.onSelect === "function")) {
    throw new Error("emailCodeLogin alternatives need { id, onSelect }");
  }
  const say = emailCodeTexts(lang, texts);
  const id = `email-code-${++count}`;
  const element = dialog("dialog--form dialog--narrow email-code", `<div class="dialog__body">
    <header class="dialog__head"><h2>${escapeHtml(say("emailCode.title"))}</h2>
      <button type="button" class="icon-btn" data-close aria-label="${escapeHtml(say("emailCode.close"))}">${icon("x")}</button></header>
    <div data-step></div>
    <p class="visually-hidden" role="status" aria-live="polite" data-status></p>
  </div>`);
  if (lang) element.lang = lang;
  const step = element.querySelector("[data-step]");
  const status = element.querySelector("[data-status]");
  let address = email;
  let resendAt = 0;
  let timer = null;

  // The server's answer, also from a refused call (the kit's ApiError has it as data); a failed call throws.
  const answerOf = async run => {
    try { return await run(); } catch (failure) {
      if (typeof failure?.data?.error === "string") return failure.data;
      throw failure;
    }
  };
  const failed = failure => (typeof failure?.message === "string" && failure.message) || say("emailCode.error.failed");

  // The form's error box and its field marked invalid while it shows.
  function problem(form, field) {
    const box = form.querySelector("[data-error]");
    return {
      show(message) { box.textContent = message; box.hidden = false; field.setAttribute("aria-invalid", "true"); },
      hide() { box.textContent = ""; box.hidden = true; field.removeAttribute("aria-invalid"); }
    };
  }

  // One call at a time: the submit button disabled and saying what happens, the form busy for screen readers.
  async function working(form, label, run) {
    const submit = form.querySelector("[type=submit]");
    if (submit.disabled) return;
    const idle = submit.textContent;
    submit.disabled = true;
    submit.textContent = label;
    form.setAttribute("aria-busy", "true");
    try { await run(); } finally {
      submit.disabled = false;
      submit.textContent = idle;
      form.removeAttribute("aria-busy");
    }
  }

  // The resend button of the code step: disabled with the time left, then offered.
  function tick() {
    const button = step.querySelector("[data-resend]");
    const left = resendAt - Date.now();
    if (button && !button.dataset.busy) {
      button.disabled = left > 0;
      button.textContent = left > 0 ? say("emailCode.resendIn", { time: waitText(left) }) : say("emailCode.resend");
    }
    if (left <= 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  }
  function wait(ms) {
    resendAt = Date.now() + (Number.isFinite(ms) ? ms : RESEND_MS);
    timer ??= setInterval(tick, 1000);
    tick();
  }
  element.addEventListener("close", () => clearInterval(timer));
  // the other ways in: busy while one runs (a popup), told when the dialog closes
  let altBusy = false;
  const closing = new AbortController();
  element.addEventListener("close", () => closing.abort());

  // The other ways in: each button calls its onSelect in the click (before any await, so a popup may open).
  function wireAlternatives() {
    const buttons = [...step.querySelectorAll("[data-alt]")];
    const box = step.querySelector("[data-error]");
    const busy = on => {
      altBusy = Boolean(on);
      for (const button of step.querySelectorAll("[data-alt]")) button.disabled = altBusy;
      const group = step.querySelector("[data-alts]");
      if (altBusy) group?.setAttribute("aria-busy", "true");
      else group?.removeAttribute("aria-busy");
    };
    const error = text => {
      const target = step.querySelector("[data-error]") ?? box;
      if (!target) return;
      target.textContent = text ? String(text) : "";
      target.hidden = !text;
    };
    const close = () => { if (element.open) element.close(); };
    for (const button of buttons) {
      button.disabled = altBusy;
      button.addEventListener("click", () => {
        if (button.disabled) return;
        error("");
        let run;
        try {
          run = alternatives[Number(button.dataset.alt)].onSelect({ close, error, busy, signal: closing.signal });
        } catch (failure) {
          busy(false);
          return error(failed(failure));
        }
        Promise.resolve(run).catch(failure => {
          busy(false);
          error(failed(failure));
        });
      });
    }
    if (altBusy) busy(true);
  }

  function showEmail() {
    step.innerHTML = emailStep({ email: address, say, length, id, alternatives });
    if (alternatives.length) wireAlternatives();
    const form = step.querySelector("form");
    const field = form.elements.email;
    const error = problem(form, field);
    form.addEventListener("submit", async event => {
      event.preventDefault();
      error.hide();
      const value = field.value.trim();
      if (!EMAIL.test(value)) {
        error.show(say("emailCode.error.invalidEmail"));
        return field.focus();
      }
      await working(form, say("emailCode.sending"), async () => {
        try {
          const answer = await answerOf(() => request(value, { lang: lang || LANG }));
          // too soon: a code sent a moment ago is still on its way, so the code step it is
          if (answer?.ok || answer?.error === "too-soon") {
            address = value;
            wait(answer.retryAfterMs);
            return showCode(answer.ok ? "emailCode.sentTo" : "emailCode.alreadySent");
          }
          error.show(emailCodeError(answer, say));
          field.focus();
        } catch (failure) {
          error.show(failed(failure));
        }
      });
    });
    field.focus();
  }

  function showCode(notice) {
    step.innerHTML = codeStep({ email: address, say, length, notice, id });
    const form = step.querySelector("form");
    const field = form.elements.code;
    const resend = form.querySelector("[data-resend]");
    const error = problem(form, field);
    tick();

    const check = () => working(form, say("emailCode.verifying"), async () => {
      error.hide();
      const code = codeDigits(field.value, length);
      if (code.length !== length) {
        error.show(say("emailCode.error.empty", { length }));
        return field.focus();
      }
      try {
        const answer = await answerOf(() => verify(address, code));
        if (answer?.ok) {
          element.close();
          return onDone(answer);
        }
        error.show(emailCodeError(answer, say));
        if (answer?.error === "expired" || answer?.error === "too-many-attempts") {
          // this code is gone: a new one may be asked for at once (the server says if it is too soon)
          field.value = "";
          resendAt = 0;
          tick();
          return resend.focus();
        }
        field.focus();
        field.select();
      } catch (failure) {
        error.show(failed(failure));
      }
    });

    // digits only, whatever was typed or pasted; the whole code sends itself
    field.addEventListener("input", () => {
      const digits = codeDigits(field.value, length);
      if (field.value !== digits) field.value = digits;
      if (digits.length === length) check();
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      check();
    });
    form.querySelector("[data-change]").addEventListener("click", showEmail);
    resend.addEventListener("click", async () => {
      if (resend.disabled) return;
      resend.disabled = true;
      resend.dataset.busy = "1";
      error.hide();
      try {
        const answer = await answerOf(() => request(address, { lang: lang || LANG }));
        if (answer?.ok) {
          field.value = "";
          field.focus();
          status.textContent = `${say("emailCode.sentAgain")} ${address}`;
        } else {
          error.show(emailCodeError(answer, say));
        }
        if (answer?.retryAfterMs) wait(answer.retryAfterMs);
      } catch (failure) {
        error.show(failed(failure));
      } finally {
        delete resend.dataset.busy;
        tick();
      }
    });

    status.textContent = `${say(notice)} ${address}`;
    field.focus();
  }

  showEmail();
  return element;
}
