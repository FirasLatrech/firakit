/* Bars, standing or lying, side by side or stacked. */
import { PIN, callout, placeOf } from "../engine/callout.js";
import { FONT, type Context } from "../engine/context.js";
import { frame, under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { stack } from "../engine/stack.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Rect, Scene } from "../types.js";
import { goalLine } from "../engine/goal.js";
import { barLabels } from "./bar-labels.js";

const WIDEST = 56;
const SEAM = 3;
const PALE = 0.26;

export function bars(c: Context): Scene {
  const t = tableOf(c);
  const side = c.horizontal === true;
  const piled = c.stacked === true && t.series.length > 1;
  const layers = stack(t, piled);
  const n = Math.max(1, t.at.length);
  const values = [...layers.flatMap((l) => l.flatMap((v) => (v ? [v.from, v.to] : []))), ...(c.goal ? [c.goal.value] : [])];
  const lit = new Set(c.highlight === undefined ? [] : [c.highlight].flat());
  const pinned = side ? -1 : placeOf(c, t);

  const top = header(c, t.series.map((s) => s.name), c.legend ?? (t.series.length > 1 && c.axes !== false), t.series.map((s) => s.off));
  const room = c.labels && side ? Math.max(0, ...values.map((v) => measure(c.numbers.full(v), FONT))) + 8 : 0;
  const above = pinned >= 0 ? PIN : c.labels && !side ? 10 : 0;
  const f = frame(c, { values, zero: true, top: top.bottom + above, right: room, sideways: side ? t.names : undefined });
  const { plot } = f;
  const [start, length] = side ? [plot.y, plot.h] : [plot.x, plot.w];
  const band = length / n;
  const on = t.series.flatMap((s, k) => (s.off ? [] : [k])); // hidden series give up their place
  const lanes = piled ? 1 : Math.max(1, on.length);
  const gap = lanes > 1 ? Math.min(4, band * 0.06) : 0;
  const share = n > 24 ? 0.7 : 0.68;
  const thick = Math.max(0.5, Math.min(c.thickness ?? WIDEST, (band * share - gap * (lanes - 1)) / lanes));
  const group = thick * lanes + gap * (lanes - 1);
  const lane = (i: number, k: number) => start + band * (i + 0.5) - group / 2 + (piled ? 0 : Math.max(0, on.indexOf(k)) * (thick + gap));
  const zero = f.at(0);
  const r = Math.max(0, Math.min(c.radius ?? 5, thick / 2));

  /** A bar from pixel `a` to pixel `b` along the values. */
  const rect = (key: string, across: number, a: number, b: number, fill: string, more: Partial<Rect>): Rect => {
    const [lo, size] = [Math.min(a, b), Math.abs(b - a)];
    const [x, y, w, h] = side ? [lo, across, size, thick] : [across, lo, thick, size];
    return { kind: "rect", key, x, y, w, h, r: [r, r, r, r], fill, ...more };
  };

  const tracks: Mark[] = [];
  const drawn = t.series.flatMap((s, k) => layers[k].flatMap((v, i): Mark[] => {
    if (!v) return [];
    const key = `${s.name}:${t.ids[i]}`;
    const dir = Math.sign(f.at(v.to) - f.at(v.from)) || (side ? 1 : -1);
    const b = f.at(v.to);
    // layers do not touch; a layer thinner than the gap keeps its true size instead
    const seam = piled && v.from !== 0 && Math.abs(b - f.at(v.from)) > SEAM + 1 ? SEAM * dir : 0;
    let a = f.at(v.from) + seam;
    if (Math.abs(b - a) < 1.5) a = b - dir * 1.5; // zero still shows, as a thin line
    const fill = v.to < v.from && c.negative ? c.negative : c.colour(k);
    if (c.track && !piled && v.to >= 0) {
      const [end, far] = side ? [b + 2, plot.x + plot.w] : [b - 2, plot.y];
      const open = side ? far - end : end - far;
      if (open > 3) tracks.push(rect(`track:${key}`, lane(i, k), end, far, c.ink, { hatch: true, opacity: 0.16, item: i }));
    }
    const pale = lit.size > 0 && !lit.has(t.ids[i]);
    return [rect(`bar:${key}`, lane(i, k), a, b, fill, { item: i, order: i / n, from: side ? { x: zero, w: 0 } : { y: zero, h: 0 }, ...(pale && { opacity: PALE }) })];
  }));

  const ends = t.at.map((_, i) => {
    const tips = layers.flatMap((l) => (l[i] ? [f.at(l[i]!.to)] : []));
    return tips.length ? (side ? Math.max(...tips) : Math.min(...tips)) : zero;
  });
  const middle = (i: number) => start + band * (i + 0.5);
  const names = !side ? under(c, plot, t.names.map((text, i) => ({ key: t.ids[i], x: middle(i), text })), t.kind === "label" ? band - 2 : undefined)
    : c.axes === false ? [] : t.names.map((name, i) => c.text(`place:${t.ids[i]}`, plot.x - 12, middle(i), fit(name, FONT, plot.x - 12), { anchor: "end", opacity: 0.85 }));
  const total = (i: number) => t.series.reduce((sum, s) => sum + (s.values[i] ?? 0), 0);
  const written = c.labels ? barLabels({ c, t, layers, lit, at: f.at, side, piled, thick, band: lanes > 1 ? thick + gap : band, lane, middle, ends, total }) : [];
  const pin = pinned < 0 ? [] : callout(c, middle(pinned), ends[pinned], c.marker?.text ?? c.numbers.full(total(pinned)), plot);

  return {
    pick: side ? "y" : "x",
    legend: top.legend,
    marks: [...top.marks, ...f.marks, ...names, ...tracks, ...drawn, ...goalLine(c, f.at, plot, side), ...written, ...pin],
    points: ends.map((end, i) => (side ? { x: end, y: middle(i) - group / 2 } : { x: middle(i), y: end })),
    read: (i) => ({
      title: t.names[i],
      rows: [
        ...t.series.flatMap((s, k) => (s.values[i] === null ? [] : [{ name: s.name, value: c.numbers.full(s.values[i]!), color: s.values[i]! < 0 && c.negative ? c.negative : c.colour(k) }])),
        ...(piled ? [{ name: "total", value: c.numbers.full(total(i)) }] : []),
      ],
    }),
  };
}
