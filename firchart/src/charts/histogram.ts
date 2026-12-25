/* How often each range of values occurs. It takes raw numbers and does the counting. */
import { bins } from "../engine/bins.js";
import type { Context } from "../engine/context.js";
import { frame, under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { numbers } from "../engine/numbers.js";
import { isNumber, rowsOf, valuesOf, tableOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";

export function histogram(c: Context): Scene {
  const { rows } = rowsOf(c.data);
  const column = [c.y ?? []].flat()[0];
  const values = column ? rows.map((r) => r[column]).filter(isNumber) : valuesOf(tableOf({ ...c, x: undefined }));
  const list = bins(values as number[], c.bins);
  const top = header(c, [], false);
  // counts are plain numbers: the prefix and suffix belong to the values along the bottom
  const counts = { ...c, numbers: numbers({ data: [], locale: c.locale }) };
  const f = frame(counts, { values: list.map((b) => b.count), zero: true, top: top.bottom });
  const band = f.plot.w / Math.max(1, list.length);
  const gap = Math.min(2, band * 0.15);
  const zero = f.at(0);
  const range = (i: number) => `${c.numbers.full(list[i].from)} to ${c.numbers.full(list[i].to)}`;

  const marks = list.flatMap((b, i): Mark[] => (b.count
    ? [{ kind: "rect", key: `bin:${b.from}`, x: f.plot.x + i * band + gap / 2, y: f.at(b.count), w: band - gap, h: zero - f.at(b.count), r: [3, 3, 0, 0], fill: c.colour(0), item: i, order: i / list.length, from: { y: zero, h: 0 } }]
    : []));
  const edges = list.length ? [...list.map((b) => b.from), list[list.length - 1].to] : [];

  const [lo, hi] = (values as number[]).reduce(([a, b], v) => [Math.min(a, v), Math.max(b, v)], [Infinity, -Infinity]);
  const most = list.reduce((best, b, i) => (b.count > list[best].count ? i : best), 0);
  const about = !list.length ? "" : lo === hi ? `${counts.numbers.full(values.length)} values, always ${c.numbers.full(lo)}.`
    : `${counts.numbers.full(values.length)} values from ${c.numbers.full(lo)} to ${c.numbers.full(hi)}, most often ${range(most)} (${counts.numbers.full(list[most].count)} of them).`;

  return {
    pick: "x",
    about,
    marks: [...top.marks, ...f.marks, ...under(c, f.plot, edges.map((e, i) => ({ key: String(e), x: f.plot.x + i * band, text: c.numbers.full(e) }))), ...marks],
    points: list.map((b, i) => ({ x: f.plot.x + (i + 0.5) * band, y: f.at(b.count) })),
    read: (i) => ({ title: range(i), rows: [{ name: "count", value: counts.numbers.full(list[i].count), color: c.colour(0) }] }),
  };
}
