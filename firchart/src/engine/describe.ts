/* The chart as a sentence, for people who hear it instead of seeing it. */
import type { Context } from "./context.js";
import { type Series, type Table, sorted, tableOf } from "./table.js";

const MOST = 4;
export const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
/** The first few, and how many more there are. */
export const some = (parts: string[], most = 8) => list(parts.length > most ? [...parts.slice(0, most), `${parts.length - most} more`] : parts);

function extremes({ values }: Series, t: Table, c: Context): string {
  let [low, high] = [-1, -1];
  values.forEach((v, i) => {
    if (v === null) return;
    if (low < 0 || v < values[low]!) low = i;
    if (high < 0 || v > values[high]!) high = i;
  });
  if (high < 0) return "no values";
  const at = (i: number) => `${c.numbers.full(values[i]!)} at ${t.names[i]}`;
  return values[low] === values[high] ? `always ${c.numbers.full(values[high]!)}` : `highest ${at(high)}, lowest ${at(low)}`;
}

/** `about` comes from the chart itself, when its data is not a table of places and values. */
export function describe(type: string, c: Context, about?: string): string {
  const head = c.title ? `${c.title}. ` : "";
  const name = `${type[0].toUpperCase()}${type.slice(1)} chart`;
  if (about !== undefined) return `${head}${name}${about ? `. ${about}` : " without data."}`;
  const table = sorted(tableOf(c));
  const t = { ...table, series: table.series.filter((s) => !s.off) };
  if (!t.at.length || !t.series.length) return `${head}${name} without data.`;
  if (["donut", "ring", "rank", "progress", "split", "funnel", "treemap", "waterfall", "gauge", "rose"].includes(type)) {
    const parts = t.names.flatMap((n, i) => (t.series[0].values[i] === null ? [] : [`${n} ${c.numbers.full(t.series[0].values[i]!)}`]));
    return `${head}${name}: ${some(parts)}.`;
  }
  const names = t.series.length === 1 && t.series[0].name === "value" ? "" : ` of ${list(t.series.map((s) => s.name))}`;
  const range = t.names.length > 1 ? `, ${t.names[0]} to ${t.names.at(-1)}` : "";
  const each = t.series.slice(0, MOST).map((s) => `${names ? `${s.name}: ` : ""}${extremes(s, t, c)}.`);
  return `${head}${name}${names}${range}. ${each.map((e) => e[0].toUpperCase() + e.slice(1)).join(" ")}`;
}
