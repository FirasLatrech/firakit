/* What is under the pointer. It works on geometry, not on elements, so it needs no browser. */
import type { Mark, Scene } from "../types.js";

/** Marks are drawn with small gaps; this closes them for the pointer. */
const SLACK = 2;

function holds(m: Mark, x: number, y: number): boolean {
  if (m.kind === "rect") return x >= m.x - SLACK && x <= m.x + m.w + SLACK && y >= m.y - SLACK && y <= m.y + m.h + SLACK;
  if (m.kind === "area") {
    const i = m.xs.findIndex((end, n) => n > 0 && x >= m.xs[n - 1] && x <= end);
    if (i < 0) return false;
    const t = (x - m.xs[i - 1]) / (m.xs[i] - m.xs[i - 1] || 1);
    const [a, b] = [m.ys, m.base].map((list) => list[i - 1] + (list[i] - list[i - 1]) * t);
    return y >= Math.min(a, b) && y <= Math.max(a, b);
  }
  if (m.kind !== "slice") return false;
  const far = Math.hypot(x - m.x, y - m.y);
  const angle = (Math.atan2(x - m.x, m.y - y) + 2 * Math.PI) % (2 * Math.PI);
  return far >= m.r0 - SLACK && far <= m.r1 + SLACK && angle >= m.a0 && angle <= m.a1;
}

/** The index in `scene.points` for a place in the chart, or -1. */
export function pick(scene: Scene, x: number, y: number): number {
  // from the top down: what is drawn last is what the eye sees
  if (scene.pick === "mark") return [...scene.marks].reverse().find((m) => m.item !== undefined && holds(m, x, y))?.item ?? -1;
  const { reach = Infinity } = scene;
  let [best, least] = [-1, reach];
  scene.points.forEach((p, i) => {
    const far = scene.pick === "x" ? Math.abs(p.x - x) : scene.pick === "y" ? Math.abs(p.y - y) : Math.hypot(p.x - x, p.y - y);
    if (far < least) [best, least] = [i, far];
  });
  return best;
}

/** The drawing while one point is focused: its own marks stay, the others step back. */
export function focus(scene: Scene, point: number): Mark[] {
  if (point < 0 || point >= scene.points.length) return scene.marks;
  const marks = scene.marks.map((m) => (m.item === undefined || m.item === point ? m : { ...m, opacity: (m.opacity ?? 1) * 0.35 }));
  return [...marks, ...(scene.read(point).marks ?? [])];
}
