// Mytko Kit: the Mytko animations (intro.js, 0.36.0). Importing the file registers <mytko-loader>.
export {};
declare global {
  /** Attributes: README.md, "Ekran startowy". `done()` plays the ending; the promise is kept when it is over. */
  interface MytkoLoaderElement extends HTMLElement { done(): Promise<void> }
  interface HTMLElementTagNameMap { "mytko-loader": MytkoLoaderElement }
}
