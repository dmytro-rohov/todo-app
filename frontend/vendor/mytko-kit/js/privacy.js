// The privacy policy of Mytko Factory and mytko.dev as HTML (0.22.0), from the text in locales/privacy.js. No DOM:
// runs in the page, on an app's server and in Node (tools/build-privacy.mjs, the tests). The HTML comes from legal.js
// (0.24.0: one renderer for the policy and the terms of service).
//
//   privacyHtml({ lang: "pl" })                          // <article class="privacy" lang="pl">…</article>
//   privacyHtml({ lang: "en", flags: { ga4: true }, level: 2 })
//   privacyHtml({ lang: "pl", version: "1.0" })          // a published version from the archive (PRIVACY_VERSIONS)
//   privacyDocument({ lang: "uk", stylesheet: "/privacy.css", alternates: { pl: "/polityka-prywatnosci", … } })
//
// Every word of the text is escaped; no style attributes, scripts or event handlers, so a page with a CSP without
// unsafe-inline shows it as it is. Links only to https:, mailto: and tel:; one outside mytko.dev gets
// rel="external noopener noreferrer". The parts with a flag (payments, mytkoDevForm, ga4) are left out unless the app
// turns the flag on (the defaults are PRIVACY.flags). Styles: kit.privacy (Sass) or styles/dist/privacy.css.
import { PRIVACY } from "../locales/privacy.js";
import { PRIVACY_1_0 } from "../locales/privacy-1.0.js";
import { PRIVACY_1_1 } from "../locales/privacy-1.1.js";
import { PRIVACY_1_2 } from "../locales/privacy-1.2.js";
import { PRIVACY_1_3 } from "../locales/privacy-1.3.js";
import { PRIVACY_1_4 } from "../locales/privacy-1.4.js";
import { PRIVACY_1_5 } from "../locales/privacy-1.5.js";
import { PRIVACY_1_6 } from "../locales/privacy-1.6.js";
import { legalDate, legalDocument, legalFlags, legalVersion, renderLegal } from "./legal.js";

export { PRIVACY };
export const PRIVACY_VERSION = PRIVACY.version;
export const PRIVACY_LANGS = Object.freeze(Object.keys(PRIVACY.langs));
export const PRIVACY_FLAGS = Object.freeze(Object.keys(PRIVACY.flags));
/** 0.24.0: every published version (and the current one) by its number, for a fixed address such as /polityka-prywatnosci/1.0. */
export const PRIVACY_VERSIONS = Object.freeze({
  [PRIVACY_1_0.version]: PRIVACY_1_0,
  [PRIVACY_1_1.version]: PRIVACY_1_1, // 0.27.0
  [PRIVACY_1_2.version]: PRIVACY_1_2, // 0.29.0
  [PRIVACY_1_3.version]: PRIVACY_1_3, // 0.30.0
  [PRIVACY_1_4.version]: PRIVACY_1_4, // 0.31.0
  [PRIVACY_1_5.version]: PRIVACY_1_5, // 0.35.0
  [PRIVACY_1_6.version]: PRIVACY_1_6, // 0.37.0
  [PRIVACY.version]: PRIVACY
});

/** The flags in effect: each of the policy's flags, from `flags` when given there (true only for true), else its default. */
export function privacyFlags(flags = {}, policy = PRIVACY) {
  return legalFlags(flags, policy);
}

/** "2026-12-05" in the language's words: "5 grudnia 2026", "5 грудня 2026 р.", "5 December 2026". */
export function privacyDate(day, lang = "pl") {
  return legalDate(day, lang, "privacy");
}

/** The policy as one <article class="privacy">: h{level} title, h{level+1} sections, h{level+2} their parts. */
export function privacyHtml({ lang = "pl", flags, level = 1, version } = {}) {
  return renderPrivacy(privacyVersion(version), { lang, flags, level });
}

/** The text of one version ("1.0", …; the current one by default); an unknown one throws a RangeError. */
export function privacyVersion(version) {
  return legalVersion(PRIVACY_VERSIONS, version, PRIVACY_VERSION, "privacy");
}

/** The same for another text of the same shape (the tests; an app's own policy). */
export function renderPrivacy(policy, { lang = "pl", flags, level = 1 } = {}) {
  return renderLegal(policy, "privacy", { lang, flags, level });
}

/**
 * A whole page (the static pages of tools/build-privacy.mjs, or an app's own build): the policy in <main>, the
 * stylesheet linked (no inline styles), <title> "<title> | <site>". alternates: { pl, uk, en } addresses of the
 * policy in each language: <link rel="alternate" hreflang> and links to switch the language. version: an archived
 * version; pdf: a page to print into a PDF (no language links).
 */
export function privacyDocument({ lang = "pl", flags, level = 1, stylesheet = "privacy.css", alternates = null, site = "Mytko", version, policy = privacyVersion(version), pdf = false } = {}) {
  return legalDocument(policy, "privacy", { lang, flags, level, stylesheet, alternates, site, pdf });
}
