import assert from "node:assert";
import { test } from "node:test";
import { spreadOf } from "../dist/charts/boxplot.js";
import { layout } from "../dist/engine/flow.js";
import { pick } from "../dist/engine/pick.js";
import { createChart } from "../dist/index.js";

const clean = (svg: string) => assert.ok(!/NaN|undefined|Infinity/.test(svg), svg.match(/.{40}(NaN|undefined|Infinity).{20}/)?.[0]);
const links = [{ from: "Ads", to: "Site", value: 60 }, { from: "Search", to: "Site", value: 40 }, { from: "Site", to: "Signup", value: 30 }, { from: "Site", to: "Left", value: 70 }];

test("sankey boxes are sized by what passes through them, and a circle is refused", () => {
  const { byName, unit } = layout(links, 0, 200);
  assert.strictEqual(byName.get("Site")!.value, 100);
  assert.ok(Math.abs(byName.get("Ads")!.h - 60 * unit) < 1e-9);
  assert.deepStrictEqual(["Ads", "Site", "Left"].map((n) => byName.get(n)!.depth), [0, 1, 2]);
  assert.throws(() => createChart("sankey", { data: [{ from: "a", to: "b", value: 1 }, { from: "b", to: "a", value: 1 }] }), /circle/);
  const chart = createChart("sankey", { data: links });
  clean(chart.svg);
  chart.scene.points.slice(0, links.length).forEach((p, i) => assert.strictEqual(pick(chart.scene, p.x, p.y), i, `band ${i} is under its own point`));
});

test("a box plot finds quarters, whiskers and outliers", () => {
  const s = spreadOf([1, 2, 3, 4, 5, 6, 7, 8, 9, 100]);
  assert.deepStrictEqual([s.q1, s.median, s.q3, s.low, s.high, s.out], [3.25, 5.5, 7.75, 1, 9, [100]]);
});

test("a calendar puts each day in its week, and adds up repeats", () => {
  const data = [{ date: "2026-01-05", n: 2 }, { date: "2026-01-05", n: 3 }, { date: "2026-01-11", n: 1 }, { date: "2026-01-12", n: 4 }];
  const { scene, svg } = createChart("calendar", { data });
  clean(svg);
  assert.strictEqual(scene.read(0).rows[0].value, "5");
  assert.strictEqual(scene.points[0].x, scene.points[1].x, "Monday and Sunday of one week share a column");
  assert.ok(scene.points[2].x > scene.points[1].x && scene.points[2].y === scene.points[0].y, "the next Monday starts a column");
  assert.throws(() => createChart("calendar", { data: [1, 2] }), /dates/);
});

test("a gauge stays on its dial, and a rose shows values as areas", () => {
  const dial = (v: number) => (createChart("gauge", { data: [v] }).scene.marks.find((m) => m.key === "dial:value") as any)?.a1;
  assert.strictEqual(dial(500), dial(100));
  assert.strictEqual(dial(-5), undefined);
  const petals = createChart("rose", { data: { a: 1, b: 4 } }).scene.marks.filter((m) => m.key.startsWith("petal:")) as any[];
  assert.ok(Math.abs(petals[1].r1 / petals[0].r1 - 2) < 1e-9);
});

test("combo, dumbbell and bullet draw what they are given", () => {
  const rows = [{ m: "Jan", sales: 30, margin: 12, target: 40 }, { m: "Feb", sales: 50, margin: 20, target: 45 }];
  for (const type of ["combo", "dumbbell", "bullet"]) clean(createChart(type, { data: rows }).svg);
  const combo = createChart("combo", { data: rows, y: ["sales", "margin"] }).scene.marks;
  assert.ok(combo.some((m) => m.key === "bar:sales:Jan") && combo.some((m) => m.key === "line:margin:0"));
  assert.throws(() => createChart("combo", { data: rows, lines: "nope" }));
});

test("every chart says what it shows", () => {
  const says = (type: string, data: unknown, more = {}) => createChart(type, { data: data as never, ...more }).summary;
  assert.strictEqual(says("histogram", [3, 12, 14, 15, 28], { bins: 3 }), "Histogram chart. 5 values from 3 to 28, most often 10 to 20 (3 of them).");
  assert.strictEqual(says("histogram", [7, 7]), "Histogram chart. 2 values, always 7.");
  const homes = [{ size: 40, price: 120, city: "Tunis" }, { size: 95, price: 310, city: "Sfax" }];
  assert.strictEqual(says("scatter", homes, { prefix: "$" }), "Scatter chart. 2 points, size from 40 to 95 and price from $120 to $310.");
  assert.match(says("scatter", homes, { group: "city" }), / 2 groups: Tunis and Sfax\.$/);
  assert.strictEqual(says("boxplot", [1, 2, 3, 4, 5].flatMap((v) => [{ team: "A", v }, { team: "B", v: v * 2 }])), "Boxplot chart. A: median 3, half of the values from 2 to 4. B: median 6, half of the values from 4 to 8.");
  const days = [{ d: "2026-01-02", open: 10, high: 14, low: 9, close: 12 }, { d: "2026-01-05", open: 12, high: 13, low: 7, close: 8 }];
  assert.strictEqual(says("candlestick", days), "Candlestick chart. Jan 2 to Jan 5: opened at 10, closed at 8, highest 14 at Jan 2, lowest 7 at Jan 5.");
  assert.strictEqual(says("sankey", links), "Sankey chart. Site to Left 70, Ads to Site 60, Search to Site 40 and Site to Signup 30.");
  for (const type of ["histogram", "scatter", "boxplot", "candlestick", "sankey"]) assert.match(says(type, []), /chart without data\.$/, type);
  assert.throws(() => says("scatter", [{ a: 1 }, { a: 2 }]), /two columns of numbers\. Found: a/);
});
