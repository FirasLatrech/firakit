/* One bar cut into shares of a whole, with the shares written under it. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";
import { partsOf } from "./round.js";

const SIZE = 12;
const GAP = 3;

export function split(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const top = header(c, [], false);
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  const percent = new Intl.NumberFormat(c.locale, { style: "percent", maximumFractionDigits: 1 });
  const share = (value: number) => percent.format(total ? value / total : 0);
  const tall = Math.max(3, Math.min(c.thickness ?? 8, c.height - top.bottom));
  const r = Math.min(tall / 2, 6);
  const filled = parts.filter((p) => p.value > 0).length;
  const room = Math.max(0, c.width - GAP * Math.max(0, filled - 1));

  let x = 0;
  const spans = parts.map((p) => {
    const w = total ? (p.value / total) * room : 0;
    const span = { x, w };
    if (w > 0) x += w + GAP;
    return span;
  });
  const bars = parts.flatMap((p, i): Mark[] => (spans[i].w > 0
    ? [{ kind: "rect", key: `bar:${p.id}`, x: spans[i].x, y: top.bottom, w: spans[i].w, h: tall, r: [r, r, r, r], fill: c.colour(i), item: i, from: { x: 0, w: 0 } }]
    : []));
  if (!total) bars.push({ kind: "rect", key: "empty", x: 0, y: top.bottom, w: c.width, h: tall, r: [r, r, r, r], fill: c.ink, opacity: 0.12 });

  let [lx, ly] = [0, top.bottom + tall + 16];
  const legend = c.legend === false ? [] : parts.flatMap((p, i): Mark[] => {
    const text = fit(`${p.name}: ${share(p.value)}`, SIZE, c.width - 16);
    const wide = 16 + measure(text, SIZE);
    if (lx > 0 && lx + wide > c.width) [lx, ly] = [0, ly + 18];
    const at = lx;
    lx += wide + 14;
    return [
      { kind: "rect", key: `legend:${p.id}`, x: at, y: ly - 4.5, w: 9, h: 9, r: [3, 3, 3, 3], fill: c.colour(i), item: i },
      c.text(`legend-name:${p.id}`, at + 15, ly, text, { item: i, opacity: 0.85 }),
    ];
  });

  return {
    pick: "mark",
    marks: [...top.marks, ...bars, ...legend],
    points: spans.map(({ x, w }) => ({ x: x + w / 2, y: top.bottom })),
    read: (i) => ({ title: parts[i].name, rows: [{ name: share(parts[i].value), value: c.numbers.full(parts[i].value), color: c.colour(i) }] }),
  };
}
