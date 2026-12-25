/* One value on a dial, between min (default 0) and max (default 100). */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

/** The dial opens 120 degrees to each side of the top. */
const OPEN = (2 * Math.PI) / 3;

export function gauge(c: Context): Scene {
  const t = tableOf(c);
  const found = t.series[0]?.values.findIndex((v) => v !== null) ?? -1;
  const value = found < 0 ? undefined : t.series[0].values[found]!;
  const name = c.centerLabel ?? (found < 0 || !Number.isNaN(Number(t.names[found])) ? "" : t.names[found]);
  const [lo, hi] = [c.min ?? 0, c.max ?? 100];
  if (hi <= lo) throw new Error("max must be more than min");

  const top = header(c, [], false);
  const bare = c.axes === false;
  const h = c.height - top.bottom;
  const foot = bare ? 4 : 28;
  // the dial is one and a half radii tall: a full one above the middle and half of one below
  const r = Math.max(8, Math.min((c.width - 8) / 2, (h - foot - 4) / 1.5));
  const [x, y] = [c.width / 2, top.bottom + 4 + r + Math.max(0, (h - foot - 4 - 1.5 * r) / 2)];
  const thick = Math.max(2, Math.min(c.thickness ?? Math.min(22, r * 0.2), r - 2));
  const share = value === undefined ? 0 : Math.min(1, Math.max(0, (value - lo) / (hi - lo)));
  const dial = { kind: "slice", x, y, r0: r - thick, r1: r, a0: -OPEN, gap: 0, round: thick / 2 } as const;

  const marks: Mark[] = [{ ...dial, key: "dial:track", a1: OPEN, fill: c.ink, opacity: 0.11 }];
  if (share > 0) marks.push({ ...dial, key: "dial:value", a1: -OPEN + Math.max(thick / (r - thick / 2), share * 2 * OPEN), fill: c.colour(0), from: { a1: -OPEN } });
  if (!bare && value !== undefined) {
    const text = c.numbers.full(value);
    const size = Math.floor(Math.min(38, r * 0.42, ((r - thick) * 1.6 * 10) / Math.max(1, measure(text, 10))));
    marks.push(c.text("dial:number", x, y - (name ? 6 : 0), text, { size, anchor: "middle", weight: 600, opacity: 1 }));
    if (name) marks.push(c.text("dial:name", x, y + size * 0.55 + 4, fit(name, 12, r * 1.3), { anchor: "middle" }));
    const end = (r - thick / 2) * Math.sin(OPEN);
    const low = y + (r - thick / 2) / 2 + thick / 2 + 12;
    marks.push(c.text("dial:min", x - end, low, c.numbers.full(lo), { anchor: "middle", size: 11 }), c.text("dial:max", x + end, low, c.numbers.full(hi), { anchor: "middle", size: 11 }));
  }
  return {
    pick: "near",
    reach: r,
    marks: [...top.marks, ...marks],
    points: value === undefined ? [] : [{ x, y: y - r + thick / 2 }],
    read: () => ({ title: name || "value", rows: [{ name: `${c.numbers.full(lo)} to ${c.numbers.full(hi)}`, value: c.numbers.full(value!), color: c.colour(0) }] }),
  };
}
