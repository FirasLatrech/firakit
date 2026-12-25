/* Closed shapes: rectangles with their own radius on every corner, and slices of a ring. */
import type { Rect, Slice } from "../types.js";
import { round } from "./curve.js";

export function rectPath({ x, y, w, h, r }: Rect): string {
  // corners that share a side shrink together until they fit on it
  const [a, b, d, e] = r;
  const share = Math.min(1, w / (a + b || 1), h / (b + d || 1), w / (d + e || 1), h / (e + a || 1));
  const [tl, tr, br, bl] = r.map((c) => c * Math.max(0, share));
  const corner = (c: number, dx: number, dy: number) => (c > 0 ? `a${round(c)} ${round(c)} 0 0 1 ${round(dx)} ${round(dy)}` : "");
  return `M${round(x + tl)} ${round(y)}H${round(x + w - tr)}${corner(tr, tr, tr)}V${round(y + h - br)}${corner(br, -br, br)}` +
    `H${round(x + bl)}${corner(bl, -bl, -bl)}V${round(y + tl)}${corner(tl, tl, -tl)}Z`;
}

/**
 * A slice of a ring. The gap to its neighbours is equally wide from the hole to the rim, because each side is a line
 * moved by half the gap instead of an angle, and each corner is a circle that touches a side and an arc.
 */
export function slicePath({ x, y, r0, r1, a0, a1, gap, round: want }: Slice): string {
  const sweep = Math.min(a1 - a0, 2 * Math.PI);
  if (sweep <= 0 || r1 <= 0) return "";
  const p = (radius: number, angle: number) => `${round(x + radius * Math.sin(angle))} ${round(y - radius * Math.cos(angle))}`;
  const arc = (radius: number, big: boolean, turn: 0 | 1, to: string) => `A${round(radius)} ${round(radius)} 0 ${big ? 1 : 0} ${turn} ${to}`;

  if (sweep > 2 * Math.PI - 1e-4) {
    const circle = (r: number, turn: 0 | 1) => `M${p(r, 0)}${arc(r, false, turn, p(r, Math.PI))}${arc(r, false, turn, p(r, 0))}Z`;
    return circle(r1, 1) + (r0 > 0 ? circle(r0, 0) : ""); // the hole turns the other way, so it stays empty
  }

  const s = Math.sin(Math.min(sweep, Math.PI) / 2);
  const g = Math.min(gap, (r0 || r1) * sweep * 0.5) / 2; // a thin slice gives up its gap before it disappears
  const fits = [want, (r1 - r0) / 2, (r1 * s - g) / (1 + s), r0 > 0 && s < 1 ? (r0 * s - g) / (1 - s) : Infinity];
  const c = Math.max(0, Math.min(...fits));
  /** Where a side, moved by the gap, stands on a circle around the middle. */
  const side = (radius: number, away: number) => Math.asin(Math.min(1, away / radius));

  const outer = side(r1 - c, g + c);
  const reach1 = Math.sqrt(Math.max(0, (r1 - c) ** 2 - (g + c) ** 2)); // along the side, to where the corner begins
  const foot = (along: number, end: 0 | 1) => p(Math.hypot(along, g), (end ? a1 : a0) + (end ? -1 : 1) * Math.atan2(g, along));
  const rim = a1 - a0 - 2 * outer > Math.PI;
  let d = `M${foot(reach1, 0)}${arc(c, false, 1, p(r1, a0 + outer))}${arc(r1, rim, 1, p(r1, a1 - outer))}${arc(c, false, 1, foot(reach1, 1))}`;
  if (r0 <= 0) return `${d}L${p(g / Math.max(s, 0.1), (a0 + a1) / 2)}Z`;

  const inner = side(r0 + c, g + c);
  const reach0 = Math.sqrt(Math.max(0, (r0 + c) ** 2 - (g + c) ** 2));
  const hole = a1 - a0 - 2 * inner > Math.PI;
  d += `L${foot(reach0, 1)}${arc(c, false, 1, p(r0, a1 - inner))}${arc(r0, hole, 0, p(r0, a0 + inner))}${arc(c, false, 1, foot(reach0, 0))}Z`;
  return d;
}
