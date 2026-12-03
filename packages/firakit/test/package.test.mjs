import assert from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// every import that worked with firakit 0.1.0 still gives the very same thing
test("old imports pass on to firicon and firavatar", async () => {
  const icons = await import("firicon");
  const avatars = await import("firavatar");
  const all = await import("firakit");
  assert.strictEqual(all.iconSvg, icons.iconSvg);
  assert.strictEqual(all.createAvatar, avatars.createAvatar);
  assert.strictEqual((await import("firakit/icons")).searchIcons, icons.searchIcons);
  assert.strictEqual((await import("firakit/react")).BellIcon, (await import("firicon/react")).BellIcon);
  assert.strictEqual((await import("firakit/avatars")).PARTS, avatars.PARTS);
  assert.strictEqual((await import("firakit/react/avatar")).Avatar, (await import("firavatar/react")).Avatar);
  assert.match(readFileSync(fileURLToPath(import.meta.resolve("firakit/svg/bell.svg")), "utf8"), /^<svg/);
});
