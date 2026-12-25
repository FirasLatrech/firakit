/* Lines through points. Every function writes the part of a path that follows its first point. */
import type { ChartOptions } from "../types.js";

export const round = (n: number) => Math.round(n * 100) / 100 || 0;
const at = (x: number, y: number) => `${round(x)} ${round(y)}`;

/**
 * The slope at each point, as a weighted harmonic mean of the slopes on both sides (Fritsch and Butland, 1984).
 * It is flat at every peak and dip, so the curve never shows a value higher or lower than the data has.
 */
function slopes(xs: number[], ys: number[]): number[] {
  const last = xs.length - 1;
  // two points at the same x would divide by zero; the sign keeps right-to-left lines right
  const run = xs.slice(1).map((x, i) => x - xs[i] || 1e-6);
  const rise = run.map((w, i) => (ys[i + 1] - ys[i]) / w);
  const m = ys.map((_, i) => {
    if (i === 0 || i === last) return 0;
    const [a, b, w, v] = [rise[i - 1], rise[i], run[i - 1], run[i]];
    return a * b <= 0 ? 0 : (3 * (w + v)) / ((2 * v + w) / a + (v + 2 * w) / b);
  });
  m[0] = last > 1 ? (3 * rise[0] - m[1]) / 2 : rise[0];
  m[last] = last > 1 ? (3 * rise[last - 1] - m[last - 1]) / 2 : rise[0];
  return m;
}

function smooth(xs: number[], ys: number[]): string {
  if (xs.length < 2) return "";
  const m = slopes(xs, ys);
  let d = "";
  for (let i = 1; i < xs.length; i++) {
    const third = (xs[i] - xs[i - 1]) / 3;
    d += `C${at(xs[i - 1] + third, ys[i - 1] + m[i - 1] * third)} ${at(xs[i] - third, ys[i] - m[i] * third)} ${at(xs[i], ys[i])}`;
  }
  return d;
}

function join(xs: number[], ys: number[], curve: ChartOptions["curve"], back = false): string {
  if (curve === "smooth") return smooth(xs, ys);
  let d = "";
  for (let i = 1; i < xs.length; i++) {
    if (curve !== "step") d += `L${at(xs[i], ys[i])}`;
    else d += back ? `V${round(ys[i])}H${round(xs[i])}` : `H${round(xs[i])}V${round(ys[i])}`; // a value holds until the next one
  }
  return d;
}

export const linePath = (xs: number[], ys: number[], curve: ChartOptions["curve"], close?: boolean) =>
  `M${at(xs[0], ys[0])}${join(xs, ys, curve)}${close ? "Z" : ""}`;

/** The shape between a line and its base, drawn along the top and back along the bottom. */
export function areaPath(xs: number[], ys: number[], base: number[], curve: ChartOptions["curve"]): string {
  const [bx, by] = [[...xs].reverse(), [...base].reverse()];
  return `M${at(xs[0], ys[0])}${join(xs, ys, curve)}L${at(bx[0], by[0])}${join(bx, by, curve, true)}Z`;
}
