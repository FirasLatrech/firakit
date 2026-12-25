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

const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

/** Takes the commas out of 1,200,000, the spaces out of 1 200, and turns 4,5 and 1.200,5 into 4.5 and 1200.5. */
function plain(n: string): string {
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(n)) return n.replace(/,/g, "");
  if (/^[+-]?\d{1,3}(\s\d{3})+([.,]\d+)?$/.test(n)) return n.replace(/\s/g, "").replace(",", ".");
  if (/^[+-]?(\d+|\d{1,3}(\.\d{3})+),\d+$/.test(n)) return n.replace(/\./g, "").replace(",", ".");
  return n;
}
/** A number, also as spreadsheets write it ($1,200.50, 45%, (300) for -300); nothing for an empty cell, or the text itself. */
function value(cell: string): number | string | null {
  if (!cell) return null;
  const bare = cell.replace(/^\((.+)\)$/, "-$1").replace(/^([+-]?)[$€£¥₹]\s*/, "$1").replace(/\s*[%$€£¥₹]$/, "");
  const n = plain(bare);
  return NUMBER.test(n) ? Number(n) : cell;
}
/** The commas inside a number are not separators. It is surely one number after a currency sign ("$1,200, $900") or a name ("A: 1,200"). */
const [AFTER_MONEY, AFTER_NAME] = [/([$€£¥₹]\s*\d{1,3})((?:,\d{3})+)(?!\d)/g, /([:=]\s*[+-]?\d{1,3})((?:,\d{3})+)(?!\d|\s*[:=])/g];
const join = (line: string, where: RegExp) => line.replace(where, (_, start, rest) => start + rest.replace(/,/g, ""));

/** Names with values, "Mon: 4", when every cell is one. */
function pairs(list: string[]): [string, number][] | undefined {
  const found = list.filter(Boolean).map((cell) => /^(.+?)\s*[:=]\s*([^:=]+)$/.exec(cell)).map((p) => [p?.[1], p && value(p[2])]);
  return found.length && found.every(([, v]) => typeof v === "number") ? (found as [string, number][]) : undefined;
}
/** An object, unless that would lose a name that comes twice or move names such as 2026: objects sort whole numbers. */
function named(list: [string, number][]): ChartData {
  const names = new Set(list.map(([name]) => name));
  if (names.size === list.length && !list.some(([name]) => /^\d+$/.test(name))) return Object.fromEntries(list);
  return list.map(([name, value]) => ({ name, value }));
}

const HELP = 'write numbers ("4, 7, 2"), names with values ("Mon: 4, Tue: 7") or a table with a header line';

/**
 * Reads any of these:
 *   JSON                      [4, 7, 2] or { "Mon": 4 } or [{ "day": "Mon", "sales": 4 }]
 *   a list                    4, 7, 2
 *   names and values          Mon: 4, Tue: 7   (or one on each line)
 *   a table with a header     month,sales,costs   (commas, semicolons or tabs, one row per line)
 * Numbers may look as they do in a spreadsheet: $1,200 or 45% or 4,5.
 */
export function parseData(text: string): ChartData {
  const source = text.trim();
  if (!source) return [];
  if (source.startsWith("[") || source.startsWith("{")) return JSON.parse(source) as ChartData;
  const lines = source.split(/\r?\n/).filter((line) => line.trim()).map((line) => join(line, AFTER_MONEY));
  const separator = ["\t", ";", ","].find((s) => lines[0].includes(s)) ?? ",";
  const alone = lines.every((line) => /^[^:=]+[:=][^:=]+$/.test(line)) ? pairs(lines.map((line) => line.trim())) : undefined;
  const found = alone ?? pairs(lines.flatMap((line) => cells(join(line, AFTER_NAME), separator)));
  if (found) return named(found);
  const first = cells(lines[0], separator);
  if (lines.length === 1) {
    if (first.every((cell) => typeof value(cell) !== "string")) return first.map((cell) => value(cell) as number | null);
    throw new Error(HELP);
  }
  const names = first.map((name, i) => name || `column ${i + 1}`);
  // one column of numbers without a header is a list
  if (names.length === 1 && typeof value(first[0]) === "number") return lines.map((line) => value(line.trim()) as number | null);
  const rows = lines.slice(1).map((line, n) => {
    const row = cells(line, separator);
    const extra = row.slice(names.length).some(Boolean);
    if (extra) throw new Error(`line ${n + 2} has ${row.length} values and the header has ${names.length}. A number such as 1,200 needs quotes: "1,200"`);
    return Object.fromEntries(names.map((name, i) => [name, value(row[i] ?? "")]));
  });
  if (!rows.some((row) => Object.values(row).some((v) => typeof v === "number"))) throw new Error(HELP);
  return rows;
}
