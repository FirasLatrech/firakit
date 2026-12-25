/* Sample numbers, and the sums the cards show. Every figure on a card is worked out from these. */

/** The same seed always gives the same numbers. Seed 0 leaves them as written. */
export function shaker(seed, salt) {
  let a = seed * 2654435761 + salt * 40503;
  return (value, spread = 0.3) => {
    if (!seed) return value;
    a = (Math.imul(a ^ (a >>> 15), 2246822519) + 0x6d2b79f5) >>> 0;
    const moved = value * (1 + (a / 4294967296 - 0.5) * 2 * spread);
    return Number.isInteger(value) ? Math.round(moved) : Math.round(moved * 10) / 10;
  };
}

export const sum = (list) => list.reduce((total, v) => total + v, 0);
/** The change from `before` to `now`, such as +12.4%. */
export const change = (now, before) => (before ? ((now - before) / Math.abs(before)) * 100 : 0);
export const signed = (n, digits = 1) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(digits)}%`;
export const whole = (n) => Math.round(n).toLocaleString("en");
export const money = (n, digits = 0) => `$${n.toLocaleString("en", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
export const short = (n) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

/** The value below which the share `q` of a histogram lies, reading evenly within each bin. */
export function quantile(counts, width, q) {
  const target = sum(counts) * q;
  let below = 0;
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] && below + counts[i] >= target) return (i + (target - below) / counts[i]) * width;
    below += counts[i];
  }
  return counts.length * width;
}

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const rows = (names, key, columns) => names.map((name, i) => ({ [key]: name, ...Object.fromEntries(Object.entries(columns).map(([c, v]) => [c, v[i]])) }));
