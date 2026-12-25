/* What donut and ring share: a circle with a list beside it, or under it when the chart is narrow. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { type Series, isNumber, need, rowsOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { ChartOptions, Mark } from "../types.js";

export interface Part {
  id: string;
  name: string;
  value: number;
}

/** One named number per part: from a row each, or from the columns when there is only one row. */
export function partsOf(o: ChartOptions, t: { names: string[]; ids: string[]; series: Series[] }): Part[] {
  if (rowsOf(o.data).rows.length === 1 && t.series.length > 1) {
    return t.series.flatMap((s) => (isNumber(s.values[0]) ? [{ id: s.name, name: s.name, value: s.values[0] }] : []));
  }
  if (typeof o.y === "string") need(t.series.map((s) => s.name), o.y, "y");
  return (t.series[0]?.values ?? []).flatMap((value, i) => (value === null || value < 0 ? [] : [{ id: t.ids[i], name: t.names[i], value }]));
}

export interface Circle {
  x: number;
  y: number;
  radius: number;
  marks: Mark[];
}

const SIZE = 13;
const LINE = 26;

/** Finds room for the circle and writes the list: a dot, the name, and `side(part)` in its own column. */
export function circle(c: Context, parts: Part[], side: (part: Part) => string): Circle {
  const top = header(c, [], false);
  const [y, h] = [top.bottom, c.height - top.bottom];
  const listed = (c.legend ?? parts.length > 1) && c.axes !== false;
  const edge = c.axes === false ? 1 : 4;
  if (!listed) return { x: c.width / 2, y: y + h / 2, radius: Math.min(c.width, h) / 2 - edge, marks: top.marks };

  const values = parts.map(side);
  const last = Math.max(0, ...values.map((v) => measure(v, SIZE)));
  const beside = c.width >= h * 1.55;
  const rows = Math.min(parts.length, Math.max(1, Math.floor((beside ? h : h * 0.45) / LINE)));
  const radius = Math.max(8, (beside ? Math.min(h, c.width * 0.5) : Math.min(c.width, h - rows * LINE - 16)) / 2 - edge);
  const widest = Math.max(...parts.map((p) => measure(p.name, SIZE)));
  const room = Math.min(widest, (beside ? c.width - radius * 2 - 48 : c.width) - last - 48);
  const wide = 20 + room + 28 + last;
  const start = beside ? (c.width - radius * 2 - 40 - wide) / 2 : 0; // the circle and its list sit in the middle together
  const [left, first] = beside ? [start + radius * 2 + 40, y + (h - rows * LINE) / 2] : [(c.width - wide) / 2, y + radius * 2 + 20];

  const marks = parts.slice(0, rows).flatMap((p, i): Mark[] => {
    const line = first + LINE * (i + 0.5);
    const more = i === rows - 1 && parts.length > rows ? parts.length - rows + 1 : 0; // no room for all of them: say how many are left
    if (more) return [c.text("list:more", left + 20, line, `+${more} more`, { size: SIZE })];
    return [
      { kind: "dot", key: `legend:${p.id}`, x: left + 5, y: line, r: 5, fill: c.colour(i), item: i },
      c.text(`legend-name:${p.id}`, left + 20, line, fit(p.name, SIZE, room), { size: SIZE, opacity: 0.85, item: i }),
      c.text(`legend-value:${p.id}`, left + wide, line, values[i], { size: SIZE, anchor: "end", weight: 600, opacity: 1, item: i }),
    ];
  });
  return { x: beside ? start + radius + edge : c.width / 2, y: beside ? y + h / 2 : y + radius + edge, radius, marks: [...top.marks, ...marks] };
}

/** The number in the middle, as large as the hole allows. */
export function middle(c: Context, at: Circle, hole: number, value: string, under?: string): Mark[] {
  if (c.axes === false || hole < 24) return [];
  const size = Math.min(34, Math.floor(Math.min(hole * 0.62, (hole * 1.6 * 10) / Math.max(1, measure(value, 10)))));
  const low = under && hole > 44 ? 9 : 0;
  const number = c.text("total", at.x, at.y - low, value, { size, anchor: "middle", weight: 600, opacity: 1 });
  return low ? [number, c.text("total-name", at.x, at.y + size * 0.5 + 6, fit(under!, 12, hole * 1.6), { anchor: "middle" })] : [number];
}
