/* A table as colour: a row for each series, and the stronger the cell the higher the value. */
import { FONT, type Context } from "../engine/context.js";
import { under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { tableOf, valuesOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

const GAP = 3;
const [FAINT, STRONG] = [0.1, 1];

export function heat(c: Context): Scene {
  const t = tableOf(c);
  const bare = c.axes === false;
  const top = header(c, [], false);
  const all = valuesOf(t);
  const lo = c.min ?? all.reduce((a, b) => Math.min(a, b), Infinity);
  const hi = c.max ?? all.reduce((a, b) => Math.max(a, b), -Infinity);
  const tone = (v: number) => FAINT + (STRONG - FAINT) * (hi > lo ? Math.min(1, Math.max(0, (v - lo) / (hi - lo))) : 1);

  // each row of the data is a row of cells, and each column of numbers a column
  const [cols, rows] = [t.series.map((s) => s.name), t.names];
  const left = bare ? 0 : Math.min(c.width * 0.3, Math.max(0, ...rows.map((r) => measure(r, FONT)))) + 10;
  const key = !bare && c.legend !== false && all.length ? 30 : 0;
  const plot = { x: left, y: top.bottom, w: c.width - left, h: Math.max(1, c.height - top.bottom - (bare ? 0 : 24) - key) };
  const [w, h] = [plot.w / Math.max(1, cols.length), plot.h / Math.max(1, rows.length)];
  const r = Math.min(w, h) >= 22 ? 5 : Math.min(w, h) >= 12 ? 3 : 1.5;
  const gap = Math.min(GAP, w * 0.2, h * 0.2);

  const cells = rows.flatMap((_, j) => cols.map((_, i) => ({ i, j, v: t.series[i].values[j] }))).filter((cell) => cell.v !== null) as { i: number; j: number; v: number }[];
  const drawn = cells.flatMap(({ i, j, v }, item): Mark[] => {
    const id = `${t.ids[j]}:${cols[i]}`;
    const cell: Mark = {
      kind: "rect", key: `cell:${id}`, x: plot.x + i * w + gap / 2, y: plot.y + j * h + gap / 2, w: w - gap, h: h - gap, r: [r, r, r, r],
      fill: c.colour(0), opacity: tone(v), from: { opacity: 0 }, order: (i + j) / (cols.length + rows.length), item,
    };
    const text = c.labels ? c.numbers.full(v) : "";
    const written = text && h > 16 && measure(text, FONT) < w - gap - 4;
    return written ? [cell, c.text(`label:${id}`, plot.x + (i + 0.5) * w, plot.y + (j + 0.5) * h, text, { anchor: "middle", opacity: 0.95, item })] : [cell];
  });

  const names = bare ? [] : [
    ...rows.map((name, j) => c.text(`row:${t.ids[j]}`, left - 10, plot.y + (j + 0.5) * h, fit(name, FONT, left - 10), { anchor: "end", opacity: 0.85 })),
    ...under(c, plot, cols.map((text, i) => ({ key: text, x: plot.x + (i + 0.5) * w, text }))),
  ];
  // what faint and strong stand for
  const [low, high] = all.length ? [c.numbers.full(lo), c.numbers.full(hi)] : ["", ""];
  const end = c.width - measure(high, FONT) - 8;
  const steps = 5;
  const guide: Mark[] = !key ? [] : [
    c.text("guide:high", c.width, c.height - 8, high, { anchor: "end" }),
    c.text("guide:low", end - steps * 17 - 6, c.height - 8, low, { anchor: "end" }),
    ...Array.from({ length: steps }, (_, i): Mark => ({ kind: "rect", key: `guide:${i}`, x: end - (steps - i) * 17, y: c.height - 14, w: 14, h: 12, r: [3, 3, 3, 3], fill: c.colour(0), opacity: FAINT + ((STRONG - FAINT) * i) / (steps - 1) })),
  ];
  return {
    pick: "mark",
    marks: [...top.marks, ...names, ...drawn, ...guide],
    points: cells.map(({ i, j }) => ({ x: plot.x + (i + 0.5) * w, y: plot.y + j * h + gap / 2 })),
    read: (n) => ({ title: `${rows[cells[n].j]}, ${cols[cells[n].i]}`, rows: [{ name: "value", value: c.numbers.full(cells[n].v), color: c.colour(0) }] }),
  };
}
