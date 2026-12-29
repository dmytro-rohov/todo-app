// Exchange rates (0.18.0, first app: Mytko Finance "Majątek"): table A of the National Bank of Poland (NBP), the
// average rates of about 30 currencies against the złoty (EUR, USD, GBP, CHF, UAH, …), published every working day.
// Any two of them convert through the złoty (EUR -> UAH = the EUR rate / the UAH rate). No key is needed. A day's table
// never changes, so the app keeps what it fetched; a day without one (a weekend, a holiday, today before noon) takes
// the last table before it.
//
//   const table = await nbpRates("2026-11-21");          // { day, effectiveDate: "2026-11-20", rates: { PLN: 1, EUR: 4.4165, … } }
//   convertAmount(2000, "EUR", "PLN", table.rates);       // 8833 (20,00 EUR in grosze)
const NBP_API = "https://api.nbp.pl/api/exchangerates/tables/A";
const DAYS_BACK = 7;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const CODE = /^[A-Z]{3}$/;

const dayBefore = (day, days) => new Date(Date.parse(`${day}T00:00:00Z`) - days * 86400000).toISOString().slice(0, 10);

// The table for `day` ("YYYY-MM-DD"), or the last one before it (at most DAYS_BACK days back):
// { day, effectiveDate, rates: { PLN: 1, [code]: złoty for one unit } }. Null when NBP does not answer or answers
// something else (the app keeps the rates it has). timeoutMs is for the whole call, all the days it asks about
// (0.18.1; before, each request had its own).
async function nbpRates(day, { fetchImpl = fetch, apiBase = NBP_API, timeoutMs = 10000 } = {}) {
  if (typeof day !== "string" || !DATE.test(day) || Number.isNaN(Date.parse(`${day}T00:00:00Z`))) return null;
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    for (let back = 0; back <= DAYS_BACK; back += 1) {
      const response = await fetchImpl(`${apiBase}/${dayBefore(day, back)}/?format=json`, { headers: { accept: "application/json" }, signal });
      if (response.status === 404) continue; // no table that day
      if (!response.ok) return null;
      const table = (await response.json())?.[0];
      if (!table || !DATE.test(table.effectiveDate) || !Array.isArray(table.rates)) return null;
      const rates = { PLN: 1 };
      for (const rate of table.rates) {
        if (CODE.test(rate?.code) && Number.isFinite(rate.mid) && rate.mid > 0) rates[rate.code] = rate.mid;
      }
      return { day, effectiveDate: table.effectiveDate, rates };
    }
    return null;
  } catch {
    return null;
  }
}

// An amount in hundredths of a unit (grosze, cents, kopiyky) from one currency to another with the rates of one table
// (złoty for one unit, PLN: 1), in hundredths of the other, rounded; null when a rate is missing.
function convertAmount(amount, from, to, rates) {
  if (!Number.isFinite(amount) || !rates) return null;
  if (from === to) return Math.round(amount);
  const fromRate = rates[from];
  const toRate = rates[to];
  if (!(fromRate > 0) || !(toRate > 0)) return null;
  return Math.round((amount * fromRate) / toRate);
}

module.exports = { NBP_API, nbpRates, convertAmount };
