/* A petal for each part, all equally wide. The area shows the value, so the radius grows with its square root. */
import type { Context } from "../engine/context.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";
import { partsOf } from "./round.js";

export function rose(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const top = header(c, [], false);
  const bare = c.axes === false;
  const h = c.height - top.bottom;
  const side = bare ? 4 : Math.min(c.width * 0.24, Math.max(0, ...parts.map((p) => measure(p.name, 12))) + 14);
  const radius = Math.max(8, Math.min(c.width / 2 - side, h / 2 - (bare ? 4 : 22)));
  const [x, y] = [c.width / 2, top.bottom + h / 2];
  const most = parts.reduce((m, p) => Math.max(m, p.value), 0);
  const step = (2 * Math.PI) / Math.max(1, parts.length);
  const reach = (value: number) => (most > 0 ? radius * Math.sqrt(value / most) : 0);

  const rings: Mark[] = bare ? [] : [1 / 3, 2 / 3, 1].map((f) => ({ kind: "slice", key: `ring:${f}`, x, y, r0: radius * f - 1, r1: radius * f, a0: 0, a1: 2 * Math.PI, gap: 0, round: 0, fill: c.ink, opacity: 0.1 }));
  const petals = parts.flatMap((p, i): Mark[] => {
    const petal: Mark = { kind: "slice", key: `petal:${p.id}`, x, y, r0: 0, r1: reach(p.value), a0: i * step, a1: (i + 1) * step, gap: 2.5, round: 4, fill: c.colour(i), item: i, order: i / parts.length, from: { r1: 0 } };
    if (bare) return [petal];
    const angle = (i + 0.5) * step;
    const lean = Math.sin(angle);
    const anchor = Math.abs(lean) < 0.25 ? "middle" : lean > 0 ? "start" : "end";
    return [petal, c.text(`petal-name:${p.id}`, x + (radius + 9) * lean, y - (radius + 12) * Math.cos(angle), fit(p.name, 12, anchor === "middle" ? c.width / 3 : side - 6), { anchor, item: i })];
  });

  return {
    pick: "mark",
    marks: [...top.marks, ...rings, ...petals],
    points: parts.map((p, i) => {
      const [angle, far] = [(i + 0.5) * step, reach(p.value) * 0.65];
      return { x: x + far * Math.sin(angle), y: y - far * Math.cos(angle) };
    }),
    read: (i) => ({ title: parts[i].name, rows: [{ name: "value", value: c.numbers.full(parts[i].value), color: c.colour(i) }] }),
  };
}
