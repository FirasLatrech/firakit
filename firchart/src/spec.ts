/*
 * A chart written as one JSON object, { "type": "bar", "data": ..., ...options }, which is what an AI model or a
 * config file can produce. Every option is checked, and each mistake is named so that it can be corrected.
 */
import { parseData } from "./data.js";
import type { ChartOptions } from "./types.js";

export interface ReadSpec {
  type: string;
  options: ChartOptions;
}

type Check = [says: string, fits: (value: unknown) => boolean];
const text: Check = ["text", (v) => typeof v === "string"];
const flag: Check = ["true or false", (v) => typeof v === "boolean"];
const amount: Check = ["a number", (v) => typeof v === "number" && Number.isFinite(v)];
const within = (low: number, high: number): Check => [`a number from ${low} to ${high}`, (v) => typeof v === "number" && v >= low && v <= high];
const names: Check = ["text or a list of text", (v) => [v].flat().every((n) => typeof n === "string")];
const object = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export const OPTIONS: Record<string, Check> = {
  data: ["a list or an object", (v) => typeof v === "object" && v !== null],
  x: text, y: names, size: text, group: text, lines: names, highlight: names, hidden: names,
  title: text, summary: text, font: text, ink: text, paper: text, callout: text, negative: text,
  colors: names, onColors: names, center: text, centerLabel: text, prefix: text, suffix: text, locale: text,
  width: within(20, 4000), height: within(20, 4000), radius: within(0, 1000), thickness: within(1, 1000),
  bins: within(1, 200), hole: within(0, 0.9), min: amount, max: amount,
  stacked: flag, track: flag, horizontal: flag, labels: flag, legend: flag, axes: flag, toggle: flag,
  curve: ['"smooth", "straight" or "step"', (v) => ["smooth", "straight", "step"].includes(v as string)],
  marker: ['{ "at": a place, "text": "..." }', (v) => object(v) && (typeof v.at === "string" || typeof v.at === "number")],
  goal: ['{ "value": a number, "label": "..." }', (v) => object(v) && typeof v.value === "number"],
};

/** The JSON inside an answer: the fenced block if there is one, otherwise everything from the first { to the last }. */
function json(input: string): unknown {
  const fenced = /```[\w-]*\s*\n([\s\S]*?)```/.exec(input)?.[1] ?? input;
  const [from, to] = [fenced.indexOf("{"), fenced.lastIndexOf("}")];
  if (from < 0 || to < from) throw new Error('no JSON object found: a chart is written as { "type": ..., "data": ... }');
  try {
    return JSON.parse(fenced.slice(from, to + 1));
  } catch (error) {
    throw new Error(`that is not valid JSON: ${(error as Error).message}`);
  }
}

/** How many single-letter changes turn `a` into `b`. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
function unknown(kind: string, word: string, choices: string[]): Error {
  const near = choices.map((c) => [c, distance(word.toLowerCase(), c.toLowerCase())] as const).sort((a, b) => a[1] - b[1])[0];
  return new Error(`unknown ${kind} "${word}".${near && near[1] <= 2 ? ` Did you mean "${near[0]}"?` : ` Choose from: ${choices.join(", ")}`}`);
}

export function read(input: unknown, types: string[]): ReadSpec {
  const spec = typeof input === "string" ? json(input) : input;
  if (!object(spec)) throw new Error("a chart spec is one JSON object");
  const { type, options: nested, data, ...rest } = spec;
  if (typeof type !== "string") throw new Error(`"type" is missing. Choose from: ${types.join(", ")}`);
  if (!types.includes(type)) throw unknown("chart type", type, types);
  const all: Record<string, unknown> = { ...(object(nested) ? nested : {}), ...rest };
  all.data = typeof data === "string" ? parseData(data) : data ?? all.data;
  if (all.data === undefined) throw new Error('"data" is missing');

  for (const [key, value] of Object.entries(all)) {
    if (value === null || value === undefined) {
      delete all[key]; // null means "not set"
      continue;
    }
    if (!Object.hasOwn(OPTIONS, key)) throw unknown("option", key, Object.keys(OPTIONS));
    const [says, fits] = OPTIONS[key];
    if (!fits(value)) throw new Error(`"${key}" must be ${says}`);
  }
  return { type, options: all as unknown as ChartOptions };
}
