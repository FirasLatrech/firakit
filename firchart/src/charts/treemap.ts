/* Parts of a whole as areas, for more parts than a donut can hold. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { squarify } from "../engine/squarify.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";
import { partsOf } from "./round.js";

export function treemap(c: Context): Scene {
  const parts = partsOf(c, tableOf(c)).filter((p) => p.value > 0).sort((a, b) => b.value - a.value);
  const top = header(c, [], false);
  const boxes = squarify(parts.map((p) => p.value), { x: 0, y: top.bottom, w: c.width, h: c.height - top.bottom });

  const marks = parts.flatMap((p, i): Mark[] => {
    const b = boxes[i];
    const gap = Math.min(3, b.w * 0.2, b.h * 0.2);
    const [x, y, w, h] = [b.x + gap / 2, b.y + gap / 2, Math.max(0, b.w - gap), Math.max(0, b.h - gap)];
    const r = Math.min(8, w / 4, h / 4);
    const tile: Mark = { kind: "rect", key: `tile:${p.id}`, x, y, w, h, r: [r, r, r, r], fill: c.colour(i), item: i, order: i / parts.length };
    const value = c.numbers.full(p.value);
    if (w < 44 || h < 24) return [tile];
    const name = c.text(`name:${p.id}`, x + 9, y + 14, fit(p.name, 12, w - 16), { fill: c.on(i), opacity: 1, item: i, weight: 600 });
    const fits = h >= 44 && measure(value, 12) <= w - 16;
    return fits ? [tile, name, c.text(`value:${p.id}`, x + 9, y + 31, value, { fill: c.on(i), opacity: 0.85, item: i })] : [tile, name];
  });

  return {
    pick: "mark",
    marks: [...top.marks, ...marks],
    points: boxes.map((b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 })),
    read: (i) => ({ title: parts[i].name, rows: [{ name: "value", value: c.numbers.full(parts[i].value), color: c.colour(i) }] }),
  };
}
