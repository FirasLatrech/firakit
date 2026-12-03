import assert from "node:assert";
import { PARTS, createAvatar } from "../dist/index.js";
import { describe } from "../playground/describe.js";

const face = (style: string, traits: Record<string, string> = {}) =>
  ({ style, seed: "x", traits: { ...PARTS[style].pick("x"), ...traits }, background: "none" });

// one sentence, every style: colour goes to the noun after it, and results are real choices
for (const style of Object.keys(PARTS)) {
  const r = describe("curly blue hair, glasses, sad", face(style));
  for (const [key, value] of Object.entries(r.traits)) assert.ok(PARTS[style].traits[key].includes(value as string), `${style} ${key}=${value}`);
  assert.ok(["curly", "afro", "cloud", "ringlets", "curls", "mop"].includes(r.traits.hair), `${style} hair`);
  assert.ok(["frown", "flat"].includes(r.traits.mouth) || !PARTS[style].traits.mouth.includes("frown"), `${style} mouth`);
  assert.ok(createAvatar(style, { seed: "x", traits: r.traits }).svg.startsWith("<svg"));
  assert.deepStrictEqual(describe("curly blue hair, glasses, sad", face(style)).traits, r.traits, "stable");
}
const ink = describe("no glasses and no beard", face("ink", { glasses: "round", beard: "full" }));
assert.deepStrictEqual([ink.traits.glasses, ink.traits.beard], ["none", "none"]);
assert.strictEqual(describe("pink background", face("ink")).background, "#ffc2d4");
assert.strictEqual(describe("remove the background", { ...face("ink"), background: "#ffffff" }).background, "none");
assert.strictEqual(describe("dark skin", face("candy")).traits.skin, "deep");
assert.strictEqual(describe("pink hair", face("candy")).traits.tone, "pink");
assert.strictEqual(describe("blonde", face("freckle")).traits.tone, "yellow");
// asking for hair takes off the headgear that would hide it; asking for both keeps both
assert.strictEqual(describe("mop hair", face("pop", { gear: "robot" })).traits.gear, "none");
assert.strictEqual(describe("astronaut with curly hair", face("pop")).traits.gear, "astronaut");
assert.deepStrictEqual(describe("purple dragon wings", face("candy")).unknown, ["dragon", "wings"]);
assert.strictEqual(describe("", face("ink")).asked, false);
for (const odd of ["constructor", "__proto__ toString", "none"]) assert.strictEqual(describe(odd, face("ink")).asked, false, odd);

// depth: off by default; on, it only adds wrappers, and a turn of 0 leaves the drawing as it was
for (const style of Object.keys(PARTS)) {
  for (let i = 0; i < 100; i++) {
    const plain = createAvatar(style, { seed: `d${i}` }).svg;
    const deep = createAvatar(style, { seed: `d${i}`, depth: true }).svg;
    assert.ok(!plain.includes("data-z"), `${style}: depth leaked`);
    assert.ok(deep.includes("data-z"), `${style}: no layers`);
    assert.strictEqual(deep.split("<g").length, deep.split("</g>").length, `${style}: unbalanced`);
    const wraps = deep.match(/<g data-z="[^"]+">/g)!;
    assert.strictEqual(deep.length - plain.length, wraps.join("").length + wraps.length * "</g>".length, `${style}: depth changed the drawing`);
  }
}

console.log("describe checks passed ✔");
