import assert from "node:assert";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { iconNames, iconSvg, searchIcons } from "firicon";
import * as react from "firicon/react";

test("every icon has a component with a unique name", () => {
  assert.strictEqual(Object.keys(react).filter((k) => k.endsWith("Icon") && k !== "createIcon").length, iconNames.length);
  assert.ok(iconNames.length >= 793);
});

test("icons render as SVG strings and React components", () => {
  assert.match(iconSvg("bell", { size: 32, color: "#f00", tone: 0.2 }), /^<svg[^>]*width="32".*opacity="0.2"/);
  const html = renderToStaticMarkup(h(react.BellIcon, { size: 20, color: "red", title: "<Alerts>" }));
  assert.match(html, /^<svg[^>]*width="20"/);
  assert.ok(html.includes("<title>&lt;Alerts&gt;</title>") && html.includes('role="img"'));
  assert.ok(renderToStaticMarkup(h(react.HomeIcon)).includes('aria-hidden="true"'));
});

test("nothing unchecked reaches the markup", () => {
  assert.throws(() => iconSvg("constructor"));
  assert.throws(() => iconSvg("bell", { color: '"><script>' }));
  assert.throws(() => iconSvg("bell", { size: '1"><img>' }));
  assert.throws(() => iconSvg("bell", { tone: '"><x' }));
});

test("search matches names and other words", () => {
  assert.strictEqual(searchIcons("bell")[0], "bell");
  assert.ok(searchIcons("touch id").includes("fingerprint"));
  assert.strictEqual(searchIcons("", { category: "arrows", limit: 3 }).length, 3);
});

test("each drawing is stored once", () => {
  const built = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../dist/react.js"), "utf8");
  assert.ok(!built.includes("<path"), "react.js carries its own copy of the drawings");
});

test("firicon stays small, has no dependencies, and every export was built", () => {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const manifest = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
  const built = files(join(root, "dist"));
  const bytes = built.reduce((sum, file) => sum + statSync(file).size, 0);
  assert.ok(built.length <= 16, `${built.length} files in dist`);
  assert.ok(bytes <= 520000, `${bytes} bytes in dist`);
  assert.deepStrictEqual(manifest.dependencies ?? {}, {});
  const targets = Object.values(manifest.exports).flatMap((entry) => (typeof entry === "string" ? [entry] : Object.values(entry)));
  for (const target of targets) assert.ok(existsSync(join(root, target)), `missing ${target}`);
});
