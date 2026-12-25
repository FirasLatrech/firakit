import assert from "node:assert";
import { PARTS, listStyles, pickTraits } from "../dist/index.js";
import { GROUPS, canShow, faces, matches, parse } from "../playground/looks.js";

// the search bar: words become looks, and the rest is the name
assert.deepStrictEqual(parse("Firas with Glasses beard"), { name: "Firas", looks: ["glasses", "beard"] });
assert.deepStrictEqual(parse("a and"), { name: "a and", looks: [] });
assert.deepStrictEqual(parse('"Bob"'), { name: "Bob", looks: [] }, "a quoted name is a name, even when it is also a look");
assert.deepStrictEqual(parse('"Grace White" glasses'), { name: "Grace White", looks: ["glasses"] });
assert.deepStrictEqual(parse("curly blue hair"), { name: "", looks: ["curly", "blue hair"] });
assert.deepStrictEqual(parse("Mr Brown"), { name: "Mr Brown", looks: [] }, "a colour alone is part of a name");
assert.deepStrictEqual(parse("constructor toString"), { name: "constructor toString", looks: [] });

// ink: only faces that have them all are listed
const ink = (text: string, count: number, round = 0) => faces({ ...parse(text), styles: ["ink"], round }).next(count).map((f) => pickTraits(f.seed));
const bearded = ink("glasses beard", 60);
assert.strictEqual(bearded.length, 60);
assert.ok(bearded.every((t) => t.glasses !== "none" && ["full", "goatee", "stubble"].includes(t.beard)));
assert.ok(ink("curly", 20).every((t) => ["curly", "afro"].includes(t.hair) && t.hat === "none"), "a hat would hide the curls");
assert.strictEqual(ink("bob beard", 60).length, 0, "a mix that no seed gives ends, instead of looking for ever");
assert.notDeepStrictEqual(ink("cap", 10, 1), ink("cap", 10), "a shuffle brings other faces");

// a name comes first, once in every style, and more faces follow without repeating
const named = faces({ name: "firas" });
const first = named.next(8);
assert.deepStrictEqual(first.slice(0, 4).map((f) => f.style).sort(), listStyles().sort());
assert.ok(first.slice(0, 4).every((f) => f.seed === "firas"));
const all = [...first, ...named.next(200)].map((f) => `${f.style} ${f.seed}`);
assert.strictEqual(new Set(all).size, 208);

// every look in the sidebar works in at least one style, and each style finds a full page of what it says it can show
for (const look of Object.values(GROUPS).flat()) {
  const able = listStyles().filter((style) => canShow(style, look));
  assert.ok(able.length, `${look} is in no style`);
  for (const style of able) {
    const found = faces({ looks: [look], styles: [style] }).next(60);
    assert.strictEqual(found.length, 60, `${style} ${look}`);
    assert.ok(found.every((f) => f.style === style && matches(style, f.seed, [look])));
  }
}
const hatless = faces({ looks: ["curly"], styles: ["pop"] }).next(60).map((f) => PARTS.pop.pick(f.seed));
assert.ok(hatless.every((t) => t.gear === "none"));
assert.ok(faces({ looks: ["blue hair"], styles: ["candy"] }).next(60).every((f) => ["blue", "sky"].includes(PARTS.candy.pick(f.seed).tone)));
assert.strictEqual(faces({ looks: ["helmet"], styles: ["ink"] }).next(60).length, 0);

console.log("look checks passed ✔");
