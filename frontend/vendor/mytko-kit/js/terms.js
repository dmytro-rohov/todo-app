// The terms of service of Mytko Factory as HTML (0.24.0), from the text in locales/terms.js (generated from the owner's
// REGULAMIN-*.md by tools/legal-from-md.mjs). The same renderer as the privacy policy (legal.js), so the same HTML and
// the same rules: no DOM, everything escaped, no style attributes, scripts or handlers (CSP without unsafe-inline),
// links only to https:, mailto: and tel:. Styles: kit.terms (Sass) or styles/dist/terms.css (the policy's look).
//
//   termsHtml({ lang: "pl" })                  // <article class="terms" lang="pl">…</article>, sections #terms-<id>
//   termsHtml({ lang: "en", level: 2 })        // title h2, sections h3, their parts h4
//   termsHtml({ lang: "pl", version: "1.0" })  // a version from the archive (TERMS_VERSIONS): /regulamin/1.0
//   termsDocument({ lang: "uk", stylesheet: "/terms.css", alternates: { pl: "/regulamin", uk: "/uk/rehlament", en: "/en/terms" } })
//   termsDocument({ lang: "pl", stylesheet: "https://factory.mytko.dev/terms.css", pdf: true })   // a page to print to PDF
//
// Fixed anchors besides #terms-<id>: #zwroty (§ 9), #umowa-powierzenia (annex 1), #wzor-odstapienia (annex 2).
import { TERMS } from "../locales/terms.js";
import { TERMS_1_0 } from "../locales/terms-1.0.js";
import { TERMS_1_1 } from "../locales/terms-1.1.js";
import { TERMS_1_2 } from "../locales/terms-1.2.js";
import { legalDocument, legalVersion, renderLegal } from "./legal.js";

export { TERMS };
export const TERMS_VERSION = TERMS.version;
export const TERMS_LANGS = Object.freeze(Object.keys(TERMS.langs));
/** Every published version (and the current one) by its number, for a fixed address such as /regulamin/1.0. */
export const TERMS_VERSIONS = Object.freeze({
  [TERMS_1_0.version]: TERMS_1_0, // 0.29.0
  [TERMS_1_1.version]: TERMS_1_1, // 0.30.0
  [TERMS_1_2.version]: TERMS_1_2, // 0.31.0
  [TERMS.version]: TERMS
});

/** The terms as one <article class="terms">: h{level} title, h{level+1} sections (§ and annexes), h{level+2} their parts. */
export function termsHtml({ lang = "pl", level = 1, version } = {}) {
  return renderTerms(termsVersion(version), { lang, level });
}

/** The text of one version ("1.0", …; the current one by default); an unknown one throws a RangeError. */
export function termsVersion(version) {
  return legalVersion(TERMS_VERSIONS, version, TERMS_VERSION, "terms");
}

/** The same for another text of the same shape (the tests). */
export function renderTerms(terms, { lang = "pl", level = 1 } = {}) {
  return renderLegal(terms, "terms", { lang, level });
}

/**
 * A whole page (the static pages of tools/build-terms.mjs, or an app's own build): the terms in <main>, the stylesheet
 * linked, <title> "<title> | <site>". alternates: { pl, uk, en } addresses of the terms in each language:
 * <link rel="alternate" hreflang> and links to switch the language. pdf: a page to print into a PDF (the copy a client
 * gets with the contract: no language links, body.terms-page--pdf).
 */
export function termsDocument({ lang = "pl", level = 1, stylesheet = "terms.css", alternates = null, site = "Mytko", version, terms = termsVersion(version), pdf = false } = {}) {
  return legalDocument(terms, "terms", { lang, level, stylesheet, alternates, site, pdf });
}
