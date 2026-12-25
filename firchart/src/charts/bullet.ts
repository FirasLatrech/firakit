/* A value against its target, row by row, all on one scale. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf, valuesOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

export function bullet(c: Context): Scene {
  const t = tableOf(c);
  const real = t.series.find((s) => s.name !== "target");
  const goal = t.series.find((s) => s.name === "target");
  const top = header(c, [], false);
  const full = c.max ?? valuesOf(t).reduce((a, b) => Math.max(a, b), 0);
  const row = (c.height - top.bottom) / Math.max(1, t.at.length);
  const tall = Math.max(6, Math.min(c.thickness ?? 16, row - 20));
  const long = (v: number) => (full > 0 ? Math.min(1, Math.max(0, v / full)) * (c.width - 2) : 0);

  const marks = t.at.flatMap((_, i): Mark[] => {
    const y = top.bottom + i * row;
    const [v, g] = [real?.values[i] ?? null, goal?.values[i] ?? null];
    const note = `${v === null ? "–" : c.numbers.full(v)}${g === null ? "" : ` / ${c.numbers.full(g)}`}`;
    const bar = tall * 0.5;
    return [
      c.text(`name:${t.ids[i]}`, 0, y + 8, fit(t.names[i], 12, c.width - measure(note, 12) - 12), { item: i }),
      c.text(`value:${t.ids[i]}`, c.width, y + 8, note, { anchor: "end", weight: 600, opacity: 1, item: i }),
      { kind: "rect", key: `track:${t.ids[i]}`, x: 0, y: y + 18, w: c.width, h: tall, r: [5, 5, 5, 5], fill: c.ink, opacity: 0.08, item: i },
      ...(v === null ? [] : [{ kind: "rect", key: `bar:${t.ids[i]}`, x: 0, y: y + 18 + (tall - bar) / 2, w: Math.max(3, long(v)), h: bar, r: [0, bar / 2, bar / 2, 0], fill: c.colour(0), item: i, order: i / t.at.length, from: { w: 0 } } as Mark]),
      ...(g === null ? [] : [{ kind: "rect", key: `target:${t.ids[i]}`, x: long(g) - 1.5, y: y + 16, w: 3, h: tall + 4, r: [1.5, 1.5, 1.5, 1.5], fill: c.ink, item: i, from: { x: 0 } } as Mark]),
    ];
  });

  return {
    pick: "y",
    marks: [...top.marks, ...marks],
    points: t.at.map((_, i) => ({ x: long(real?.values[i] ?? 0), y: top.bottom + i * row + 18 })),
    read: (i) => ({
      title: t.names[i],
      rows: [real, goal].flatMap((s, k) => (s?.values[i] === null || s?.values[i] === undefined ? [] : [{ name: s.name, value: c.numbers.full(s.values[i]!), color: k ? undefined : c.colour(0) }])),
    }),
  };
}
