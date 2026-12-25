/* The title and the legend above a chart. */
import type { Key, Mark } from "../types.js";
import { FONT, type Context } from "./context.js";
import { fit, measure } from "./text.js";

const ROW = 20;

/** Draws them from the top and says where the chart itself may begin. */
export function header(c: Context, names: string[], legend: boolean, off: (boolean | undefined)[] = []): { marks: Mark[]; bottom: number; legend: Key[] } {
  const keys: Key[] = [];
  const marks: Mark[] = [];
  let y = 0;
  if (c.title) {
    marks.push(c.text("title", 0, 10, fit(c.title, 15, c.width), { size: 15, weight: 600, opacity: 1 }));
    y = 30;
  }
  if (!legend) return { marks, bottom: y, legend: keys };
  let x = 0;
  names.forEach((name, i) => {
    const text = fit(name, FONT, c.width - 16);
    const wide = 16 + measure(text, FONT);
    if (x > 0 && x + wide > c.width) [x, y] = [0, y + ROW];
    marks.push({ kind: "dot", key: `legend:${name}`, x: x + 5, y: y + 8, r: 4.5, fill: c.colour(i), ...(off[i] && { opacity: 0.25 }) });
    marks.push(c.text(`legend-name:${name}`, x + 16, y + 8, text, { opacity: off[i] ? 0.35 : 0.8 }));
    keys.push({ name, x, y: y - 2, w: wide, h: ROW });
    x += wide + 16;
  });
  return { marks, bottom: y + ROW + 8, legend: keys };
}
