// Types for backend/rates.js (0.18.0): NBP table A exchange rates and conversion through the złoty.
export const NBP_API: string;
export interface RatesTable {
  /** the day asked for, "YYYY-MM-DD" */
  day: string;
  /** the day of the table used (that day or the last working day before it) */
  effectiveDate: string;
  /** złoty for one unit of each currency; PLN: 1 */
  rates: Record<string, number>;
}
export function nbpRates(day: string, options?: { fetchImpl?: typeof fetch; apiBase?: string; timeoutMs?: number }): Promise<RatesTable | null>;
/** An amount in hundredths of a unit converted to another currency, rounded; null without a rate. */
export function convertAmount(amount: number, from: string, to: string, rates: Record<string, number> | null | undefined): number | null;
