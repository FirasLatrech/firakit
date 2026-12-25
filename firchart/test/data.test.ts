import assert from "node:assert";
import { test } from "node:test";
import { widest } from "../dist/engine/text.js";
import { createChart, parseData } from "../dist/index.js";

test("data can be typed or pasted", () => {
  assert.deepStrictEqual(parseData("4, 7, , 2"), [4, 7, null, 2]);
  assert.deepStrictEqual(parseData("Mon: 4, Tue: -7.5"), { Mon: 4, Tue: -7.5 });
  assert.deepStrictEqual(parseData("4\n7"), [4, 7]);
  assert.deepStrictEqual(parseData('month\tsales\nJan\t4\n"Feb, early"\t\n'), [{ month: "Jan", sales: 4 }]  .concat([{ month: '"Feb, early"'.slice(1, -1), sales: null as never }]));
  assert.deepStrictEqual(parseData('a,b\n"x ""y""",1e3'), [{ a: 'x "y"', b: 1000 }]);
  assert.deepStrictEqual(parseData('[{"a":1}]'), [{ a: 1 }]);
  assert.throws(() => parseData("hello"));
});

test("names with values may stand on lines of their own, and keep their order", () => {
  const week = { Mon: 4, Tue: 7, Wed: 5 };
  for (const text of ["Mon: 4\nTue: 7\nWed: 5", "Mon: 4,\r\nTue: 7,\r\nWed: 5,", "Mon = 4, Tue = 7\n\nWed = 5", "Mon: 4; Tue: 7; Wed: 5"]) assert.deepStrictEqual(parseData(text), week, text);
  // an object would put 2025 first, and keep only one Mon
  assert.deepStrictEqual(parseData("2026: 4, 2025: 7"), [{ name: "2026", value: 4 }, { name: "2025", value: 7 }]);
  assert.deepStrictEqual(parseData("Mon: 4, Mon: 7"), [{ name: "Mon", value: 4 }, { name: "Mon", value: 7 }]);
  assert.deepStrictEqual([0, 1].map((i) => createChart("bar", { data: parseData("2026: 4, 2025: 7") }).scene.read(i).title), ["2026", "2025"]);
});

test("numbers may look as they do in a spreadsheet", () => {
  assert.deepStrictEqual(parseData("A: $1,200, B: $900"), { A: 1200, B: 900 });
  assert.deepStrictEqual(parseData("A: 1,200,000, B: -1,500.5"), { A: 1200000, B: -1500.5 });
  assert.deepStrictEqual(parseData("A: 45%, B: 5.5 %"), { A: 45, B: 5.5 });
  assert.deepStrictEqual(parseData("A: 4,5; B: 1.200,5"), { A: 4.5, B: 1200.5 });
  assert.deepStrictEqual(parseData("A: 4,5\nB: 7,25"), { A: 4.5, B: 7.25 });
  assert.deepStrictEqual(parseData("$1,200, $900"), [1200, 900]);
  assert.deepStrictEqual(parseData("1,200"), [1, 200], "without a sign a comma separates");
  const sales = (...values: unknown[]) => values.map((v, i) => ({ month: ["Jan", "Feb", "Mar"][i], sales: v }));
  assert.deepStrictEqual(parseData("month\tsales\nJan\t$1,200.50\nFeb\t(300)\nMar\t1\u202f200 €"), sales(1200.5, -300, 1200));
  assert.deepStrictEqual(parseData('month,sales\nJan,"1,200"\nFeb,$2,400'), sales(1200, 2400));
  assert.deepStrictEqual(parseData("time,visits\n10:30,200"), [{ time: "10:30", visits: 200 }]);
  assert.deepStrictEqual(parseData("day,n\n2026-01-31,4"), [{ day: "2026-01-31", n: 4 }]);
});

test("text that is not data gets a message, never an empty chart", () => {
  for (const text of ["hello", "hello\nworld", "Mon 4\nTue 7", "month,sales\nJan,many"]) assert.throws(() => parseData(text), /write numbers/, text);
  assert.throws(() => parseData("month,sales\nJan,1,200"), /line 2 has 3 values and the header has 2/);
});

test("the same name twice still gives every mark a key of its own", () => {
  const names = ["Mon", "Mon", "Mon#2", "Mon", "Mon#2"];
  for (const type of ["bar", "donut", "rank", "waterfall"]) {
    const keys = createChart(type, { data: names.map((day, i) => ({ day, n: i + 1 })) }).scene.marks.map((m) => m.key);
    assert.deepStrictEqual(keys.filter((k, i) => keys.indexOf(k) !== i), [], type);
  }
});

test("long data does not run out of room or time", () => {
  const rows = Array.from({ length: 150000 }, (_, i) => ({ name: `n${i}`, value: (i % 97) + 1 }));
  assert.ok(widest(rows.map((r) => r.name), 12) > 0);
  for (const type of ["bar", "donut"]) createChart(type, { data: rows });
  const start = performance.now();
  createChart("boxplot", { data: rows.map((r, i) => ({ group: i % 5 ? "a" : "b", value: r.value })) });
  assert.ok(performance.now() - start < 2000, "a box plot reads each row once");
});
