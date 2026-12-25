/*
 * How values are spread in each group. The box holds the middle half, the line in it is the median, and the
 * whiskers reach the furthest values within one and a half box heights (Tukey). Values beyond are dots.
 */
import { quantile } from "../engine/bins.js";
import type { Context } from "../engine/context.js";
import { frame, under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { isNumber, rowsOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";

/** How many groups the summary goes through. */
const MOST = 4;

export function spreadOf(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const [q1, median, q3] = [0.25, 0.5, 0.75].map((q) => quantile(sorted, q));
  const fence = 1.5 * (q3 - q1);
  const inside = sorted.filter((v) => v >= q1 - fence && v <= q3 + fence);
  return { q1, median, q3, low: Math.min(q1, inside[0]), high: Math.max(q3, inside.at(-1)!), out: sorted.filter((v) => v < q1 - fence || v > q3 + fence), count: sorted.length };
}

export function boxplot(c: Context): Scene {
  const { rows, columns } = rowsOf(c.data);
  const flat = columns.includes("");
  const numeric = columns.filter((k) => k !== "" && rows.some((r) => isNumber(r[k])));
  const x = flat ? undefined : (c.x ?? columns.find((k) => !numeric.includes(k)));
  const y = [c.y ?? numeric.find((k) => k !== x) ?? "value"].flat()[0] as string;
  const groups = new Map<string, number[]>();
  for (const row of rows) {
    const value = row[y];
    if (!isNumber(value)) continue;
    const name = x === undefined ? "all" : String(row[x]);
    const group = groups.get(name);
    if (group) group.push(value);
    else groups.set(name, [value]);
  }
  const boxes = [...groups].map(([name, values]) => ({ name, ...spreadOf(values) }));
  const top = header(c, [], false);
  const f = frame(c, { values: boxes.flatMap((b) => [b.low, b.high, ...b.out]), zero: false, top: top.bottom });
  const band = f.plot.w / Math.max(1, boxes.length);
  const thick = Math.max(2, Math.min(c.thickness ?? 40, band * 0.55));
  const middle = (i: number) => f.plot.x + band * (i + 0.5);

  const marks = boxes.flatMap((b, i): Mark[] => {
    const [m, colour] = [middle(i), c.colour(0)];
    const flatAt = f.at(b.median);
    const line = (key: string, xs: number[], values: number[], width: number): Mark => ({ kind: "line", key: `${key}:${b.name}`, xs, ys: values.map((v) => f.at(v)), stroke: colour, width, item: i, from: { ys: [flatAt, flatAt] } });
    return [
      line("low", [m, m], [b.low, b.q1], 1.5), line("high", [m, m], [b.q3, b.high], 1.5),
      line("low-cap", [m - thick / 4, m + thick / 4], [b.low, b.low], 1.5), line("high-cap", [m - thick / 4, m + thick / 4], [b.high, b.high], 1.5),
      { kind: "rect", key: `box:${b.name}`, x: m - thick / 2, y: f.at(b.q3), w: thick, h: Math.max(1.5, f.at(b.q1) - f.at(b.q3)), r: [5, 5, 5, 5], fill: colour, opacity: 0.3, item: i, from: { y: flatAt, h: 0 } },
      line("median", [m - thick / 2, m + thick / 2], [b.median, b.median], 3),
      ...b.out.map((v, n): Mark => ({ kind: "dot", key: `out:${b.name}:${n}`, x: m, y: f.at(v), r: 2.5, fill: colour, item: i, from: { r: 0 } })),
    ];
  });

  const write = c.numbers.full;
  const words = boxes.slice(0, MOST).map((b) => `${flat || x === undefined ? "Median" : `${b.name}: median`} ${write(b.median)}, half of the values from ${write(b.q1)} to ${write(b.q3)}.`);
  const about = [...words, ...(boxes.length > MOST ? [`And ${boxes.length - MOST} more groups.`] : [])].join(" ");

  return {
    pick: "x",
    about,
    marks: [...top.marks, ...f.marks, ...under(c, f.plot, boxes.map((b, i) => ({ key: b.name, x: middle(i), text: b.name })), band), ...marks],
    points: boxes.map((b, i) => ({ x: middle(i), y: f.at(b.high) })),
    read: (i) => {
      const b = boxes[i];
      const stats: [string, number][] = [["highest", b.high], ["upper quarter", b.q3], ["median", b.median], ["lower quarter", b.q1], ["lowest", b.low]];
      return { title: b.name, rows: [...stats.map(([name, v]) => ({ name, value: c.numbers.full(v) })), { name: "values", value: String(b.count) }] };
    },
  };
}
