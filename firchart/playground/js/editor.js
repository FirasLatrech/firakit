/* One chart, large: switch its options, then take the code, the SVG or a PNG. */
import { createChart, mountChart } from "../../dist/index.js";
import { optionsOf } from "./board.js";
import { resolve } from "./colours.js";
import { panel } from "./panel.js";
import { copied, copyText, savePng } from "./export.js";

const $ = (id) => document.getElementById(id);
let live, type, options;

export const literal = (value, depth = 0) => {
  if (typeof value === "function") return value.toString();
  if (Array.isArray(value)) {
    const items = value.map((v) => literal(v, depth + 1));
    return items.join(", ").length < 60 ? `[${items.join(", ")}]` : `[\n${"  ".repeat(depth + 1)}${items.join(`,\n${"  ".repeat(depth + 1)}`)}\n${"  ".repeat(depth)}]`;
  }
  if (value && typeof value === "object") {
    const items = Object.entries(value).filter(([, v]) => v !== undefined).map(([k, v]) => `${/^[A-Za-z_]\w*$/.test(k) ? k : JSON.stringify(k)}: ${literal(v, depth + 1)}`);
    return items.join(", ").length < 60 || depth > 1 ? `{ ${items.join(", ")} }` : `{\n${"  ".repeat(depth + 1)}${items.join(`,\n${"  ".repeat(depth + 1)}`)}\n${"  ".repeat(depth)}}`;
  }
  return JSON.stringify(value);
};

function code() {
  const { paper, callout, onColors, ...own } = options;
  return resolve(`import { mountChart } from "firchart";\n\nmountChart(document.querySelector("#chart"), "${type}", ${literal(own)});\n`, $("preview"));
}
/** A file has no page around it: the colours go in as values, over the card's own background. */
function file() {
  const svg = createChart(type, { ...options, width: $("preview").clientWidth || 600, height: options.height }).svg;
  return resolve(svg, $("preview"));
}
const sized = () => createChart(type, { ...options, width: $("preview").clientWidth || 600 });

function change(more) {
  Object.assign(options, more);
  live.update(more, type);
  $("code").textContent = code();
}
/** New data may have other columns: settings that named the old ones are dropped. */
function redraw(data) {
  const stale = { x: undefined, y: undefined, size: undefined, group: undefined, highlight: undefined, marker: undefined, center: undefined, centerLabel: undefined, hidden: undefined, lines: undefined };
  const next = { ...options, ...stale, data };
  if (type === "scatter" && !createChart(type, next).scene.points.length) throw new Error("a scatter chart needs two columns of numbers");
  createChart(type, next); // throws before anything changes when the data does not suit the chart
  change({ ...stale, data });
  return sized();
}

export function openEditor(spec, view, chart = view.charts[0]) {
  type = chart.type;
  options = { ...optionsOf(chart), height: Math.max(300, chart.options.height ?? 0) };
  if (chart.options.axes === false) options.height = 200;
  $("title").textContent = spec.title;
  $("subtitle").textContent = `${type} chart`;
  $("editor").showModal();
  live?.destroy();
  live = mountChart($("preview"), type, options);
  panel({ box: $("controls"), type, options, chart: sized(), preview: $("preview"), change, redraw });
  $("code").textContent = code();
}

export function editor() {
  $("copy-code").onclick = () => copied($("toast"), copyText(code()), "Code");
  $("copy-svg").onclick = () => copied($("toast"), copyText(file()), "SVG");
  $("png").onclick = () => savePng(file(), getComputedStyle($("editor")).backgroundColor, `firchart-${type}.png`);
}
