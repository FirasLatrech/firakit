/* Two numbers against each other, with a third as the size of the dot. */
import { type Context } from "../engine/context.js";
import { frame, placeName, under } from "../engine/frame.js";
import { some } from "../engine/describe.js";
import { header } from "../engine/header.js";
import { place, scale } from "../engine/scale.js";
import { isNumber, need, rowsOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";

export function scatter(c: Context): Scene {
  const { rows, columns } = rowsOf(c.data);
  const numeric = columns.filter((k) => rows.some((row) => isNumber(row[k])));
  if (columns.length && c.x === undefined && c.y === undefined && numeric.length < 2) throw new Error(`a scatter chart needs two columns of numbers. Found: ${numeric.join(", ") || "none"}`);
  const x = need(columns, c.x ?? numeric[0] ?? "", "x");
  const y = need(columns, [c.y ?? numeric.find((k) => k !== x) ?? ""].flat()[0] as string, "y");
  if (c.size !== undefined) need(columns, c.size, "size");
  if (c.group !== undefined) need(columns, c.group, "group");
  const label = columns.find((k) => k !== c.group && typeof rows[0]?.[k] === "string");
  const dots = rows.flatMap((row, i) => (isNumber(row[x]) && isNumber(row[y]) ? [{ row, i, x: row[x] as number, y: row[y] as number }] : []));
  const groups = c.group === undefined ? [] : [...new Set(dots.map((d) => String(d.row[c.group!])))];
  const sizeOf = (d: (typeof dots)[number]) => (c.size !== undefined && isNumber(d.row[c.size]) ? Math.max(0, d.row[c.size] as number) : 0);
  const most = dots.reduce((m, d) => Math.max(m, sizeOf(d)), 0);
  // small charts need small bubbles, or they become one cloud
  const largest = Math.min(16, c.height / 14, c.width / 24);
  // the eye compares areas, so the area follows the value and not the radius
  const radius = (d: (typeof dots)[number]) => (c.size === undefined ? 7 : most ? Math.max(4, largest * Math.sqrt(sizeOf(d) / most)) : 4);

  const top = header(c, groups, c.legend ?? (groups.length > 1 && c.axes !== false));
  const f = frame(c, { values: dots.map((d) => d.y), zero: false, top: top.bottom });
  const edge = c.axes === false ? 0 : 8;
  const s = scale(dots.map((d) => d.x), Math.max(2, f.plot.w / 90));
  const across = place(s, f.plot.x + edge, f.plot.x + f.plot.w - edge);
  const colour = (d: (typeof dots)[number]) => c.colour(groups.length ? groups.indexOf(String(d.row[c.group!])) : 0);
  const drawn = dots.map((d, item) => ({ d, item })).sort((a, b) => radius(b.d) - radius(a.d)); // small dots in front of large ones
  const lines = c.axes === false ? [] : s.ticks.map((tick): Mark => ({ kind: "line", key: `grid-x:${tick}`, xs: [across(tick), across(tick)], ys: [f.plot.y, f.plot.y + f.plot.h], stroke: c.ink, width: 1, opacity: 0.06 }));

  const span = (name: string, values: number[], write: (v: number) => string) => {
    const [lo, hi] = values.reduce(([a, b], v) => [Math.min(a, v), Math.max(b, v)], [Infinity, -Infinity]);
    return `${name || "place"} from ${write(lo)} to ${write(hi)}`;
  };
  const about = !dots.length ? "" : `${dots.length} ${dots.length > 1 ? "points" : "point"}, ${span(x, dots.map((d) => d.x), (v) => placeName(v, c))} and ${span(y, dots.map((d) => d.y), c.numbers.full)}.` +
    (groups.length > 1 ? ` ${groups.length} groups: ${some(groups)}.` : "");

  return {
    pick: "near",
    about,
    reach: 32,
    marks: [
      ...top.marks, ...lines, ...f.marks,
      ...under(c, f.plot, s.ticks.map((tick) => ({ key: String(tick), x: across(tick), text: placeName(tick, c) }))),
      ...drawn.flatMap(({ d, item }): Mark[] => {
        const more = { kind: "dot", x: across(d.x), y: f.at(d.y), fill: colour(d), item, from: { r: 0 }, order: item / dots.length } as const;
        return [{ ...more, key: `disc:${d.i}`, r: radius(d), opacity: 0.35 }, { ...more, key: `dot:${d.i}`, r: Math.min(3, radius(d) * 0.45) }];
      }),
    ],
    points: dots.map((d) => ({ x: across(d.x), y: f.at(d.y) - radius(d) / 2 })),
    read: (i) => {
      const d = dots[i];
      const group = c.group === undefined ? undefined : String(d.row[c.group]);
      return {
        title: label ? String(d.row[label]) : (group ?? `${i + 1}`),
        rows: [
          { name: x, value: placeName(d.x, c), color: colour(d) },
          { name: y, value: c.numbers.full(d.y) },
          ...(c.size === undefined ? [] : [{ name: c.size, value: placeName(sizeOf(d), c) }]),
        ],
      };
    },
  };
}
