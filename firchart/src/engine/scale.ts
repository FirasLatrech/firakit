/* From values to pixels, with round numbers on the axis. */
export interface Scale {
  lo: number;
  hi: number;
  ticks: number[];
}

/** About `want` round numbers from lo to hi: steps of 1, 2 or 5, and 25 once that is a whole number. */
export function ticks(lo: number, hi: number, want: number): number[] {
  const rough = (hi - lo) / Math.max(1, want);
  if (!(rough > 0) || !Number.isFinite(rough)) return [lo];
  const power = 10 ** Math.floor(Math.log10(rough) + 1e-9);
  const step = [1, 2, ...(power >= 10 ? [2.5] : []), 5, 10].find((m) => m * power >= rough * 0.999)! * power;
  const digits = Math.min(100, Math.max(0, -Math.floor(Math.log10(step) + 1e-9)));
  const out: number[] = [];
  // counted in whole steps, so 0.1 + 0.2 never shows up as 0.30000000000000004
  for (let i = Math.ceil(lo / step - 1e-6); i <= Math.floor(hi / step + 1e-6); i++) out.push(Number((i * step).toFixed(digits)) || 0);
  return out;
}

/** An axis that covers the values and ends on round numbers, except where `min` or `max` fixes an end. */
export function scale(values: Iterable<number>, want: number, o: { zero?: boolean; min?: number; max?: number } = {}): Scale {
  let [lo, hi] = [Infinity, -Infinity];
  for (const v of values) [lo, hi] = [Math.min(lo, v), Math.max(hi, v)];
  if (lo > hi) [lo, hi] = [0, 1];
  if (o.zero) [lo, hi] = [Math.min(lo, 0), Math.max(hi, 0)];
  if (lo === hi) [lo, hi] = lo === 0 ? [0, 1] : [lo - Math.abs(lo) / 10, hi + Math.abs(hi) / 10];
  lo = o.min ?? lo;
  hi = o.max ?? hi;
  if (lo >= hi) [lo, hi] = o.max !== undefined && o.min === undefined ? [hi - 1, hi] : [lo, lo + 1];
  let inside = ticks(lo, hi, want);
  for (let more = want * 2; inside.length < 2 && more <= want * 8; more *= 2) inside = ticks(lo, hi, more); // one number is not an axis
  const step = inside.length > 1 ? inside[1] - inside[0] : 0;
  if (step && o.min === undefined) lo = Math.floor(lo / step + 1e-6) * step;
  if (step && o.max === undefined) hi = Math.ceil(hi / step - 1e-6) * step;
  return { lo, hi, ticks: ticks(lo, hi, step ? (hi - lo) / step : want) };
}

/** Where a value sits between two pixels. Values past a fixed end stop at the edge. */
export const place = (s: Scale, from: number, to: number) => (value: number) =>
  from + Math.min(1, Math.max(0, (value - s.lo) / (s.hi - s.lo))) * (to - from);
