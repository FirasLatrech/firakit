/* A line to measure against. */
import type { Mark } from "../types.js";
import type { Context } from "./context.js";
import type { Plot } from "./frame.js";

export function goalLine(c: Context, at: (value: number) => number, plot: Plot, side = false): Mark[] {
  if (!c.goal) return [];
  if (!Number.isFinite(c.goal.value)) throw new Error("goal.value must be a number");
  const p = at(c.goal.value);
  const text = c.goal.label ?? c.numbers.full(c.goal.value);
  const ends = side ? { xs: [p, p], ys: [plot.y, plot.y + plot.h] } : { xs: [plot.x, plot.x + plot.w], ys: [p, p] };
  return [
    { kind: "line", key: "goal:line", ...ends, stroke: c.ink, width: 1.25, dash: 4, opacity: 0.5 },
    side ? c.text("goal:text", p + 6, plot.y + 6, text, { size: 11, opacity: 0.75 })
      : c.text("goal:text", plot.x + plot.w, p - 9, text, { anchor: "end", size: 11, opacity: 0.75 }),
  ];
}
