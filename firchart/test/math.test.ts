import assert from "node:assert";
import { test } from "node:test";
import { bins } from "../dist/engine/bins.js";
import { linePath } from "../dist/engine/curve.js";
import { scale, ticks } from "../dist/engine/scale.js";
import { squarify } from "../dist/engine/squarify.js";
import { spread } from "../dist/engine/text.js";
import { thin } from "../dist/engine/thin.js";
import { timeTicks, toTime } from "../dist/engine/time.js";

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const list = (n: number, size = 100) => Array.from({ length: n }, () => (random() - 0.5) * size);

test("axes cover the data with round, evenly spaced numbers", () => {
  for (let i = 0; i < 3000; i++) {
    const values = list(1 + Math.floor(random() * 8), 10 ** Math.floor(random() * 12 - 4));
    const s = scale(values, 2 + Math.floor(random() * 8), { zero: random() < 0.5 });
    assert.ok(s.lo <= Math.min(...values) + 1e-9 && s.hi >= Math.max(...values) - 1e-9, `${values} -> ${s.lo}..${s.hi}`);
    const steps = s.ticks.slice(1).map((t, j) => t - s.ticks[j]);
    for (const step of steps) assert.ok(Math.abs(step - steps[0]) <= Math.abs(steps[0]) * 1e-6, `uneven ${s.ticks}`);
    assert.ok(s.ticks.length >= 2 && s.ticks.length <= 20, `${s.ticks.length} ticks`);
  }
  assert.deepStrictEqual(ticks(0, 1, 5), [0, 0.2, 0.4, 0.6, 0.8, 1]);
});

test("a smooth line never passes above or below the two points it joins", () => {
  for (let i = 0; i < 800; i++) {
    const n = 2 + Math.floor(random() * 12);
    const xs = Array.from({ length: n }, (_, j) => j * 10 + random() * 5);
    const ys = list(n);
    const nums = linePath(xs, ys, "smooth").match(/-?[\d.]+(e-?\d+)?/g)!.map(Number);
    for (let k = 1; k < n; k++) {
      const [, c1, , c2] = nums.slice(2 + (k - 1) * 6);
      const [low, high] = [Math.min(ys[k - 1], ys[k]) - 0.02, Math.max(ys[k - 1], ys[k]) + 0.02];
      assert.ok(c1 >= low && c1 <= high && c2 >= low && c2 <= high, `overshoot between ${ys[k - 1]} and ${ys[k]}: ${c1}, ${c2}`);
    }
  }
});

test("treemap areas follow the values, fill the box and do not overlap", () => {
  for (let i = 0; i < 500; i++) {
    const values = Array.from({ length: 1 + Math.floor(random() * 30) }, () => 1 + random() * 1000).sort((a, b) => b - a);
    const total = values.reduce((a, b) => a + b);
    const boxes = squarify(values, { x: 0, y: 0, w: 300, h: 200 });
    boxes.forEach((b, j) => {
      assert.ok(Math.abs(b.w * b.h - (values[j] / total) * 60000) < 0.01);
      assert.ok(b.x >= -1e-6 && b.y >= -1e-6 && b.x + b.w <= 300.000001 && b.y + b.h <= 200.000001);
      for (const o of boxes.slice(j + 1)) assert.ok(Math.min(b.x + b.w, o.x + o.w) - Math.max(b.x, o.x) < 1e-6 || Math.min(b.y + b.h, o.y + o.h) - Math.max(b.y, o.y) < 1e-6);
    });
  }
});

test("every value lands in exactly one bin", () => {
  for (let i = 0; i < 1000; i++) {
    const values = list(1 + Math.floor(random() * 200), 10 ** Math.floor(random() * 8 - 3));
    const out = bins(values);
    assert.strictEqual(out.reduce((sum, b) => sum + b.count, 0), values.length);
    assert.ok(out[0].from <= Math.min(...values) + 1e-9 && out.at(-1)!.to >= Math.max(...values) - 1e-9);
  }
  assert.deepStrictEqual(bins([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5).map((b) => b.count), [2, 2, 2, 2, 3]);
});

test("a thinned series keeps every peak and dip", () => {
  const xs = Array.from({ length: 100000 }, (_, i) => i / 250);
  const ys = list(100000);
  const kept = thin(xs, ys);
  assert.ok(kept.length <= 1700);
  for (const pick of [Math.min, Math.max]) assert.strictEqual(kept.map((i) => ys[i]).reduce((a, b) => pick(a, b)), ys.reduce((a, b) => pick(a, b)));
});

test("dates are read and marked in UTC, and weeks start on Monday", () => {
  assert.strictEqual(toTime("2026-01-31T10:00"), Date.UTC(2026, 0, 31, 10));
  assert.strictEqual(toTime("Jan 5"), undefined);
  const { at, write } = timeTicks(toTime("2026-01-01")!, toTime("2026-03-31")!, 7, "en");
  assert.ok(at.every((t) => new Date(t).getUTCDay() === 1));
  assert.strictEqual(write(at[0]), "Jan 5");
});

test("labels spread apart and stay in order", () => {
  const out = spread([50, 52, 51, 10], 15, 0, 100);
  const sorted = [...out].sort((a, b) => a - b);
  assert.ok(sorted.slice(1).every((v, i) => v - sorted[i] >= 15 - 1e-9));
  assert.ok(out[3] < out[0] && out[0] < out[2] && out[2] < out[1]);
});
