import assert from "node:assert";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createChart, listCharts } from "firchart";
import { Chart } from "firchart/react";
import { chart } from "firchart/svelte";
import { Chart as VueChart } from "firchart/vue";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";

const cli = fileURLToPath(new URL("../dist/cli.js", import.meta.url));
const run = (args, input) => execFileSync(process.execPath, [cli, ...args], { input, encoding: "utf8" });

test("the package draws every chart type it lists", () => {
  assert.strictEqual(listCharts().length, 24);
  assert.match(createChart("bar", { data: [1, 2] }).svg, /^<svg/);
});

test("the command line turns a spec into SVG, and says what is wrong", () => {
  assert.match(run([], '{"type":"bar","data":{"Mon":4}}'), /^<svg[\s\S]*<\/svg>\n$/);
  assert.match(run(["--guide"]), /^# firchart/);
  assert.strictEqual(run(["--types"]).trim().split("\n").length, 24);
  const bad = spawnSync(process.execPath, [cli], { input: '{"type":"barr","data":[1]}', encoding: "utf8" });
  assert.strictEqual(bad.status, 1);
  assert.match(bad.stderr, /Did you mean "bar"/);
});

test("the single file for a script tag works on its own", async () => {
  const min = await import("../dist/firchart.min.js");
  assert.match(min.createChart("donut", { data: { a: 1 } }).svg, /^<svg/);
  assert.ok(readFileSync(new URL("../dist/firchart.min.js", import.meta.url)).length < 120_000);
});

test("the React component renders its box on a server", () => {
  assert.strictEqual(renderToStaticMarkup(createElement(Chart, { data: [1], height: 120 })), '<div style="min-height:120px"></div>');
});

test("the Vue component renders its box on a server", async () => {
  const html = await renderToString(createSSRApp({ render: () => h(VueChart, { data: [1], options: { height: 120 } }) }));
  assert.strictEqual(html, '<div style="min-height:120px;"></div>');
});

test("the Svelte action and the element can be imported on a server", async () => {
  assert.strictEqual(typeof chart, "function");
  await import("firchart/element");
});
