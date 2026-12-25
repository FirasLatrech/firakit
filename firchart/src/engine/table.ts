/* Any accepted data becomes one table: places along the bottom, and series of values. */
import type { ChartOptions } from "../types.js";
import { dateWriter, toTime } from "./time.js";

export interface Series {
  name: string;
  values: (number | null)[];
  /** Hidden by the reader: it keeps its colour and its place in the legend. */
  off?: boolean;
}
export interface Table {
  /** "time" and "number" have real distances between places; "label" does not. */
  kind: "label" | "time" | "number";
  /** Position of each place: milliseconds, a number, or just its index. */
  at: number[];
  /** Each place as text. */
  names: string[];
  /** Like names, but never twice the same. */
  ids: string[];
  series: Series[];
}
export type Row = Record<string, unknown>;

export const isNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

/** Rows out of any accepted data, with every column name that occurs. */
export function rowsOf(data: unknown): { rows: Row[]; columns: string[] } {
  if (typeof data !== "object" || data === null) throw new Error("data must be a list of numbers, a list of rows, or an object of numbers");
  const rows: Row[] = !Array.isArray(data)
    ? Object.entries(data).map(([name, value]) => ({ name, value }))
    : data.map((row, i) => (typeof row === "object" && row !== null ? (row as Row) : { "": i + 1, value: row }));
  return { rows, columns: [...new Set(rows.flatMap((row) => Object.keys(row)))] };
}

export function need(columns: string[], asked: string, option: string): string {
  if (columns.length && !columns.includes(asked)) throw new Error(`${option}: there is no column "${asked}". Columns: ${columns.join(", ")}`);
  return asked;
}

export function tableOf(o: ChartOptions): Table {
  const { rows, columns } = rowsOf(o.data);
  const numeric = columns.filter((c) => rows.some((row) => isNumber(row[c])));
  const x = o.x !== undefined ? need(columns, o.x, "x") : (columns.find((c) => !numeric.includes(c)) ?? (columns.length > 1 ? columns[0] : undefined));
  const asked = o.y === undefined ? numeric.filter((c) => c !== x) : [o.y].flat().map((c) => need(columns, c as string, "y"));
  const cells = rows.map((row, i) => (x === undefined ? i + 1 : row[x]));

  const times = cells.map(toTime);
  const kind = !cells.length ? "label" : times.every((t) => t !== undefined) ? "time" : cells.every(isNumber) ? "number" : "label";
  const at = kind === "time" ? (times as number[]) : kind === "number" ? (cells as number[]) : cells.map((_, i) => i);
  const write = kind === "time" ? dateWriter(at, o.locale ?? "en") : undefined;
  const names = cells.map((cell, i) => (write ? write(at[i]) : String(cell ?? "")));

  const used = new Set<string>();
  const seen = new Map<string, number>();
  const ids = names.map((name) => {
    let times = (seen.get(name) ?? 0) + 1;
    let id = times > 1 ? `${name}#${times}` : name;
    while (used.has(id)) id = `${name}#${++times}`; // a name may itself look like "Mon#2"
    seen.set(name, times);
    used.add(id);
    return id;
  });
  const hidden = new Set(o.hidden);
  const series = (asked as string[]).map((name) => ({
    name,
    off: hidden.has(name),
    values: rows.map((row) => (!hidden.has(name) && isNumber(row[name]) ? (row[name] as number) : null)),
  }));
  return { kind, at, names, ids, series };
}

/** The same table in order of place: a line runs from left to right, however the rows arrive. */
export function sorted(t: Table): Table {
  if (t.kind === "label") return t;
  const order = t.at.map((_, i) => i).sort((a, b) => t.at[a] - t.at[b]);
  const by = <T>(list: T[]) => order.map((i) => list[i]);
  return { ...t, at: by(t.at), names: by(t.names), ids: by(t.ids), series: t.series.map((s) => ({ ...s, values: by(s.values) })) };
}

/** Every value that is there. */
export const valuesOf = (t: Table) => t.series.flatMap((s) => s.values.filter((v) => v !== null));
