/* Prices over time: a thin wick from low to high, a body from open to close. */
import type { Context } from "../engine/context.js";
import { frame, under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { isNumber, rowsOf, sorted, tableOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";

const PARTS = ["open", "high", "low", "close"] as const;

export function candle(c: Context): Scene {
  const { columns } = rowsOf(c.data);
  const missing = PARTS.filter((p) => !columns.includes(p));
  if (columns.length && missing.length) throw new Error(`a candlestick chart needs the columns ${PARTS.join(", ")}. Missing: ${missing.join(", ")}`);
  const t = sorted(tableOf({ ...c, y: columns.length ? [...PARTS] : [], hidden: [] }));
  const days = t.at.flatMap((_, i) => {
    const [open, high, low, close] = t.series.map((s) => s.values[i]);
    // a high below the body, or a low above it, would be a lie: the wick always covers both
    return [open, high, low, close].every(isNumber)
      ? [{ id: t.ids[i], name: t.names[i], open: open!, close: close!, high: Math.max(high!, open!, close!), low: Math.min(low!, open!, close!) }]
      : [];
  });
  const top = header(c, [], false);
  const f = frame(c, { values: days.flatMap((d) => [d.high, d.low]), zero: false, top: top.bottom });
  const band = f.plot.w / Math.max(1, days.length);
  const thick = Math.max(1, Math.min(c.thickness ?? 14, band * 0.66));
  const middle = (i: number) => f.plot.x + band * (i + 0.5);
  const colour = (i: number) => (days[i].close >= days[i].open ? c.colour(0) : (c.negative ?? c.colour(1)));

  const marks = days.flatMap((d, i): Mark[] => {
    const [a, b] = [f.at(d.open), f.at(d.close)];
    const flat = f.at((d.open + d.close) / 2);
    return [
      { kind: "line", key: `wick:${d.id}`, xs: [middle(i), middle(i)], ys: [f.at(d.high), f.at(d.low)], stroke: colour(i), width: 1.5, item: i, from: { ys: [flat, flat] } },
      { kind: "rect", key: `body:${d.id}`, x: middle(i) - thick / 2, y: Math.min(a, b), w: thick, h: Math.max(1.5, Math.abs(b - a)), r: [2, 2, 2, 2], fill: colour(i), item: i, order: i / days.length, from: { y: flat, h: 0 } },
    ];
  });

  const [first, last] = [days[0], days[days.length - 1]];
  const [high, low] = [days.reduce((a, d) => (d.high > a.high ? d : a), first), days.reduce((a, d) => (d.low < a.low ? d : a), first)];
  const write = c.numbers.full;
  const about = !days.length ? "" : `${first.name}${days.length > 1 ? ` to ${last.name}` : ""}: opened at ${write(first.open)}, closed at ${write(last.close)}` +
    (days.length > 1 ? `, highest ${write(high.high)} at ${high.name}, lowest ${write(low.low)} at ${low.name}.` : `, highest ${write(first.high)}, lowest ${write(first.low)}.`);

  return {
    pick: "x",
    about,
    marks: [...top.marks, ...f.marks, ...under(c, f.plot, days.map((d, i) => ({ key: d.id, x: middle(i), text: d.name }))), ...marks],
    points: days.map((d, i) => ({ x: middle(i), y: f.at(d.high) })),
    read: (i) => ({ title: days[i].name, rows: PARTS.map((p) => ({ name: p, value: c.numbers.full(days[i][p]), color: p === "close" ? colour(i) : undefined })) }),
  };
}
