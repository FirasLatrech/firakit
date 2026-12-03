// Builds dist/ from the single source: the firicon icon set and its search words.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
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

// each drawing is stored once, as its own constant, so a bundler keeps only the icons an app imports
const ids = names.map((_, i) => `i${i}`);
write("drawings.js", names.map((n, i) => `export const ${ids[i]} = ${JSON.stringify(body[n])};`).join("\n") + "\n");
write("data.js", `import * as drawing from "./drawings.js";\nconst names = ${JSON.stringify(names)};\nexport const bodies = Object.fromEntries(names.map((name, i) => [name, drawing["i" + i]]));\nexport const categories = ${JSON.stringify(categories)};\nexport const aliases = ${JSON.stringify(aliases)};\n`);
write("names.d.ts", `export type IconName =\n${names.map((n) => `|"${n}"`).join("")};\n`);
write("react.js", `import { createIcon } from "./react-icon.js";\nimport { ${ids.join(",")} } from "./drawings.js";\nexport { createIcon };\n` +
  names.map((n, i) => `export const ${components[i]} = /*#__PURE__*/ createIcon("${n}", ${ids[i]});`).join("\n") + "\n");
write("react.d.ts", `import type { FiraIcon as I } from "./react-icon.js";\nexport { createIcon, type FiraIcon, type IconProps } from "./react-icon.js";\n` +
  `export declare const ${components.map((c) => `${c}: I`).join(",\n")};\n`);

cpSync(join(here, "src"), out, { recursive: true });
cpSync(join(repo, "LICENSE"), join(here, "LICENSE"));

console.log(`built ${names.length} icons`);
