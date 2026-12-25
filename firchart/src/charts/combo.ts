/* Bars with lines over them, on one value axis: two axes would let the picture say anything. */
import { type Context, point } from "../engine/context.js";
import { frame, under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { need, tableOf, valuesOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";
import { runs } from "./line.js";

export function combo(c: Context): Scene {
  const t = tableOf(c);
  const columns = t.series.map((s) => s.name);
  const asked = c.lines === undefined ? columns.slice(columns.length > 1 ? -1 : columns.length) : [c.lines].flat().map((n) => need(columns, n as string, "lines"));
  const lined = new Set(asked);
  const bars = t.series.flatMap((s, k) => (lined.has(s.name) || s.off ? [] : [k]));
  const top = header(c, columns, c.legend ?? c.axes !== false, t.series.map((s) => s.off));
  const f = frame(c, { values: valuesOf(t), zero: true, top: top.bottom });
  const band = f.plot.w / Math.max(1, t.at.length);
  const thick = Math.max(1, Math.min(c.thickness ?? 30, (band * 0.66) / Math.max(1, bars.length)));
  const middle = (i: number) => f.plot.x + band * (i + 0.5);
  const zero = f.at(0);
  const r = Math.max(0, Math.min(c.radius ?? 5, thick / 2));

  const columnsDrawn = bars.flatMap((k, lane) => t.series[k].values.flatMap((v, i): Mark[] => (v === null ? [] : [{
    kind: "rect", key: `bar:${columns[k]}:${t.ids[i]}`, x: middle(i) - (thick * bars.length) / 2 + lane * thick + 1, y: Math.min(zero, f.at(v)), w: Math.max(1, thick - 2), h: Math.max(1.5, Math.abs(f.at(v) - zero)), r: [r, r, r, r], fill: c.colour(k), item: i, order: i / t.at.length, from: { y: zero, h: 0 },
  }])));
  const linesDrawn = t.series.flatMap((s, k) => (!lined.has(s.name) || s.off ? [] : runs(s.values).flatMap((run, n): Mark[] => {
    const [xs, ys] = [run.map(middle), run.map((i) => f.at(s.values[i]!))];
    return [
      ...(run.length > 1 ? [{ kind: "line", key: `line:${s.name}:${n}`, xs, ys, stroke: c.colour(k), width: 2.5, curve: c.curve ?? "smooth", from: { upto: 0 } } as Mark] : []),
      ...run.map((i, j): Mark => point(c, `dot:${s.name}:${t.ids[i]}`, xs[j], ys[j], c.colour(k), { r: 3.5, item: i, from: { r: 0 }, order: i / t.at.length })),
    ];
  })));

  return {
    pick: "x",
    legend: top.legend,
    marks: [...top.marks, ...f.marks, ...under(c, f.plot, t.names.map((text, i) => ({ key: t.ids[i], x: middle(i), text }))), ...columnsDrawn, ...linesDrawn],
    points: t.at.map((_, i) => ({ x: middle(i), y: Math.min(zero, ...t.series.map((s) => (s.values[i] === null ? zero : f.at(s.values[i]!)))) })),
    read: (i) => ({ title: t.names[i], rows: t.series.flatMap((s, k) => (s.values[i] === null ? [] : [{ name: s.name, value: c.numbers.full(s.values[i]!), color: c.colour(k) }])) }),
  };
}
