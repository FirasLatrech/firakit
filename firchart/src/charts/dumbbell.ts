/* Two values for each row, and the distance between them: before and after, low and high. */
import { type Context, point } from "../engine/context.js";
import { frame } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { tableOf, valuesOf } from "../engine/table.js";
import { fit } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

export function dumbbell(c: Context): Scene {
  const t = tableOf(c);
  if (t.at.length && t.series.length < 2) throw new Error("a dumbbell chart needs two columns of numbers");
  const pair = t.series.slice(0, 2);
  const bare = c.axes === false;
  const top = header(c, pair.map((s) => s.name), c.legend ?? !bare, pair.map((s) => s.off));
  const f = frame(c, { values: valuesOf({ ...t, series: pair }), zero: false, top: top.bottom, sideways: t.names });
  const band = f.plot.h / Math.max(1, t.at.length);
  const y = (i: number) => f.plot.y + band * (i + 0.5);

  const marks = t.at.flatMap((_, i): Mark[] => {
    const values = pair.map((s) => s.values[i]);
    const link: Mark[] = values.length === 2 && values.every((v) => v !== null)
      ? [{ kind: "line", key: `link:${t.ids[i]}`, xs: values.map((v) => f.at(v!)), ys: [y(i), y(i)], stroke: c.ink, width: 3, opacity: 0.18, item: i, from: { xs: [f.at(values[0]!), f.at(values[0]!)] } }]
      : [];
    const dots = pair.flatMap((s, k): Mark[] => (values[k] === null || values[k] === undefined ? [] : [
      k ? { kind: "dot", key: `dot:${s.name}:${t.ids[i]}`, x: f.at(values[k]!), y: y(i), r: 5.5, fill: c.colour(k), item: i, from: { r: 0 } } : point(c, `dot:${s.name}:${t.ids[i]}`, f.at(values[k]!), y(i), c.colour(k), { r: 5, item: i, from: { r: 0 } }),
    ]));
    return [...link, ...dots];
  });
  const names = bare ? [] : t.names.map((name, i) => c.text(`place:${t.ids[i]}`, f.plot.x - 12, y(i), fit(name, 12, f.plot.x - 12), { anchor: "end", opacity: 0.85, item: i }));

  return {
    pick: "y",
    legend: top.legend,
    marks: [...top.marks, ...f.marks, ...names, ...marks],
    points: t.at.map((_, i) => ({ x: f.at(Math.max(...pair.map((s) => s.values[i] ?? 0))), y: y(i) })),
    read: (i) => ({ title: t.names[i], rows: pair.flatMap((s, k) => (s.values[i] === null ? [] : [{ name: s.name, value: c.numbers.full(s.values[i]!), color: c.colour(k) }])) }),
  };
}
