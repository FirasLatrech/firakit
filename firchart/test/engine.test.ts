import assert from "node:assert";
import { test } from "node:test";
import { focus, pick } from "../dist/engine/pick.js";
import { slicePath } from "../dist/engine/shapes.js";
import { between } from "../dist/engine/tween.js";
import { createChart } from "../dist/index.js";

test("a move starts at the old drawing and ends exactly on the new one", () => {
  const a = createChart("bar", { data: { x: 1, y: 2 } }).scene.marks;
  const b = createChart("bar", { data: { y: 5, z: 3 } }).scene.marks;
  assert.strictEqual(between(a, b, 1), b);
  for (let t = 0; t < 1; t += 0.05) assert.ok(!/NaN|undefined/.test(JSON.stringify(between(a, b, t))), `t=${t}`);
  const half = between(a, b, 0.5).find((m) => m.key === "bar:value:y") as any;
  const [from, to] = [a, b].map((list) => (list.find((m) => m.key === "bar:value:y") as any).h);
  assert.ok(half.h >= Math.min(from, to) && half.h <= Math.max(from, to), "no overshoot: it never shows a value that is not true");
});

test("the pointer finds what is under it", () => {
  const donut = createChart("donut", { data: { a: 1, b: 1 } }).scene;
  donut.points.forEach((p, i) => assert.strictEqual(pick(donut, p.x, p.y), i));
  assert.strictEqual(pick(donut, -50, -50), -1);
  assert.strictEqual(focus(donut, -1), donut.marks);
});

test("slices stay drawable at every size", () => {
  for (const sweep of [0.001, 0.05, 1, 3.2, 6, 2 * Math.PI])
    for (const [r0, r1] of [[0, 50], [30, 50], [49, 50], [0, 2]])
      assert.ok(!/NaN|Infinity/.test(slicePath({ kind: "slice", key: "s", x: 50, y: 50, r0, r1, a0: 0, a1: sweep, gap: 3, round: 6, fill: "red" })), `${sweep} ${r0} ${r1}`);
});
