import assert from "node:assert";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createAvatar, listStyles } from "firavatar";
import { Avatar } from "firavatar/react";

test("avatars render, and the component needs a seed", () => {
  assert.ok(listStyles().includes("ink"));
  assert.strictEqual(createAvatar("ink", { seed: "a" }).svg, createAvatar("ink", { seed: "a" }).svg);
  assert.match(renderToStaticMarkup(h(Avatar, { seed: "sam", variant: "candy", size: 48 })), /^<img width="48" height="48" alt="sam" src="data:image\/svg\+xml/);
  assert.throws(() => renderToStaticMarkup(h(Avatar, {})));
});

test("firavatar stays small, has no dependencies, and every export was built", () => {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const manifest = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
  const built = files(join(root, "dist"));
  const bytes = built.reduce((sum, file) => sum + statSync(file).size, 0);
  assert.ok(built.length <= 90, `${built.length} files in dist`);
  assert.ok(bytes <= 90000, `${bytes} bytes in dist`);
  assert.deepStrictEqual(manifest.dependencies ?? {}, {});
  const targets = Object.values(manifest.exports).flatMap((entry) => (typeof entry === "string" ? [entry] : Object.values(entry)));
  for (const target of targets) assert.ok(existsSync(join(root, target)), `missing ${target}`);
});
