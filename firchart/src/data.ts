/* Data as people have it: copied from a spreadsheet, typed by hand, or as JSON. */
import type { ChartData } from "./types.js";

function cells(line: string, separator: string): string[] {
  const out = [""];
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && quoted && line[i + 1] === '"') out[out.length - 1] += line[++i];
    else if (c === '"' && (quoted || !out[out.length - 1].trim())) quoted = !quoted;
    else if (c === separator && !quoted) out.push("");
    else out[out.length - 1] += c;
  }
  return out.map((cell) => cell.trim());
}

/** A number, nothing for an empty cell, or the text itself. */
function value(cell: string): number | string | null {
  if (!cell) return null;
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(cell) ? Number(cell) : cell;
}

/**
 * Reads any of these:
 *   JSON                      [4, 7, 2] or { "Mon": 4 } or [{ "day": "Mon", "sales": 4 }]
 *   a list                    4, 7, 2
 *   names and values          Mon: 4, Tue: 7
 *   a table with a header     month,sales,costs   (commas, semicolons or tabs, one row per line)
 */
export function parseData(text: string): ChartData {
  const source = text.trim();
  if (!source) return [];
  if (source.startsWith("[") || source.startsWith("{")) return JSON.parse(source) as ChartData;
  const lines = source.split(/\r?\n/).filter((line) => line.trim());
  const separator = ["\t", ";", ","].find((s) => lines[0].includes(s)) ?? ",";
  const first = cells(lines[0], separator);
  if (lines.length === 1) {
    const pairs = first.map((cell) => /^(.+?)\s*[:=]\s*([+-]?[\d.]+)$/.exec(cell));
    if (pairs.every(Boolean)) return Object.fromEntries(pairs.map((p) => [p![1], Number(p![2])]));
    if (first.every((cell) => typeof value(cell) !== "string")) return first.map((cell) => value(cell) as number | null);
    throw new Error('write numbers ("4, 7, 2"), names with values ("Mon: 4, Tue: 7") or a table with a header line');
  }
  const names = first.map((name, i) => name || `column ${i + 1}`);
  // one column of numbers without a header is a list
  if (names.length === 1 && typeof value(first[0]) === "number") return lines.map((line) => value(line.trim()) as number | null);
  return lines.slice(1).map((line) => {
    const row = cells(line, separator);
    return Object.fromEntries(names.map((name, i) => [name, value(row[i] ?? "")]));
  });
}
