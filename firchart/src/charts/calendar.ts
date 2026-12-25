/* A square for every day, in columns of weeks: the darker, the more. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import type { Mark, Rect, Scene } from "../types.js";

const DAY = 864e5;
const LEVELS = [0.28, 0.5, 0.74, 1];
const MOST_WEEKS = 160;
/** 0 for Monday. Day 0 of the clock was a Thursday. */
const weekday = (day: number) => (((day + 3) % 7) + 7) % 7;

export function calendar(c: Context): Scene {
  const t = tableOf(c);
  if (t.at.length && t.kind !== "time") throw new Error("a calendar chart needs a column of dates, such as 2026-01-31");
  const days = new Map<number, number>();
  t.at.forEach((at, i) => {
    const v = t.series[0]?.values[i];
    if (v === null || v === undefined) return;
    const day = Math.floor(at / DAY);
    days.set(day, (days.get(day) ?? 0) + v);
  });
  const top = header(c, [], false);
  const keys = [...days.keys()];
  const last = keys.reduce((a, b) => Math.max(a, b), 0);
  const first = Math.max(keys.reduce((a, b) => Math.min(a, b), last), last - MOST_WEEKS * 7);
  const start = first - weekday(first);
  const weeks = keys.length ? Math.floor((last - start) / 7) + 1 : 0;

  const bare = c.axes === false;
  const [left, head] = bare ? [0, 0] : [28, 16];
  const cell = Math.max(1, Math.min((c.width - left) / Math.max(1, weeks), (c.height - top.bottom - head) / 7));
  const gap = Math.min(3, cell * 0.18);
  const x0 = left + Math.max(0, (c.width - left - weeks * cell) / 2);
  const y0 = top.bottom + head;
  const most = [...days.values()].reduce((a, b) => Math.max(a, b), 0);
  const write = (day: number, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(c.locale, { ...options, timeZone: "UTC" }).format(day * DAY);

  const squares: Mark[] = [];
  const found: { day: number; value: number; x: number; y: number }[] = [];
  const names: Mark[] = [];
  let labelled = -Infinity;
  for (let day = first; keys.length && day <= last; day++) {
    const [col, row] = [Math.floor((day - start) / 7), weekday(day)];
    const [x, y] = [x0 + col * cell, y0 + row * cell];
    const value = days.get(day);
    const r = Math.min(3, (cell - gap) / 3);
    const square: Omit<Rect, "fill"> = { kind: "rect", key: `day:${day}`, x, y, w: cell - gap, h: cell - gap, r: [r, r, r, r], order: col / weeks, from: { opacity: 0 } };
    if (value !== undefined && value > 0) squares.push({ ...square, fill: c.colour(0), opacity: LEVELS[Math.min(3, Math.ceil((value / most) * 4) - 1)], item: found.length });
    else squares.push({ ...square, fill: c.ink, opacity: 0.08, ...(value !== undefined && { item: found.length }) });
    if (value !== undefined) found.push({ day, value, x: x + (cell - gap) / 2, y });
    const newMonth = day === first || new Date(day * DAY).getUTCDate() === 1;
    if (!bare && newMonth && x - labelled > 30 && x + 22 <= c.width) {
      names.push(c.text(`month:${day}`, x, top.bottom + 7, write(day, { month: "short" }), { size: 11 }));
      labelled = x;
    }
  }
  if (!bare && keys.length && cell >= 9) for (const row of [0, 2, 4]) names.push(c.text(`weekday:${row}`, x0 - 7, y0 + row * cell + (cell - gap) / 2, write(start + row, { weekday: "short" }), { anchor: "end", size: 10 }));

  return {
    pick: "mark",
    marks: [...top.marks, ...names, ...squares],
    points: found,
    read: (i) => ({ title: write(found[i].day, { weekday: "short", day: "numeric", month: "short", year: "numeric" }), rows: [{ name: t.series[0].name, value: c.numbers.full(found[i].value), color: c.colour(0) }] }),
  };
}
