/* The room a chart with axes has: grid lines, value labels, and the plot that is left between them. */
import type { Mark } from "../types.js";
import { FONT, type Context } from "./context.js";
import { place, scale } from "./scale.js";
import { fit, measure } from "./text.js";
import { type Table } from "./table.js";
import { timeTicks } from "./time.js";

export interface Plot {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Frame {
  plot: Plot;
  marks: Mark[];
  /** From a value to its pixel. */
  at: (value: number) => number;
}
interface Needs {
  values: number[];
  /** Bars and areas are read by their length, so their axis has to start at zero. */
  zero: boolean;
  top: number;
  /** Room kept free on the right, for names at the end of lines or half of the last label. */
  right?: number;
  /** Names down the left side, with the values along the bottom. */
  sideways?: string[];
}

export function frame(c: Context, { values, zero, top, right = 0, sideways }: Needs): Frame {
  if (c.axes === false) {
    // only the drawing, with room for the thickness of a line and its last dot
    const plot = { x: 4, y: top + 8, w: c.width - 12, h: c.height - top - 12 };
    const s = scale(values, 4, { zero, min: c.min, max: c.max });
    // without an axis there are no round numbers to reach, so the drawing uses all the room
    const [lo, hi] = values.length ? values.reduce(([a, b], v) => [Math.min(a, v), Math.max(b, v)], zero ? [0, 0] : [Infinity, -Infinity]) : [0, 0];
    const tight = lo < hi ? { lo: c.min ?? lo, hi: c.max ?? hi, ticks: [] } : s;
    return { plot, marks: [], at: sideways ? place(tight, plot.x, plot.x + plot.w) : place(tight, plot.y + plot.h, plot.y) };
  }
  const y = top + 8;
  const h = Math.max(1, c.height - y - 26);
  const left = sideways ? Math.min(c.width * 0.38, Math.max(0, ...sideways.map((n) => measure(n, FONT)))) + 12 : 0;
  const s = scale(values, sideways ? (c.width - left) / 90 : h / 48, { zero, min: c.min, max: c.max });
  const labels = c.numbers.axis(s.ticks);
  const x = sideways ? left : Math.max(0, ...labels.map((l) => measure(l, FONT))) + 10;
  const plot = { x, y, w: Math.max(1, c.width - x - Math.max(right, sideways ? measure(labels.at(-1) ?? "", FONT) / 2 : 8)), h };
  const at = sideways ? place(s, x, x + plot.w) : place(s, y + h, y);

  const marks = s.ticks.flatMap((tick, i): Mark[] => {
    const p = at(tick);
    const line = { kind: "line", key: `grid:${tick}`, stroke: c.ink, width: 1, opacity: tick === 0 ? 0.28 : 0.1 } as const;
    return sideways
      ? [{ ...line, xs: [p, p], ys: [y, y + h] }, c.text(`value:${tick}`, p, y + h + 16, labels[i], { anchor: "middle" })]
      : [{ ...line, xs: [x, x + plot.w], ys: [p, p] }, c.text(`value:${tick}`, x - 10, p, labels[i], { anchor: "end" })];
  });
  return { plot, marks, at };
}

/** Labels under the plot. When they do not all fit, every second, third, ... one is left. */
export function under(c: Context, plot: Plot, list: { key: string; x: number; text: string }[], cut?: number): Mark[] {
  if (c.axes === false || !list.length) return [];
  const room = cut ?? Infinity;
  const texts = list.map((l) => (room >= 34 ? fit(l.text, FONT, room - 4) : l.text));
  const widest = Math.max(...texts.map((t) => measure(t, FONT))) + 6;
  const step = list.length > 1 ? Math.abs(list.at(-1)!.x - list[0].x) / (list.length - 1) : Infinity;
  const every = Math.max(1, Math.ceil(widest / Math.max(step, 0.01) - 0.05));
  return list.flatMap((l, i) => {
    if (i % every) return [];
    const half = measure(texts[i], FONT) / 2;
    const x = Math.max(half, Math.min(c.width - half, l.x)); // the first and last stay inside the picture
    return [c.text(`place:${l.key}`, x, plot.y + plot.h + 16, texts[i], { anchor: "middle" })];
  });
}

/** Where each place of a table sits along the bottom, and its labels. For lines: from edge to edge. */
export function along(c: Context, plot: Plot, t: Table): { x: (i: number) => number; marks: Mark[] } {
  const [lo, hi] = [t.at[0] ?? 0, t.at.at(-1) ?? 0];
  const to = (at: number) => (hi > lo ? plot.x + ((at - lo) / (hi - lo)) * plot.w : plot.x + plot.w / 2);
  const x = (i: number) => to(t.at[i]);
  if (c.axes === false) return { x, marks: [] };
  if (t.kind === "label" || hi === lo) return { x, marks: under(c, plot, t.names.map((text, i) => ({ key: t.ids[i], x: x(i), text }))) };
  const want = Math.max(2, plot.w / 70);
  if (t.kind === "time") {
    const { at, write } = timeTicks(lo, hi, want, c.locale);
    return { x, marks: under(c, plot, at.map((time) => ({ key: String(time), x: to(time), text: write(time) }))) };
  }
  const inside = scale([lo, hi], want, { min: lo, max: hi }).ticks;
  return { x, marks: under(c, plot, inside.map((n) => ({ key: String(n), x: to(n), text: placeName(n, c) }))) };
}

/** A year is written 2026, not 2,026. */
export const placeName = (n: number, c: Context) =>
  Number.isInteger(n) && n >= 1000 && n < 3000 ? String(n) : new Intl.NumberFormat(c.locale, { maximumFractionDigits: 3 }).format(n);
