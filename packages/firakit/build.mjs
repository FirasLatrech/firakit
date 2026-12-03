// Builds dist/ from the single sources: firicon's icons and search words, and firavatar's TypeScript.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "../..");
const out = join(here, "dist");
const site = join(repo, "firicon/site/src/data");
const read = (path) => readFileSync(path, "utf8");
const write = (name, text) => writeFileSync(join(out, name), text);
const component = (name) => name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase()) + "Icon";

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// the drawings: what sits inside each <svg>
const icons = JSON.parse(read(join(repo, "firicon/icons/icons.json")));
const names = Object.keys(icons);
const body = Object.fromEntries(names.map((n) => [n, icons[n]["two-tone"].replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")]));

const categories = {};
for (const file of readdirSync(join(site, "categories")).filter((f) => f.startsWith("members-")))
  for (const [, category, words] of read(join(site, "categories", file)).matchAll(/(\w+): `([^`]*)`/g))
    for (const name of words.trim().split(/\s+/)) categories[name] = category;

const aliases = {};
for (const file of readdirSync(join(site, "aliases")).filter((f) => f.startsWith("part-"))) {
  const text = read(join(site, "aliases", file));
  Object.assign(aliases, new Function(`return ${text.slice(text.indexOf("= {") + 2, text.lastIndexOf("}") + 1)}`)());
}

const components = names.map(component);
if (new Set(components).size !== names.length || !components.every((c) => /^[A-Za-z_]\w*$/.test(c)))
  throw new Error("icon names do not give unique, valid component names");

write("data.js", `export const bodies = ${JSON.stringify(body)};\nexport const categories = ${JSON.stringify(categories)};\nexport const aliases = ${JSON.stringify(aliases)};\n`);
write("names.d.ts", `export type IconName =\n${names.map((n) => `  | "${n}"`).join("\n")};\n`);
write("react.js", `import { createIcon } from "./react-icon.js";\nexport { createIcon };\n` +
  names.map((n, i) => `export const ${components[i]} = /*#__PURE__*/ createIcon(${JSON.stringify(n)}, ${JSON.stringify(body[n])});`).join("\n") + "\n");
write("react.d.ts", `import type { FiraIcon } from "./react-icon.js";\nexport { createIcon, type FiraIcon, type IconProps } from "./react-icon.js";\n` +
  components.map((c) => `export declare const ${c}: FiraIcon;`).join("\n") + "\n");

cpSync(join(here, "src"), out, { recursive: true });
cpSync(join(repo, "firicon/icons/two-tone"), join(out, "svg-files"), { recursive: true });
cpSync(join(repo, "LICENSE"), join(here, "LICENSE"));

// the avatars, compiled from firavatar's own source
const tsc = join(dirname(createRequire(import.meta.url).resolve("typescript/package.json")), "bin/tsc");
execFileSync(process.execPath, [tsc, "-p", join(repo, "firavatar/tsconfig.json"), "--outDir", join(out, "avatars")], { stdio: "inherit" });

console.log(`built ${names.length} icons and the avatars`);
