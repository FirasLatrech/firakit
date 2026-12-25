/* A ranked list: one bar per row, its name inside when it fits there. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";
import { partsOf } from "./round.js";

const SIZE = 12;
const GAP = 8;

export function rank(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const top = header(c, [], false);
  const most = c.max ?? parts.reduce((m, p) => Math.max(m, p.value), 0);
  const n = Math.max(1, parts.length);
  const tall = Math.max(4, Math.min(c.thickness ?? 30, (c.height - top.bottom - GAP * (n - 1)) / n));
  const texts = parts.map((p) => c.numbers.full(p.value));
  const room = c.width - Math.max(0, ...texts.map((v) => measure(v, SIZE))) - 10;
  const rows = parts.map((p, i) => ({ y: top.bottom + i * (tall + GAP), w: most > 0 ? Math.max(3, Math.min(1, p.value / most) * room) : 3 }));
  const r = Math.min(8, tall / 3);

  const marks = parts.flatMap((p, i): Mark[] => {
    const { y, w } = rows[i];
    const mid = y + tall / 2;
    const bar: Mark = { kind: "rect", key: `bar:${p.id}`, x: 0, y, w, h: tall, r: [r, r, r, r], fill: c.colour(i), item: i, order: i / n, from: { w: 0 } };
    const inside = measure(p.name, SIZE) + 20 <= w;
    const value = c.text(`value:${p.id}`, w + 8, mid, texts[i], { item: i, opacity: 0.9 });
    if (inside) return [bar, c.text(`name:${p.id}`, 10, mid, p.name, { item: i, fill: c.on(i), opacity: 1 }), value];
    // a short bar keeps its true length; its name moves out beside the value
    const name = fit(p.name, SIZE, c.width - w - 16 - measure(texts[i], SIZE) - 8);
    return [bar, c.text(`name:${p.id}`, w + 16 + measure(texts[i], SIZE), mid, name, { item: i }), value];
  });

  return {
    pick: "y",
    marks: [...top.marks, ...marks],
    points: rows.map(({ y, w }) => ({ x: w, y: y + tall / 2 })),
    read: (i) => ({ title: parts[i].name, rows: [{ name: "value", value: texts[i], color: c.colour(i) }] }),
  };
}
