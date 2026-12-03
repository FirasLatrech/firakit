import assert from "node:assert";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createAvatar, iconNames, iconSvg, listStyles, searchIcons } from "firakit";
import * as react from "firakit/react";
import { Avatar } from "firakit/react/avatar";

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

test("avatars render, and the component needs a seed", () => {
  assert.ok(listStyles().includes("ink"));
  assert.strictEqual(createAvatar("ink", { seed: "a" }).svg, createAvatar("ink", { seed: "a" }).svg);
  assert.match(renderToStaticMarkup(h(Avatar, { seed: "sam", variant: "candy", size: 48 })), /^<img width="48" height="48" alt="sam" src="data:image\/svg\+xml/);
  assert.throws(() => renderToStaticMarkup(h(Avatar, {})));
});
