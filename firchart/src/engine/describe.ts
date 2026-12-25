/* The chart as a sentence, for people who hear it instead of seeing it. */
import type { Context } from "./context.js";
import { type Series, type Table, sorted, tableOf } from "./table.js";

const MOST = 4;
const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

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

export function describe(type: string, c: Context): string {
  const head = c.title ? `${c.title}. ` : "";
  const name = `${type[0].toUpperCase()}${type.slice(1)} chart`;
  if (["scatter", "histogram", "candlestick", "boxplot", "sankey"].includes(type)) return `${head}${name}.`;
  const table = sorted(tableOf(c));
  const t = { ...table, series: table.series.filter((s) => !s.off) };
  if (!t.at.length || !t.series.length) return `${head}${name} without data.`;
  if (["donut", "ring", "rank", "progress", "split", "funnel", "treemap", "waterfall", "gauge", "rose"].includes(type)) {
    const parts = t.names.flatMap((n, i) => (t.series[0].values[i] === null ? [] : [`${n} ${c.numbers.full(t.series[0].values[i]!)}`]));
    return `${head}${name}: ${list([...parts.slice(0, 8), ...(parts.length > 8 ? [`${parts.length - 8} more`] : [])])}.`;
  }
  const about = t.series.length === 1 && t.series[0].name === "value" ? "" : ` of ${list(t.series.map((s) => s.name))}`;
  const range = t.names.length > 1 ? `, ${t.names[0]} to ${t.names.at(-1)}` : "";
  const each = t.series.slice(0, MOST).map((s) => `${about ? `${s.name}: ` : ""}${extremes(s, t, c)}.`);
  return `${head}${name}${about}${range}. ${each.map((e) => e[0].toUpperCase() + e.slice(1)).join(" ")}`;
}
