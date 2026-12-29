// Repeating dates (0.17.0, first app: Mytko Finance subscriptions): every N weeks, months or years from a first date.
// Pure date math on "YYYY-MM-DD" strings (calendar days, no time zone, nothing read from the clock). A monthly rule on
// the 31st falls on a shorter month's last day and comes back to the 31st after it; a yearly one on 29 February falls on
// the 28th in other years. A rule may keep its own day of the month (`day`) apart from its first date, e.g. a rule on
// the 31st that started in February.
//
//   const rule = parseRecurrence({ unit: "month", every: 1, firstOn: "2026-01-31" });
//   recurrenceDates(rule, "2026-02-01", "2026-04-30")  // ["2026-02-28", "2026-03-31", "2026-04-30"]
//   nextRecurrence(rule, "2026-05-01")                 // "2026-05-31"
//   recurrencePerMonth(rule, 4900)                     // 4900 (what it costs a month on average)
const RECURRENCE_UNITS = Object.freeze({ week: { max: 52 }, month: { max: 24 }, year: { max: 10 } });
const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MAX_DATES = 1000;
const DAY_MS = 86400000;
const WEEKS_A_YEAR = 365.2425 / 7;

const lastDay = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate(); // month 1-12
const format = (year, month, day) => `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

// "YYYY-MM-DD" of a real day (years 1970-9999) -> { year, month, day }, otherwise null.
function parseDate(text) {
  const match = typeof text === "string" && DATE.exec(text);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  if (year < 1970 || month < 1 || month > 12 || day < 1 || day > lastDay(year, month)) return null;
  return { year, month, day };
}

// { unit: week | month | year, every (1 by default, at most RECURRENCE_UNITS[unit].max), firstOn, day? (1-31, months
// and years only: the day of the month to keep, firstOn's by default) } -> the same rule, checked and frozen, or null.
function parseRecurrence(rule) {
  if (!rule || typeof rule !== "object") return null;
  const unit = RECURRENCE_UNITS[rule.unit] ? rule.unit : null;
  const every = rule.every === undefined ? 1 : rule.every;
  const first = parseDate(rule.firstOn);
  if (!unit || !first || !Number.isInteger(every) || every < 1 || every > RECURRENCE_UNITS[unit].max) return null;
  if (unit === "week") return Object.freeze({ unit, every, firstOn: rule.firstOn });
  const day = rule.day === undefined || rule.day === null ? first.day : rule.day;
  // the first date must be one of the rule's own (the 28th of February for a rule on the 31st, never the 15th)
  if (!Number.isInteger(day) || day < 1 || day > 31 || first.day !== Math.min(day, lastDay(first.year, first.month))) return null;
  return Object.freeze({ unit, every, firstOn: rule.firstOn, day });
}

// The k-th date (k = 0 is the first).
function nth(rule, first, k) {
  if (rule.unit === "week") {
    const time = Date.UTC(first.year, first.month - 1, first.day) + k * 7 * rule.every * DAY_MS;
    const date = new Date(time);
    return format(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
  }
  const months = first.year * 12 + (first.month - 1) + k * rule.every * (rule.unit === "year" ? 12 : 1);
  const year = Math.floor(months / 12);
  const month = (months % 12) + 1;
  return format(year, month, Math.min(rule.day, lastDay(year, month)));
}

// How many steps from the first date certainly do not reach `from` yet (a lower bound, so no date is skipped).
function stepsBefore(rule, first, from) {
  const start = parseDate(from);
  if (!start) return 0;
  if (rule.unit === "week") {
    const days = (Date.UTC(start.year, start.month - 1, start.day) - Date.UTC(first.year, first.month - 1, first.day)) / DAY_MS;
    return Math.max(0, Math.floor(days / (7 * rule.every)) - 1);
  }
  const months = (start.year - first.year) * 12 + (start.month - first.month);
  return Math.max(0, Math.floor(months / (rule.every * (rule.unit === "year" ? 12 : 1))) - 1);
}

// The rule's dates from `from` to `to` (both "YYYY-MM-DD" and inclusive), never before its first date; at most
// `limit` of them. A rule that is not valid has none.
function recurrenceDates(rule, from, to, { limit = MAX_DATES } = {}) {
  const checked = parseRecurrence(rule);
  if (!checked || !parseDate(from) || !parseDate(to) || from > to) return [];
  const first = parseDate(checked.firstOn);
  const dates = [];
  for (let k = stepsBefore(checked, first, from); dates.length < limit; k += 1) {
    const date = nth(checked, first, k);
    if (date > to || date > "9999-12-31") break;
    if (date >= from) dates.push(date);
  }
  return dates;
}

// The first date on or after `day`, or null.
function nextRecurrence(rule, day) {
  return recurrenceDates(rule, day, "9999-12-31", { limit: 1 })[0] ?? null;
}

// What the rule comes to a month on average (amount in whole units, e.g. grosze; rounded): a weekly one counts
// 365.2425 / 7 weeks a year, a yearly one a twelfth. Null for a rule that is not valid.
function recurrencePerMonth(rule, amount) {
  const checked = parseRecurrence(rule);
  if (!checked || !Number.isFinite(amount)) return null;
  const share = checked.unit === "week" ? WEEKS_A_YEAR / 12 : checked.unit === "month" ? 1 : 1 / 12;
  return Math.round((amount * share) / checked.every);
}

module.exports = { RECURRENCE_UNITS, parseRecurrence, recurrenceDates, nextRecurrence, recurrencePerMonth };
