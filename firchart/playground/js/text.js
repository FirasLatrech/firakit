/* Data written out as a table, the way the data box reads it back. */
const cell = (v) => {
  const text = v === null || v === undefined ? "" : String(v);
  return /[",\n]|^\s|\s$/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

/** `first` are the columns to start with: an object lists keys like "2025" before all others, whatever their order was. */
export function toText(data, first = []) {
  if (!Array.isArray(data)) return ["name,value", ...Object.entries(data).map(([k, v]) => `${cell(k)},${cell(v)}`)].join("\n");
  if (data.every((v) => typeof v !== "object" || v === null)) return ["value", ...data.map(cell)].join("\n");
  const all = new Set(data.flatMap((row) => Object.keys(row)));
  const columns = [...new Set([...first.filter((c) => all.has(c)), ...all])];
  return [columns.map(cell).join(","), ...data.map((row) => columns.map((c) => cell(row[c])).join(","))].join("\n");
}
