/* Sorting raw numbers into bins of equal, round width. */
import { ticks } from "./scale.js";

export interface Bin {
  from: number;
  to: number;
  count: number;
}

/** The value a share `q` of the way through a sorted list, between two values when it falls between them. */
export function quantile(sorted: number[], q: number): number {
  const place = (sorted.length - 1) * q;
  return sorted[Math.floor(place)] + (sorted[Math.ceil(place)] - sorted[Math.floor(place)]) * (place % 1);
}

/** How wide the data itself suggests a bin should be (Freedman and Diaconis, 1981), as a number of bins. */
function suggested(sorted: number[]): number {
  const at = (q: number) => quantile(sorted, q);
  const width = (2 * (at(0.75) - at(0.25))) / Math.cbrt(sorted.length);
  const range = sorted[sorted.length - 1] - sorted[0];
  return width > 0 ? Math.ceil(range / width) : Math.ceil(Math.log2(sorted.length) + 1);
}

/** Every value lands in exactly one bin: each holds `from` up to but not `to`, and the last holds its end too. */
export function bins(values: number[], want?: number): Bin[] {
  if (!values.length) return [];
  const sorted = [...values].sort((a, b) => a - b);
  const [lo, hi] = [sorted[0], sorted[sorted.length - 1]];
  if (lo === hi) return [{ from: lo, to: lo + 1, count: values.length }];
  const count = Math.min(200, Math.max(1, Math.round(want ?? suggested(sorted))));
  const inside = ticks(lo, hi, count);
  const step = inside.length > 1 ? inside[1] - inside[0] : hi - lo;
  const digits = Math.min(100, Math.max(0, 1 - Math.floor(Math.log10(step))));
  const edge = (i: number) => Number((i * step).toFixed(digits));
  const first = Math.floor(lo / step + 1e-9);
  const last = Math.max(first + 1, Math.ceil(hi / step - 1e-9));
  const out = Array.from({ length: last - first }, (_, i) => ({ from: edge(first + i), to: edge(first + i + 1), count: 0 }));
  for (const v of sorted) out[Math.min(out.length - 1, Math.max(0, Math.floor(v / step + 1e-9) - first))].count++;
  return out;
}
