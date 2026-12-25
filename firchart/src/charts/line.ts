/* Lines and areas. */
import { PIN, callout, placeOf } from "../engine/callout.js";
import { FONT, type Context, point } from "../engine/context.js";
import { along, frame } from "../engine/frame.js";
import { goalLine } from "../engine/goal.js";
import { header } from "../engine/header.js";
import { stack } from "../engine/stack.js";
import { sorted, tableOf } from "../engine/table.js";
import { fit, measure, spread } from "../engine/text.js";
import { thin } from "../engine/thin.js";
import type { Mark, Scene } from "../types.js";

/** Runs of places that have a value: a missing one leaves a gap in the line. */
export function runs(values: (number | null)[]): number[][] {
  const out: number[][] = [];
  values.forEach((v, i) => {
    if (v === null) return;
    if (i > 0 && values[i - 1] !== null) out.at(-1)!.push(i);
    else out.push([i]);
  });
  return out;
}

export function lines(c: Context, filled: boolean): Scene {
  const t = sorted(tableOf(c));
  const piled = filled && c.stacked === true;
  const layers = stack(t, piled);
  const many = t.series.length > 1;
  const names = t.series.map((s) => s.name);
  const off = t.series.map((s) => s.off);
  // names at the end of their lines are read faster than a legend, when there is room for them
  const ends = many && !c.toggle && c.legend === undefined && c.axes !== false && c.width >= 480 && t.series.length <= 6;
  const top = header(c, names, !ends && (c.legend ?? (many && c.axes !== false)), off);
  const right = ends ? Math.min(130, Math.max(...names.map((n) => measure(n, FONT)))) + 18 : 0;
  const values = [...layers.flatMap((l) => l.flatMap((v) => (v ? (piled ? [v.from, v.to] : [v.to]) : []))), ...(c.goal ? [c.goal.value] : [])];
  const pinned = placeOf(c, t);
  const f = frame(c, { values, zero: filled, top: top.bottom + (pinned < 0 ? 0 : PIN), right });
  const a = along(c, f.plot, t);
  const curve = c.curve ?? "smooth";
  const zero = f.at(0);

  const drawn = t.series.map((s, k): Mark[] => {
    const layer = layers[k];
    return runs(s.values).flatMap((run, r): Mark[] => {
      const key = `${s.name}:${r}`;
      const all = [run.map(a.x), run.map((i) => f.at(layer[i]!.to))];
      const kept = thin(all[0], all[1]);
      const [xs, ys] = all.map((list) => kept.map((i) => list[i]));
      const join = kept.length < run.length ? "straight" : curve;
      const base = kept.map((i) => (piled ? f.at(layer[run[i]]!.from) : zero));
      const flat = xs.map(() => zero);
      if (run.length === 1) return [point(c, `alone:${key}`, xs[0], ys[0], c.colour(k))];
      const line: Mark = { kind: "line", key: `line:${key}`, xs, ys, stroke: c.colour(k), width: 2.5, curve: join, from: filled ? { ys: flat } : { upto: 0 } };
      const area: Mark = { kind: "area", key: `area:${key}`, xs, ys, base, fill: c.colour(k), curve: join, fade: !piled, opacity: piled ? 0.35 : many ? 0.14 : 0.24, from: { ys: flat, base: flat } };
      return filled ? [area, line] : [line];
    });
  });

  // the last value of every line gets a point, and its name
  const last = t.series.map((s) => runs(s.values).at(-1)?.at(-1) ?? -1);
  const tips = last.map((i, k) => (i < 0 ? undefined : { x: a.x(i), y: f.at(layers[k][i]!.to) }));
  const spots = spread(tips.map((p) => p?.y ?? 0), 15, f.plot.y, f.plot.y + f.plot.h);
  const dots = tips.flatMap((p, k) => (p ? [point(c, `end:${names[k]}`, p.x, p.y, c.colour(k), { from: { r: 0 }, order: 1 })] : []));
  const tags = ends ? tips.flatMap((p, k) => (p ? [c.text(`name:${names[k]}`, f.plot.x + f.plot.w + 14, spots[k], fit(names[k], FONT, right - 16), { opacity: 0.85 })] : [])) : [];
  const written = c.labels ? t.series.flatMap((s, k) => s.values.flatMap((v, i) => (v === null ? [] : [c.text(`label:${s.name}:${t.ids[i]}`, a.x(i), f.at(layers[k][i]!.to) - 14, c.numbers.full(v), { anchor: "middle", opacity: 0.85 })]))) : [];

  const spotsAt = (i: number) => t.series.flatMap((_, k) => (layers[k][i] ? [{ k, y: f.at(layers[k][i]!.to) }] : []));
  const lead = t.series.findIndex((s) => s.values[pinned] != null);
  const pin = lead < 0 ? [] : [
    ...callout(c, a.x(pinned), f.at(layers[lead][pinned]!.to), c.marker?.text ?? c.numbers.full(t.series[lead].values[pinned]!), f.plot),
    point(c, "pin:point", a.x(pinned), f.at(layers[lead][pinned]!.to), c.colour(lead)),
  ];
  return {
    pick: "x",
    legend: top.legend,
    marks: [...top.marks, ...f.marks, ...a.marks, ...drawn.reverse().flat(), ...goalLine(c, f.at, f.plot), ...dots, ...tags, ...written, ...pin],
    points: t.at.map((_, i) => ({ x: a.x(i), y: Math.min(f.plot.y + f.plot.h, ...spotsAt(i).map((s) => s.y)) })),
    read: (i) => ({
      title: t.names[i],
      rows: t.series.flatMap((s, k) => (s.values[i] === null ? [] : [{ name: s.name, value: c.numbers.full(s.values[i]!), color: c.colour(k) }])),
      marks: [
        { kind: "line", key: "focus:rule", xs: [a.x(i), a.x(i)], ys: [f.plot.y, f.plot.y + f.plot.h], stroke: c.ink, width: 1, opacity: 0.3 },
        ...spotsAt(i).map(({ k, y }) => point(c, `focus:${names[k]}`, a.x(i), y, c.colour(k), { r: 5 })),
      ],
    }),
  };
}
