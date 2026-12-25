/* The values written on bars. */
import { FONT, type Context } from "../engine/context.js";
import type { Span } from "../engine/stack.js";
import type { Table } from "../engine/table.js";
import { measure } from "../engine/text.js";
import type { Mark } from "../types.js";

interface Bars {
  c: Context;
  t: Table;
  layers: (Span | null)[][];
  lit: Set<string>;
  at: (value: number) => number;
  side: boolean;
  piled: boolean;
  thick: number;
  /** The width a label may use. */
  band: number;
  lane: (i: number, k: number) => number;
  middle: (i: number) => number;
  ends: number[];
  total: (i: number) => number;
}

export function barLabels({ c, t, layers, lit, at, side, piled, thick, band, lane, middle, ends, total }: Bars): Mark[] {
  const write = (key: string, i: number, k: number, across: number, end: number, value: number, long: number): Mark[] => {
    const text = c.numbers.full(value);
    if (side ? thick < 9 : measure(text, FONT) > band + 4) return [];
    const out = value < 0 ? -1 : 1; // away from zero
    const more = { opacity: 0.85, item: i };
    if (side) return [c.text(key, end + 8 * out, across, text, { ...more, anchor: out < 0 ? "end" : "start" })];
    // a highlighted bar that is tall and wide enough carries its value inside
    if (lit.size && long > 26 && measure(text, 11) <= thick + 1) {
      return [c.text(key, across, end + 13 * out, text, { item: i, anchor: "middle", size: 11, weight: 600, fill: c.on(k), opacity: 1 })];
    }
    return [c.text(key, across, end - 12 * out, text, { ...more, anchor: "middle" })];
  };
  const wanted = (i: number) => !lit.size || lit.has(t.ids[i]);
  if (piled) return t.at.flatMap((_, i) => (wanted(i) ? write(`label:${t.ids[i]}`, i, 0, middle(i), ends[i], total(i), 0) : []));
  return t.series.flatMap((s, k) => layers[k].flatMap((v, i) =>
    v && wanted(i) ? write(`label:${s.name}:${t.ids[i]}`, i, k, lane(i, k) + thick / 2, at(v.to), v.to, Math.abs(at(v.to) - at(0))) : []));
}
