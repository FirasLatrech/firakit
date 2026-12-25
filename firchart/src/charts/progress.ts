/* Each value against the same goal: a bar, and hatching for what is left. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";
import { partsOf } from "./round.js";

const SIZE = 12;

export function progress(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const top = header(c, [], false);
  const full = c.max ?? parts.reduce((m, p) => Math.max(m, p.value), 0);
  const n = Math.max(1, parts.length);
  const row = (c.height - top.bottom) / n;
  const tall = Math.max(3, Math.min(c.thickness ?? 14, row - 20));
  const r = [tall / 2, tall / 2, tall / 2, tall / 2].map((v) => Math.min(v, 7));
  const rows = parts.map((p, i) => ({ y: top.bottom + i * row, w: full > 0 ? Math.min(1, p.value / full) * c.width : 0 }));

  const marks = parts.flatMap((p, i): Mark[] => {
    const { y, w } = rows[i];
    const value = c.numbers.full(p.value);
    const bar = { kind: "rect", y: y + 18, h: tall, r, item: i } as const;
    const left = c.width - w - 3;
    return [
      c.text(`name:${p.id}`, 0, y + 8, fit(p.name, SIZE, c.width - measure(value, SIZE) - 12), { item: i }),
      c.text(`value:${p.id}`, c.width, y + 8, value, { anchor: "end", weight: 600, opacity: 1, item: i }),
      ...(left > 4 ? [{ ...bar, key: `track:${p.id}`, x: w + 3, w: left, fill: c.ink, hatch: true, opacity: 0.18 } as Mark] : []),
      ...(w > 0 ? [{ ...bar, key: `bar:${p.id}`, x: 0, w: Math.max(3, w), fill: c.colour(i), order: i / n, from: { w: 0 } } as Mark] : []),
    ];
  });

  return {
    pick: "y",
    marks: [...top.marks, ...marks],
    points: rows.map(({ y, w }) => ({ x: w, y: y + 18 })),
    read: (i) => ({ title: parts[i].name, rows: [{ name: `of ${c.numbers.full(full)}`, value: c.numbers.full(parts[i].value), color: c.colour(i) }] }),
  };
}
