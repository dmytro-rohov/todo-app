// Types of texts.js for apps in TypeScript (Mytko Workflow takes the kit's Polish words, e.g. push.*). A plural value
// is an object keyed by Intl.PluralRules categories.
export type KitText = string | Record<string, string>;
export const uk: Record<string, KitText>;
export const pl: Record<string, KitText>;
/** English for the components with lang: "en" only: the e-mail code login (with its Google button), the file field, the pick
 * list, the picture editor, the rich text field and the code field. */
export const en: Record<string, KitText>;
