/* Parts of a whole. The slice is soft and its rim is solid, like the bars. */
import type { Context } from "../engine/context.js";
import { checkNumber } from "../safe.js";
import { tableOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";
import { circle, middle, partsOf } from "./round.js";

const RIM = 6;

export function donut(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  const percent = new Intl.NumberFormat(c.locale, { style: "percent", maximumFractionDigits: 1 });
  const share = (value: number) => percent.format(total ? value / total : 0);
  const at = circle(c, parts, (p) => share(p.value));
  const hole = at.radius * Math.min(0.9, Math.max(0, checkNumber("hole", c.hole) ?? 0.64));

  let turn = 0;
  const angles = parts.map((p) => {
    const a0 = turn;
    turn += total ? (p.value / total) * 2 * Math.PI : 0;
    return [a0, turn];
  });
  const shape = { kind: "slice", x: at.x, y: at.y, gap: 3 } as const;
  const rim = Math.min(RIM, (at.radius - hole) / 2);
  const slices = parts.flatMap((p, i): Mark[] => {
    const [a0, a1] = angles[i];
    if (!p.value) return [];
    const more = { ...shape, a0, a1, fill: c.colour(i), item: i, from: { a0: 0, a1: 0 } };
    return [
      { ...more, key: `slice:${p.id}`, r0: hole, r1: at.radius - rim - 2, round: 4, opacity: 0.4 },
      { ...more, key: `rim:${p.id}`, r0: at.radius - rim, r1: at.radius, round: 2 },
    ];
  });
  const empty: Mark[] = total ? [] : [{ ...shape, key: "empty", r0: hole, r1: at.radius, a0: 0, a1: 2 * Math.PI, round: 0, fill: c.ink, opacity: 0.1 }];

  return {
    pick: "mark",
    marks: [...at.marks, ...empty, ...slices, ...middle(c, at, hole, c.center ?? c.numbers.full(total), c.centerLabel ?? "total")],
    points: angles.map(([a0, a1]) => {
      const far = (hole + at.radius) / 2;
      return { x: at.x + far * Math.sin((a0 + a1) / 2), y: at.y - far * Math.cos((a0 + a1) / 2) };
    }),
    read: (i) => ({ title: parts[i].name, rows: [{ name: share(parts[i].value), value: c.numbers.full(parts[i].value), color: c.colour(i) }] }),
  };
}
