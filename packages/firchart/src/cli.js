#!/usr/bin/env node
// A spec in, an SVG out: for scripts, and for AI agents that can run a command.
import { readFileSync, writeFileSync } from "node:fs";
import { chartFromSpec, listCharts } from "./index.js";

const HELP = `firchart: an SVG chart from a JSON spec

  firchart chart.json -o chart.svg
  echo '{"type":"bar","data":{"Mon":4,"Tue":7}}' | firchart > chart.svg

  -o, --out <file>   write to a file instead of printing
  --types            list the chart types
  --guide            print the guide for writing specs, made for AI models
  -h, --help         this text`;

try {
  const args = process.argv.slice(2);
  let input, out;
  while (args.length) {
    const arg = args.shift();
    if (arg === "-h" || arg === "--help") { console.log(HELP); process.exit(0); }
    else if (arg === "--types") { console.log(listCharts().join("\n")); process.exit(0); }
    else if (arg === "--guide") { process.stdout.write(readFileSync(new URL("../llms.txt", import.meta.url), "utf8")); process.exit(0); }
    else if (arg === "-o" || arg === "--out") {
      out = args.shift();
      if (!out) throw new Error(`${arg} needs a file name`);
    } else if (arg.startsWith("-") && arg !== "-") throw new Error(`unknown flag ${arg}. Try --help`);
    else input = arg;
  }
  if (!input && process.stdin.isTTY) { console.log(HELP); process.exit(0); }
  const { svg } = chartFromSpec(readFileSync(!input || input === "-" ? 0 : input, "utf8"));
  if (out) writeFileSync(out, `${svg}\n`);
  else process.stdout.write(`${svg}\n`);
} catch (error) {
  console.error(`firchart: ${error.message}`);
  process.exitCode = 1;
}
