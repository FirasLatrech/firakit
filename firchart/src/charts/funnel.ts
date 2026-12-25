/* Steps that lose people on the way: each bar is as wide as its share of the largest step, and says how many stayed. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";
import { partsOf } from "./round.js";

const SIZE = 12;

export function funnel(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const top = header(c, [], false);
  const most = parts.reduce((m, p) => Math.max(m, p.value), 0);
  const percent = new Intl.NumberFormat(c.locale, { style: "percent", maximumFractionDigits: 1 });
  const first = parts[0]?.value ?? 0;
  const kept = (value: number) => (first ? percent.format(value / first) : "");
  const row = (c.height - top.bottom) / Math.max(1, parts.length);
  const tall = Math.max(3, Math.min(c.thickness ?? 30, row - 20));
  const rows = parts.map((p, i) => ({ y: top.bottom + i * row, w: most ? Math.max(3, (p.value / most) * c.width) : 3 }));

  const marks = parts.flatMap((p, i): Mark[] => {
    const { y, w } = rows[i];
    const note = `${c.numbers.full(p.value)}${i && first ? `  ·  ${kept(p.value)}` : ""}`;
    return [
      c.text(`name:${p.id}`, 0, y + 8, fit(p.name, SIZE, c.width - measure(note, SIZE) - 12), { item: i }),
      c.text(`value:${p.id}`, c.width, y + 8, note, { anchor: "end", item: i, opacity: 0.9 }),
      { kind: "rect", key: `bar:${p.id}`, x: (c.width - w) / 2, y: y + 17, w, h: tall, r: [6, 6, 6, 6], fill: c.colour(0), opacity: 1 - (i / Math.max(1, parts.length)) * 0.6, item: i, order: i / parts.length, from: { x: c.width / 2, w: 0 } },
    ];
  });

  return {
    pick: "y",
    marks: [...top.marks, ...marks],
    points: rows.map(({ y }) => ({ x: c.width / 2, y: y + 17 })),
    read: (i) => ({
      title: parts[i].name,
      rows: [
        { name: "value", value: c.numbers.full(parts[i].value), color: c.colour(0) },
        ...(i && first ? [{ name: `of ${parts[0].name}`, value: kept(parts[i].value) }] : []),
        ...(i && parts[i - 1].value ? [{ name: "from the step before", value: percent.format(parts[i].value / parts[i - 1].value) }] : []),
      ],
    }),
  };
}
