// Writes schema.json from the same table that checks specs, so the two cannot differ.
import { writeFileSync } from "node:fs";
import { listCharts } from "./dist/index.js";
import { OPTIONS } from "./dist/spec.js";

const text = { type: "string" };
const names = { anyOf: [text, { type: "array", items: text }] };
const shapes = {
  "text": text, "true or false": { type: "boolean" }, "a number": { type: "number" }, "text or a list of text": names,
};
const properties = { type: { enum: listCharts() } };
for (const [key, [says]] of Object.entries(OPTIONS)) {
  const range = /^a number from (\S+) to (\S+)$/.exec(says);
  if (range) properties[key] = { type: "number", minimum: Number(range[1]), maximum: Number(range[2]) };
  else if (shapes[says]) properties[key] = shapes[says];
}
properties.data = { anyOf: [{ type: "array" }, { type: "object" }, text], description: "Numbers, {name: number}, or rows of objects" };
properties.curve = { enum: ["smooth", "straight", "step"] };
properties.marker = { type: "object", properties: { at: { anyOf: [text, { type: "number" }] }, text }, required: ["at"] };
properties.goal = { type: "object", properties: { value: { type: "number" }, label: text }, required: ["value"] };

const schema = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  title: "A firchart chart",
  type: "object",
  properties,
  required: ["type", "data"],
  additionalProperties: false,
};
writeFileSync(new URL("./schema.json", import.meta.url), `${JSON.stringify(schema, null, 2)}\n`);
