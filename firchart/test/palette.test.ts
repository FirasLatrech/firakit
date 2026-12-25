import assert from "node:assert";
import { test } from "node:test";
import { PALETTES, textOn } from "../dist/engine/palette.js";

const lin = (hex: string) => [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const light = ([r, g, b]: number[]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const contrast = (a: string, b: string) => { const [x, y] = [light(lin(a)), light(lin(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function oklab([r, g, b]: number[]) {
  const [l, m, s] = [[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]].map((k) => Math.cbrt(k[0] * r + k[1] * g + k[2] * b));
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
// Machado, Oliveira and Fernandes, 2009: what red-blind and green-blind eyes receive
const BLIND = [[[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]], [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]]];
const see = (m: number[][], c: number[]) => m.map((k) => Math.min(1, Math.max(0, k[0] * c[0] + k[1] * c[1] + k[2] * c[2])));
const apart = (a: number[], b: number[]) => 100 * Math.hypot(...oklab(a).map((v, i) => v - oklab(b)[i]));

test("the contrast palette reads on light and dark pages, and for red- and green-blind readers", () => {
  const all = PALETTES.contrast;
  all.forEach((a, i) => {
    assert.ok(contrast(a, "#ffffff") >= 3 && contrast(a, "#0f1012") >= 3, a);
    for (const b of all.slice(i + 1)) for (const m of BLIND) assert.ok(apart(see(m, lin(a)), see(m, lin(b))) >= 11, `${a} and ${b}`);
  });
});

test("text on a colour is the one that reads better", () => {
  assert.strictEqual(textOn("#2f6bff"), "#ffffff");
  assert.strictEqual(textOn("#a3bdff"), "#0e1a3a");
  assert.strictEqual(textOn("var(--c1)"), "#ffffff");
  const greys = Array.from({ length: 256 }, (_, i) => `#${i.toString(16).padStart(2, "0").repeat(3)}`);
  for (const colour of [...Object.values(PALETTES).flat(), ...greys]) {
    const [chosen, other] = textOn(colour) === "#ffffff" ? ["#ffffff", "#0e1a3a"] : ["#0e1a3a", "#ffffff"];
    assert.ok(contrast(colour, chosen) > contrast(colour, other) - 0.05, colour);
  }
});
