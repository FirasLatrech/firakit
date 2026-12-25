/* How far along: one ring for each value, on a soft track that shows the whole way. */
import type { Context } from "../engine/context.js";
import { tableOf } from "../engine/table.js";
import type { Mark, Scene } from "../types.js";
import { circle, middle, partsOf } from "./round.js";

export function ring(c: Context): Scene {
  const parts = partsOf(c, tableOf(c));
  const full = c.max ?? 100;
  if (full <= 0) throw new Error("max must be more than 0: it is the full circle");
  const at = circle(c, parts, (p) => c.numbers.full(p.value));
  const n = Math.max(1, parts.length);
  const gap = c.thickness === undefined ? 4 : Math.max(3, c.thickness * 0.8);
  // rings share the outer two thirds, and one alone is not thicker than a finger
  const thick = Math.max(1, Math.min(c.thickness ?? 22, (at.radius * 0.7 - gap * (n - 1)) / n));
  const outer = (i: number) => at.radius - i * (thick + gap);
  const turn = (value: number) => Math.min(1, value / full) * 2 * Math.PI;

  const rings = parts.flatMap((p, i): Mark[] => {
    const shape = { kind: "slice", x: at.x, y: at.y, r0: outer(i) - thick, r1: outer(i), a0: 0, gap: 0, fill: c.colour(i), item: i } as const;
    const track: Mark = { ...shape, key: `track:${p.id}`, a1: 2 * Math.PI, round: 0, opacity: 0.13 };
    const least = (thick / (outer(i) - thick / 2)) * 0.9; // short enough values still show as a round dot
    return p.value > 0 ? [track, { ...shape, key: `ring:${p.id}`, a1: Math.max(least, turn(p.value)), round: thick / 2, from: { a1: 0 }, order: i / n }] : [track];
  });
  const only = parts.length === 1 ? parts[0] : undefined;
  const hole = outer(n - 1) - thick;
  return {
    pick: "mark",
    marks: [...at.marks, ...rings, ...(c.center !== undefined ? middle(c, at, hole, c.center, c.centerLabel)
      : only ? middle(c, at, hole, c.numbers.full(only.value), Number.isNaN(Number(only.name)) ? only.name : undefined) : [])],
    points: parts.map((p, i) => {
      const [angle, far] = [turn(p.value) / 2, outer(i) - thick / 2];
      return { x: at.x + far * Math.sin(angle), y: at.y - far * Math.cos(angle) };
    }),
    read: (i) => ({ title: parts[i].name, rows: [{ name: `of ${c.numbers.full(full)}`, value: c.numbers.full(parts[i].value), color: c.colour(i) }] }),
  };
}
