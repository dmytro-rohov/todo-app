// Mytko Kit: the loader (loader.js, 0.26.0).
export interface LoaderOptions {
  /** In the middle of the screen: a page's first load, before any content. */
  page?: boolean;
  /** Show the label under the circle (else it is for screen readers only). */
  text?: boolean;
  /** A quieter second line under the shown label (text: true). */
  hint?: string;
  /** A narrow panel: less height, the smaller circle. */
  compact?: boolean;
}
export type SpinnerSize = "" | "xs" | "lg";

export function loader(label: string, options?: LoaderOptions): HTMLDivElement;
export function loaderHtml(label: string, options?: LoaderOptions): string;
export function spinner(size?: SpinnerSize): HTMLSpanElement;
export function spinnerHtml(size?: SpinnerSize): string;
