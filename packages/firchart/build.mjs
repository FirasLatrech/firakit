// Builds the package from the single source in firchart/: minified modules with their types, one file for a
// <script> tag, the guide for AI models and the schema.
import { execFileSync } from "node:child_process";
import { chmodSync, cpSync, existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "../..");
const source = join(repo, "firchart");
const out = join(here, "dist");

rmSync(out, { recursive: true, force: true });
const tsc = join(dirname(createRequire(import.meta.url).resolve("typescript/package.json")), "bin/tsc");
execFileSync(process.execPath, [tsc, "-p", join(source, "tsconfig.json"), "--outDir", out, "--emitDeclarationOnly"], { stdio: "inherit" });
cpSync(join(here, "src"), out, { recursive: true });
chmodSync(join(out, "cli.js"), 0o755);

const small = { bundle: true, minify: true, format: "esm", target: "es2022" };
// shared code goes into one file, so that the element and the functions use the same list of chart types
await build({ ...small, entryPoints: ["index.ts", "element.ts"].map((file) => join(source, "src", file)), outdir: out, splitting: true, chunkNames: "engine-[hash]" });
await build({ ...small, stdin: { contents: 'export * from "./index.js";\nimport "./element.js";\n', resolveDir: out }, outfile: join(out, "firchart.min.js") });

// only the types that can be reached from what is exported
const reached = new Set();
const follow = (file) => {
  if (reached.has(file)) return;
  reached.add(file);
  for (const [, path] of readFileSync(file, "utf8").matchAll(/(?:from |import\()"(\.[^"]+)\.js"/g)) follow(join(dirname(file), `${path}.d.ts`));
};
for (const file of ["index.d.ts", "element.d.ts", "react.d.ts", "vue.d.ts", "svelte.d.ts"]) follow(join(out, file));
for (const file of readdirSync(out, { recursive: true })) if (file.endsWith(".d.ts") && !reached.has(join(out, file))) rmSync(join(out, file));
for (const folder of ["charts", "engine", "live"]) if (existsSync(join(out, folder)) && !readdirSync(join(out, folder)).length) rmSync(join(out, folder), { recursive: true });

for (const file of ["llms.txt", "schema.json"]) cpSync(join(source, file), join(here, file));
cpSync(join(repo, "LICENSE"), join(here, "LICENSE"));

console.log("built the charts");
