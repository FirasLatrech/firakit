/* The way from one drawing to the next. Marks move as geometry, so a slice turns and a curve bends instead of melting. */
import type { Mark } from "../types.js";

const LAG = 0.35;
const FIXED = new Set(["item", "order", "size", "weight"]);
const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Fast start, soft landing, and never past the value: a bar that overshoots shows a number that is not true. */
const ease = (t: number) => 1 - (1 - clamp(t)) ** 4;

/** The same row of numbers with another length, so 12 points can turn into 30. */
function stretch(list: number[], length: number): number[] {
  if (list.length === length || !list.length) return list;
  return Array.from({ length }, (_, i) => {
    const place = length < 2 ? 0 : (i / (length - 1)) * (list.length - 1);
    const [low, high] = [list[Math.floor(place)], list[Math.ceil(place)]];
    return low + (high - low) * (place % 1);
  });
}

function mix(a: Mark, b: Mark, t: number): Mark {
  if (t >= 1) return b;
  const out: Record<string, unknown> = { ...b };
  const [was, now] = [a as unknown as Record<string, unknown>, { opacity: 1, ...b } as Record<string, unknown>];
  if ("upto" in was) now.upto ??= 1;
  for (const [key, to] of Object.entries(now)) {
    const start = was[key] ?? (key === "opacity" || key === "upto" ? 1 : undefined);
    if (FIXED.has(key) || start === undefined) continue;
    if (typeof to === "number") out[key] = (start as number) + (to - (start as number)) * t;
    else if (Array.isArray(to)) {
      const from = stretch(start as number[], to.length);
      out[key] = to.map((n: number, i) => from[i] + (n - from[i]) * t);
    }
  }
  return out as unknown as Mark;
}

/** The drawing at `t` (0 to 1) on the way from `before` to `after`. */
export function between(before: Mark[], after: Mark[], t: number, lag = LAG): Mark[] {
  if (t >= 1) return after;
  const leaving = new Map(before.map((m) => [m.key, m]));
  const staying = after.map((m) => {
    const old = leaving.get(m.key);
    const same = old?.kind === m.kind;
    if (same) leaving.delete(m.key);
    const start = same ? old : ({ ...m, ...(m.from ?? { opacity: 0 }) } as Mark);
    return mix(start, m, ease(t * (1 + lag) - (m.order ?? 0) * lag));
  });
  const fade = 1 - clamp(t * 2.5);
  const gone = fade > 0 ? [...leaving.values()].map((m) => ({ ...m, opacity: (m.opacity ?? 1) * fade, key: `-${m.key}` })) : [];
  return [...gone, ...staying];
}
