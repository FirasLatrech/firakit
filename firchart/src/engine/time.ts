/* Dates on an axis. Everything is read and written in UTC, so a server and a browser draw the same chart. */
const [SECOND, MINUTE, HOUR, DAY] = [1e3, 6e4, 36e5, 864e5];
type Unit = "second" | "minute" | "hour" | "day" | "month" | "year";
const STEPS: [Unit, number, number][] = [
  ...[1, 5, 15, 30].map((n): [Unit, number, number] => ["second", n, n * SECOND]),
  ...[1, 5, 15, 30].map((n): [Unit, number, number] => ["minute", n, n * MINUTE]),
  ...[1, 3, 6, 12].map((n): [Unit, number, number] => ["hour", n, n * HOUR]),
  ...[1, 2, 7, 14].map((n): [Unit, number, number] => ["day", n, n * DAY]),
  ...[1, 3, 6].map((n): [Unit, number, number] => ["month", n, n * 30.4 * DAY]),
  ...[1, 2, 5, 10, 25, 50, 100, 250, 500, 1000].map((n): [Unit, number, number] => ["year", n, n * 365 * DAY]),
];
const ISO = /^\d{4}-\d{2}(-\d{2}([T ]\d{2}:\d{2}.*)?)?$/;

/** Milliseconds for a Date or an ISO date such as "2026-01" or "2026-01-31T10:00"; anything else is not a date. */
export function toTime(value: unknown): number | undefined {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? undefined : value.getTime();
  if (typeof value !== "string" || !ISO.test(value)) return undefined;
  // a time without a zone would mean another moment on every computer
  const local = value.length > 10 && !/(Z|[+-]\d{2}:?\d{2})$/i.test(value.slice(16));
  const time = Date.parse(local ? `${value.replace(" ", "T")}Z` : value);
  return Number.isNaN(time) ? undefined : time;
}

function writer(locale: string, options: Intl.DateTimeFormatOptions) {
  const format = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
  return (time: number) => format.format(time);
}

/** Round moments from lo to hi, at most about `want`, and how to write them. */
export function timeTicks(lo: number, hi: number, want: number, locale: string): { at: number[]; write: (time: number) => string } {
  const [unit, count] = STEPS.find(([, , ms]) => (hi - lo) / ms <= want) ?? STEPS.at(-1)!;
  const at: number[] = [];
  if (unit === "month" || unit === "year") {
    const months = unit === "year" ? count * 12 : count;
    const start = new Date(lo);
    for (let m = Math.floor((start.getUTCFullYear() * 12 + start.getUTCMonth()) / months) * months; ; m += months) {
      const time = new Date(0).setUTCFullYear(Math.floor(m / 12), ((m % 12) + 12) % 12, 1);
      if (time > hi) break;
      if (time >= lo) at.push(time);
    }
  } else {
    const ms = count * { second: SECOND, minute: MINUTE, hour: HOUR, day: DAY }[unit];
    const shift = unit === "day" && count >= 7 ? 4 * DAY : 0; // weeks start on Monday, and day 0 was a Thursday
    for (let time = Math.ceil((lo - shift) / ms) * ms + shift; time <= hi; time += ms) at.push(time);
  }
  const day = writer(locale, { day: "numeric", month: "short" });
  const [year, month] = [writer(locale, { year: "numeric" }), writer(locale, { month: "short" })];
  const clock = writer(locale, { hour: "2-digit", minute: "2-digit", second: unit === "second" ? "2-digit" : undefined, hourCycle: "h23" });
  /** The first tick of a longer period names that period: ... Nov, Dec, 2026, Feb ... */
  const write = (time: number) => {
    if (unit === "year") return year(time);
    if (unit === "month") return new Date(time).getUTCMonth() === 0 ? year(time) : month(time);
    return unit === "day" || time % DAY === 0 ? day(time) : clock(time);
  };
  return { at, write };
}

/** Writes one moment in full, only as exactly as the whole list needs. */
export function dateWriter(times: number[], locale: string): (time: number) => string {
  const days = times.every((t) => t % DAY === 0);
  const months = days && times.every((t) => new Date(t).getUTCDate() === 1);
  if (months) return writer(locale, { month: "short", year: "numeric" });
  // several days of one year need no year each
  const oneYear = times.length > 1 && new Set(times.map((t) => new Date(t).getUTCFullYear())).size === 1;
  if (days) return writer(locale, { day: "numeric", month: "short", ...(!oneYear && { year: "numeric" }) });
  return writer(locale, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
}
