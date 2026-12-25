/* Series on top of each other. */
import type { Table } from "./table.js";

export interface Span {
  from: number;
  to: number;
}

/** From and to for every value, by series. Values below zero pile up downwards, apart from the others. */
export function stack(t: Table, piled: boolean): (Span | null)[][] {
  const up = t.at.map(() => 0);
  const down = t.at.map(() => 0);
  return t.series.map((s) => s.values.map((v, i) => {
    if (v === null) return null;
    if (!piled) return { from: 0, to: v };
    const side = v < 0 ? down : up;
    const from = side[i];
    side[i] += v;
    return { from, to: side[i] };
  }));
}
