import assert from "node:assert";
import { PARTS, TRAITS, createAvatar, listStyles, pickTraits, registerStyle } from "../dist/index.js";
import { findSeeds, parse } from "../playground/looks.js";

// deterministic: same seed → identical svg
for (const style of listStyles()) {
  const a = createAvatar(style, { seed: "firas" }).svg;
  const b = createAvatar(style, { seed: "firas" }).svg;
  assert.strictEqual(a, b, `${style}: not deterministic`);
  assert.ok(a.startsWith("<svg"), `${style}: not svg`);
  assert.notStrictEqual(a, createAvatar(style, { seed: "other" }).svg, `${style}: seed ignored`);
}

// options respected
const sized = createAvatar("ink", { seed: "x", size: 64, background: "#123456" }).svg;
assert.ok(sized.includes('width="64"') && sized.includes("#123456"));

// face styles are transparent unless a background is asked for
for (const style of ["ink", "pop", "candy", "freckle"]) {
  assert.ok(!createAvatar(style, { seed: "x" }).svg.includes('<rect width="100" height="100"'), `${style}: not transparent`);
  assert.ok(createAvatar(style, { seed: "x", background: "#123456" }).svg.includes('<rect width="100" height="100" fill="#123456"'));
}

// data uri
assert.ok(createAvatar("ink", { seed: "x" }).toDataUri().startsWith("data:image/svg+xml"));

// custom style plugs in
registerStyle({ name: "dot", backgrounds: ["#000"], draw: () => `<circle cx="50" cy="50" r="10" fill="#fff"/>` });
assert.ok(createAvatar("dot", { seed: "x" }).svg.includes("<circle"));

// unknown style throws
assert.throws(() => createAvatar("nope"));

// ink faces: no holes in 500 seeds, and every trait choice changes or keeps a valid drawing
for (let i = 0; i < 500; i++) assert.ok(!/undefined|NaN/.test(createAvatar("ink", { seed: `s${i}` }).svg), `ink s${i}`);
for (const [key, choices] of Object.entries(TRAITS))
  for (const choice of choices) assert.ok(!/undefined|NaN/.test(createAvatar("ink", { seed: "x", traits: { [key]: choice } }).svg), `${key}=${choice}`);
assert.notStrictEqual(createAvatar("ink", { seed: "x", traits: { hat: "cap" } }).svg, createAvatar("ink", { seed: "x", traits: { hat: "beanie" } }).svg);

// search bar: words become looks, the rest is the name, and only faces that have them are listed
assert.deepStrictEqual(parse("Firas with Glasses beard"), { name: "Firas", looks: ["glasses", "beard"] });
assert.deepStrictEqual(parse("a and"), { name: "a and", looks: [] });
const bearded = findSeeds(parse("glasses beard"), 0, 60);
assert.strictEqual(bearded.length, 60);
assert.ok(bearded.every((s) => pickTraits(s).glasses !== "none" && ["full", "goatee", "stubble"].includes(pickTraits(s).beard)));
assert.ok(findSeeds(parse("curly"), 0, 20).every((s) => ["curly", "afro"].includes(pickTraits(s).hair) && pickTraits(s).hat === "none"));
assert.strictEqual(findSeeds(parse("bob beard"), 0, 60).length, 0);
assert.notDeepStrictEqual(findSeeds(parse("cap"), 1, 10), findSeeds(parse("cap"), 0, 10));
assert.strictEqual(findSeeds(parse("firas"), 0, 3)[0], "firas");

// pop: stable, complete for 500 seeds and every choice
for (let i = 0; i < 500; i++) assert.ok(!/undefined|NaN/.test(createAvatar("pop", { seed: `s${i}` }).svg), `pop s${i}`);
for (const [key, choices] of Object.entries(PARTS.pop.traits))
  for (const choice of choices) assert.ok(!/undefined|NaN/.test(createAvatar("pop", { seed: "x", traits: { [key]: choice } }).svg), `${key}=${choice}`);
assert.strictEqual(createAvatar("pop", { seed: "x" }).svg, createAvatar("pop", { seed: "x" }).svg);

// candy: stable, complete for 500 seeds and every choice
for (let i = 0; i < 500; i++) assert.ok(!/undefined|NaN/.test(createAvatar("candy", { seed: `s${i}` }).svg), `candy s${i}`);
for (const [key, choices] of Object.entries(PARTS.candy.traits))
  for (const choice of choices) assert.ok(!/undefined|NaN/.test(createAvatar("candy", { seed: "x", traits: { [key]: choice } }).svg), `${key}=${choice}`);
assert.strictEqual(createAvatar("candy", { seed: "x" }).svg, createAvatar("candy", { seed: "x" }).svg);

// freckle: stable, complete for 500 seeds and every choice
for (let i = 0; i < 500; i++) assert.ok(!/undefined|NaN/.test(createAvatar("freckle", { seed: `s${i}` }).svg), `freckle s${i}`);
for (const [key, choices] of Object.entries(PARTS.freckle.traits))
  for (const choice of choices) assert.ok(!/undefined|NaN/.test(createAvatar("freckle", { seed: "x", traits: { [key]: choice } }).svg), `${key}=${choice}`);
assert.strictEqual(createAvatar("freckle", { seed: "x" }).svg, createAvatar("freckle", { seed: "x" }).svg);

// every colour trait comes with a hex value for each of its choices
for (const [style, parts] of Object.entries(PARTS))
  for (const [key, values] of Object.entries(parts.colours))
    for (const choice of parts.traits[key]) assert.match(values[choice], /^#[0-9a-f]{6}$/i, `${style} ${key}=${choice}`);

// options may come from a URL: nothing unchecked reaches the markup, and odd trait names are ignored
for (const background of ['"/><script>alert(1)</script>', "red;x", "url(#a)", 5]) assert.throws(() => createAvatar("ink", { seed: "x", background: background as string }));
for (const size of ['1"><img>', 0, -4, NaN, Infinity]) assert.throws(() => createAvatar("ink", { seed: "x", size: size as number }));
for (const background of ["none", "#fff", "tomato", "rgb(1, 2, 3)", "oklch(60% 0.1 200)"]) createAvatar("ink", { seed: "x", background });
for (const style of ["ink", "pop", "candy", "freckle"]) {
  const plain = createAvatar(style, { seed: "x" }).svg;
  for (const key of [...Object.keys(PARTS[style].traits), "constructor"])
    for (const odd of ["constructor", "__proto__", "toString"]) assert.strictEqual(createAvatar(style, { seed: "x", traits: { [key]: odd } }).svg, plain, `${style} ${key}=${odd}`);
}

// a quoted name is a name, even when it is also a look
assert.deepStrictEqual(parse('"Bob"'), { name: "Bob", looks: [] });
assert.deepStrictEqual(parse('"Grace White" glasses'), { name: "Grace White", looks: ["glasses"] });

console.log("all checks passed ✔");
