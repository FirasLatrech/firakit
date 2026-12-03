// Builds dist/ from the single source: firavatar's TypeScript, plus the React component.
import { execFileSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "../..");
const out = join(here, "dist");

rmSync(out, { recursive: true, force: true });
const tsc = join(dirname(createRequire(import.meta.url).resolve("typescript/package.json")), "bin/tsc");
execFileSync(process.execPath, [tsc, "-p", join(repo, "firavatar/tsconfig.json"), "--outDir", out], { stdio: "inherit" });
cpSync(join(here, "src"), out, { recursive: true });
cpSync(join(repo, "LICENSE"), join(here, "LICENSE"));

console.log("built the avatars");
