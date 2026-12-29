// Types of dropdown.js (the drop-down list, 0.25.0) for apps in TypeScript.

export type DropdownMove = "next" | "previous" | "first" | "last" | "pageDown" | "pageUp";

/** One row of the list: an option of the select. */
export interface DropdownItem {
  /** The option's index in select.options. */
  index: number;
  value: string;
  label: string;
  disabled: boolean;
  /** Its <optgroup> (the same object for the rows of one group), or null. */
  group: { label: string } | null;
}

export interface DropdownOptions {
  /** More attributes of the select kept in step on the field (e.g. an app's data-key for its focus restore). */
  mirror?: string[];
}

export interface Dropdown {
  /** The field (role="combobox") right after the select. */
  readonly trigger: HTMLElement;
  /** The list (role="listbox") right after the field. */
  readonly list: HTMLElement;
  readonly select: HTMLSelectElement;
  readonly isOpen: boolean;
  open(): void;
  close(): void;
  /** The field again as the select is (after option.selected = …, or a select moved by hand). */
  refresh(): void;
  /** The select as it was before, without the field. */
  destroy(): void;
}

/** The kit's field for one select (the same one on a second call). The select must have a parent. */
export function dropdown(select: HTMLSelectElement, options?: DropdownOptions): Dropdown;
/** Every drop-down select in root; observe: true for those added later too. */
export function enhanceSelects(root?: Document | Element, options?: DropdownOptions & { observe?: boolean }): { disconnect(): void };
/** The field of a select the kit already drew, or null. */
export function dropdownOf(select: HTMLSelectElement): Dropdown | null;
/** A select drawn as a drop-down: not multiple, not size > 1, not data-native. */
export function isDropdown(select: Element | null | undefined): boolean;
export function dropdownItems(select: { options: ArrayLike<unknown> }): DropdownItem[];
export function moveIndex(items: DropdownItem[], from: number, move: DropdownMove): number;
export function matchIndex(items: DropdownItem[], from: number, typed: string): number;
export function placeList(
  anchor: { top: number; bottom: number; left: number },
  list: { width: number; height: number },
  view: { width: number; height: number },
  options?: { gap?: number; margin?: number }
): { side: "below" | "above"; top: number; left: number; height: number };
export function dropdownMarkup(options: { id: string; items: DropdownItem[]; selected?: number; active?: number }): string;
