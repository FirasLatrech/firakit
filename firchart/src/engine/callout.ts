/* A pinned label: a small pill above one place, with a dashed line down to the axis. */
import type { Mark } from "../types.js";
import type { Context } from "./context.js";
import type { Plot } from "./frame.js";
import { measure } from "./text.js";
import type { Table } from "./table.js";

/** How much room the pill needs above the plot. */
export const PIN = 24;

/** The row a marker points at, by name or by number; -1 when there is none. */
export function placeOf(c: Context, t: Table): number {
  if (!c.marker) return -1;
  const { at } = c.marker;
  if (typeof at === "number") return Number.isInteger(at) && at >= 0 && at < t.at.length ? at : -1;
  return t.ids.indexOf(at);
}

export function callout(c: Context, x: number, y: number, text: string, plot: Plot): Mark[] {
  const w = measure(text, 11) + 18;
  const h = 20;
  const middle = Math.max(w / 2, Math.min(c.width - w / 2, x));
  const top = Math.max(0, y - h - 10);
  return [
    { kind: "line", key: "pin:line", xs: [x, x], ys: [top + h, plot.y + plot.h], stroke: c.callout, width: 1, dash: 3, opacity: 0.55, from: { opacity: 0 }, order: 1 },
    { kind: "rect", key: "pin:pill", x: middle - w / 2, y: top, w, h, r: [h / 2, h / 2, h / 2, h / 2], fill: c.callout, from: { opacity: 0 }, order: 1 },
    c.text("pin:text", middle, top + h / 2, text, { anchor: "middle", size: 11, weight: 600, fill: c.paper, opacity: 1, order: 1 }),
  ];
}
