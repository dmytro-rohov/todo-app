// Types for backend/recurrence.js (0.17.0): repeating dates every N weeks, months or years from a first date.
export type RecurrenceUnit = "week" | "month" | "year";
export interface Recurrence {
  unit: RecurrenceUnit;
  /** 1 by default; at most RECURRENCE_UNITS[unit].max (52 weeks, 24 months, 10 years) */
  every?: number;
  /** "YYYY-MM-DD", the first date */
  firstOn: string;
  /** months and years: the day of the month to keep (firstOn's by default) */
  day?: number | null;
}
export const RECURRENCE_UNITS: Readonly<Record<RecurrenceUnit, { max: number }>>;
export function parseRecurrence(rule: unknown): Readonly<Required<Omit<Recurrence, "day">> & { day?: number }> | null;
/** Dates from `from` to `to` (inclusive), never before firstOn, at most `limit` (1000 by default). */
export function recurrenceDates(rule: Recurrence, from: string, to: string, options?: { limit?: number }): string[];
/** The first date on or after `day`, or null. */
export function nextRecurrence(rule: Recurrence, day: string): string | null;
/** The average amount a month (rounded), or null for a rule that is not valid. */
export function recurrencePerMonth(rule: Recurrence, amount: number): number | null;
