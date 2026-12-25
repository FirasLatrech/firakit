import assert from "node:assert";
import { test } from "node:test";
import { createChart, listCharts } from "../dist/index.js";

const rows = ["Jan", "Feb", "Mar", "Apr"].map((month, i) => ({ month, a: [4, 9, 6, 12][i], b: [3, -5, 8, 2][i], open: 5 + i, high: 12, low: 2, close: 9 - i }));
const odd: Record<string, unknown> = {
  empty: [], one: [5], zeros: [0, 0, 0], negative: [-3, -8, -1], gaps: [1, null, null, 4, null], huge: [1e15, 2e15], tiny: [0.00001, 0.00002], same: [7, 7, 7], rows,
};
const marks = (type: string, data: unknown, more = {}) => createChart(type, { data: data as never, ...more }).scene.marks;
const rects = (type: string, data: unknown, more = {}, key = "bar:") => marks(type, data, more).filter((m) => m.kind === "rect" && m.key.startsWith(key)) as any[];

test("every chart type draws odd data without broken numbers", () => {
  for (const type of listCharts())
    for (const [name, data] of Object.entries(odd)) {
      // these need a shape of their own, and have their own tests
      if ((type === "radar" && name !== "rows") || (["candlestick", "calendar", "sankey"].includes(type) && name !== "empty")) continue;
      if (type === "dumbbell" && name !== "rows" && name !== "empty") continue;
      for (const size of [{}, { width: 40, height: 30 }, { axes: false }, { labels: true, stacked: true, horizontal: true, track: true }]) {
        const chart = createChart(type, { data: data as never, ...size });
        assert.ok(!/NaN|undefined|Infinity/.test(chart.svg), `${type} ${name} ${JSON.stringify(size)}: ${chart.svg.match(/.{40}(NaN|undefined|Infinity).{20}/)?.[0]}`);
        for (let i = 0; i < chart.scene.points.length; i++) assert.ok(!/NaN|Infinity/.test(JSON.stringify([chart.scene.points[i], chart.scene.read(i)])), `${type} ${name} point ${i}`);
      }
    }
});

test("bars are as long as their values", () => {
  const [a, b, c] = rects("bar", [10, 20, 40]);
  assert.ok(Math.abs(b.h / a.h - 2) < 0.001 && Math.abs(c.h / a.h - 4) < 0.001);
  assert.strictEqual(a.y + a.h, c.y + c.h, "one baseline");
});

test("stacked bars reach the total, and tracks fill only what is left", () => {
  const data = [{ n: "x", a: 30, b: 70 }, { n: "y", a: 10, b: 20 }];
  const bars = rects("bar", data, { stacked: true });
  const [ax, ay, bx] = [bars[0], bars[1], bars[2]];
  const height = (lower: any, upper: any) => lower.y + lower.h - upper.y;
  assert.ok(Math.abs(height(ax, bx) / height(ay, bars[3]) - 100 / 30) < 0.01);
  const tracks = rects("bar", [2, 8], { track: true }, "track:");
  assert.strictEqual(tracks.length, 1, "the tallest bar has no room left");
  assert.ok(tracks[0].hatch && tracks[0].h > 0);
});

test("shares add up to the whole", () => {
  const data = { A: 2235, B: 1247 };
  assert.match(createChart("split", { data }).svg, /A: 64\.2%[\s\S]*B: 35\.8%/);
  const slices = marks("donut", { a: 1, b: 2, c: 3 }).filter((m: any) => m.key.startsWith("rim:")) as any[];
  assert.ok(Math.abs(slices.at(-1).a1 - 2 * Math.PI) < 1e-9);
  assert.ok(Math.abs((slices[1].a1 - slices[1].a0) / (slices[0].a1 - slices[0].a0) - 2) < 1e-9);
  const [x, y] = rects("split", data);
  assert.ok(Math.abs(x.w / y.w - 2235 / 1247) < 0.001);
});

test("a waterfall ends on the sum, and a funnel compares with its first step", () => {
  const water = createChart("waterfall", { data: { Start: 100, New: 40, Lost: -25 } }).scene;
  assert.deepStrictEqual(water.read(3).rows, [{ name: "total", value: "115", color: water.read(3).rows[0].color }]);
  const funnel = createChart("funnel", { data: { Visit: 1000, Signup: 250, Paid: 50 } }).scene;
  assert.deepStrictEqual(funnel.read(2).rows.map((r) => r.value), ["50", "5%", "20%"]);
});

test("a candle's wick always covers its body", () => {
  const scene = createChart("candlestick", { data: [{ d: "2026-01-02", open: 10, high: 9, low: 11, close: 12 }] }).scene;
  assert.deepStrictEqual(scene.read(0).rows.map((r) => r.value), ["10", "12", "10", "12"]);
});

test("hidden series are not drawn, and keep their colour and legend entry", () => {
  const all = createChart("line", { data: rows, y: ["a", "b"], legend: true });
  const one = createChart("line", { data: rows, y: ["a", "b"], legend: true, hidden: ["a"] });
  assert.strictEqual(one.scene.legend!.length, 2);
  assert.ok(one.scene.marks.every((m) => !m.key.startsWith("line:a")));
  const colour = (c: typeof all) => (c.scene.marks.find((m) => m.key === "line:b:0") as any).stroke;
  assert.strictEqual(colour(one), colour(all));
});

test("a goal is always inside the axis", () => {
  const goal = marks("bar", [1, 2], { goal: { value: 50, label: "Goal" } }).find((m) => m.key === "goal:line") as any;
  assert.ok(goal.ys[0] >= 0 && goal.ys[0] < 40);
});

test("text from data and options cannot become markup", () => {
  const bad = '"><script>alert(1)</script>';
  for (const type of ["bar", "donut", "rank", "treemap", "heat"]) assert.ok(!createChart(type, { data: { [bad]: 3 }, title: bad, prefix: bad }).svg.includes("<script"), type);
  for (const key of ["ink", "paper", "callout", "negative"]) assert.throws(() => createChart("bar", { data: [1], [key]: bad }), key);
  assert.throws(() => createChart("bar", { data: [1], colors: ["url(https://example.com/x)"] }));
  assert.throws(() => createChart("bar", { data: [1], width: -1 }));
});

test("data can be typed or pasted", async () => {
  const { parseData } = await import("../dist/data.js");
  assert.deepStrictEqual(parseData("4, 7, , 2"), [4, 7, null, 2]);
  assert.deepStrictEqual(parseData("Mon: 4, Tue: -7.5"), { Mon: 4, Tue: -7.5 });
  assert.deepStrictEqual(parseData("4\n7"), [4, 7]);
  assert.deepStrictEqual(parseData('month\tsales\nJan\t4\n"Feb, early"\t\n'), [{ month: "Jan", sales: 4 }]  .concat([{ month: '"Feb, early"'.slice(1, -1), sales: null as never }]));
  assert.deepStrictEqual(parseData('a,b\n"x ""y""",1e3'), [{ a: 'x "y"', b: 1000 }]);
  assert.deepStrictEqual(parseData('[{"a":1}]'), [{ a: 1 }]);
  assert.throws(() => parseData("hello"));
});
