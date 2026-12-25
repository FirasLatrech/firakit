import assert from "node:assert";
import { PARTS, createAvatar, listStyles } from "../dist/index.js";
import { fromWords, guide, readSpec } from "../playground/spec.js";

// the guide names every style, part and choice, and its own example is accepted
const text = guide();
for (const style of listStyles()) {
  assert.ok(text.includes(`### ${style}`));
  for (const [part, choices] of Object.entries(PARTS[style].traits)) assert.ok(text.includes(`- ${part}: ${choices.join(", ")}`), `${style} ${part}`);
}
const example = readSpec(text.slice(text.indexOf("{"), text.indexOf("\n", text.indexOf("{"))));
assert.deepStrictEqual([example.style, example.seed, example.traits.hair, example.background], ["candy", "Sam", "cloud", "#c9e8ff"]);

// an answer in a code block, with talk around it
const wrapped = readSpec('Here you are:\n```json\n{ "style": "pop", "seed": "Ada", "traits": { "gear": "astronaut" } }\n```\nEnjoy!');
assert.strictEqual(wrapped.traits.gear, "astronaut");
assert.ok(createAvatar(wrapped.style, wrapped).svg.startsWith("<svg"));

// accessories that were not asked for stay off, for every seed; what was asked for is kept
for (let i = 0; i < 200; i++) {
  const { traits } = readSpec(JSON.stringify({ style: "ink", seed: `s${i}`, traits: { hair: "bob" } }));
  assert.deepStrictEqual([traits.hair, traits.hat, traits.glasses, traits.beard, traits.extra], ["bob", "none", "none", "none", "none"]);
}
const both = readSpec('{ "style": "ink", "traits": { "hair": "bob", "hat": "cap" } }').traits;
assert.deepStrictEqual([both.hair, both.hat], ["bob", "cap"]);

// anything wrong is refused with a sentence that says what to use instead
const refused: [string, RegExp][] = [
  ["hello", /not complete JSON/],
  ['{ "style": "ink", ', /not complete JSON/],
  ['{ "style": "oil" }', /no style "oil".*ink, pop, candy, freckle/],
  ['{ "style": "constructor" }', /no style/],
  ['{ "colour": "red" }', /no "colour".*style, seed, traits, background/],
  ['{ "style": "ink", "traits": { "wings": "big" } }', /no part called "wings".*hair/],
  ['{ "style": "ink", "traits": { "constructor": "x" } }', /no part called/],
  ['{ "style": "ink", "traits": { "hair": "green" } }', /not a choice for hair in ink.*bob/],
  ['{ "style": "ink", "traits": { "hair": 5 } }', /not a choice/],
  ['{ "style": "ink", "traits": ["hair"] }', /must be an object/],
  ['{ "seed": 5 }', /short name/],
  ['{ "background": "\\"/><script>alert(1)</script>" }', /./],
];
for (const [bad, reason] of refused) assert.throws(() => readSpec(bad), { message: reason }, bad);

// a sentence is drawn without any AI, in the style that understands most of it, or the one it names
const curls = fromWords("curly blue hair, glasses, pink background");
assert.deepStrictEqual([curls.unknown, curls.background, curls.traits.tone === "blue" || curls.traits.tone === "sky"], [[], "#ffc2d4", true]);
assert.strictEqual(fromWords("an astronaut").style, "pop");
assert.strictEqual(fromWords("freckle style with a beanie").style, "freckle");
assert.strictEqual(fromWords("happy with glasses", ["candy"]).style, "candy", "a style on the board is tried first");
assert.deepStrictEqual(fromWords("ink, a dragon").unknown, ["dragon"]);
assert.strictEqual(fromWords("dragon wings").asked, false);

console.log("spec checks passed ✔");
