import assert from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { chartFromSpec, listCharts, readSpec } from "../dist/index.js";
import { OPTIONS } from "../dist/spec.js";

const here = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const examples = [...here("llms.txt").matchAll(/```json\n([\s\S]*?)```/g)].map((m) => m[1]);

test("every example in llms.txt draws, and every type has one", () => {
  const seen = new Set<string>();
  for (const example of examples) {
    const spec = JSON.parse(example);
    const { svg } = chartFromSpec(spec);
    assert.ok(!/NaN|undefined|Infinity/.test(svg), `${spec.type}: ${svg.match(/.{30}(NaN|undefined|Infinity).{20}/)?.[0]}`);
    seen.add(spec.type);
  }
  assert.deepStrictEqual(listCharts().filter((type) => !seen.has(type)), []);
});

test("schema.json matches the engine", () => {
  const schema = JSON.parse(here("schema.json"));
  assert.deepStrictEqual(schema.properties.type.enum, listCharts());
  assert.deepStrictEqual(Object.keys(schema.properties).sort(), ["type", ...Object.keys(OPTIONS)].sort());
});

test("a spec is read out of an answer, and mistakes are named", () => {
  const answer = 'Here you go:\n```json\n{ "type": "bar", "data": "Mon: 4, Tue: 7", "options": { "labels": true }, "goal": null }\n```\nEnjoy!';
  const { type, options } = readSpec(answer);
  assert.strictEqual(type, "bar");
  assert.deepStrictEqual(options, { data: { Mon: 4, Tue: 7 }, labels: true });
  const fails = (spec: unknown, message: RegExp) => assert.throws(() => readSpec(spec as object), message);
  fails("no chart here", /no JSON object/);
  fails('{ "type": "bar", }', /not valid JSON/);
  fails({ type: "barr", data: [1] }, /Did you mean "bar"/);
  fails({ type: "bar" }, /"data" is missing/);
  fails({ type: "bar", data: [1], colour: "red" }, /Did you mean "colors"/);
  fails({ type: "bar", data: [1], radius: "5" }, /"radius" must be a number/);
  fails({ type: "histogram", data: [1], bins: 1e9 }, /"bins" must be a number from 1 to 200/);
  fails({ type: "bar", data: [1], format: "x" }, /unknown option "format"/);
});

test("nothing in a spec becomes markup", () => {
  const attack = '"><script>alert(1)</script>';
  const { svg } = chartFromSpec({ type: "bar", data: { [attack]: 1 }, title: attack, font: attack, prefix: attack, labels: true });
  assert.ok(!svg.includes("<script"));
  assert.throws(() => chartFromSpec({ type: "bar", data: [1], colors: attack }), /colour/);
});
