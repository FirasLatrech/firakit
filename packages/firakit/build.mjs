// firakit keeps every 0.1.0 import working: each entry passes on to firicon or firavatar.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "../..");
const out = join(here, "dist");
const entries = {
  index: ["firicon", "firavatar"],
  icons: ["firicon"],
  react: ["firicon/react"],
  "react-avatar": ["firavatar/react"],
  "avatars/index": ["firavatar"],
};

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "avatars"), { recursive: true });
for (const [name, from] of Object.entries(entries)) {
  const text = from.map((source) => `export * from "${source}";\n`).join("");
  writeFileSync(join(out, `${name}.js`), text);
  writeFileSync(join(out, `${name}.d.ts`), text);
}
// 0.1.0 also shipped the drawings as files, under firakit/svg/
cpSync(join(repo, "firicon/icons/two-tone"), join(out, "svg-files"), { recursive: true });
cpSync(join(repo, "LICENSE"), join(here, "LICENSE"));

console.log("built firakit");
