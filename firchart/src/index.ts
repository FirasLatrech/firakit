import { bars } from "./charts/bar.js";
import { boxplot } from "./charts/boxplot.js";
import { bullet } from "./charts/bullet.js";
import { calendar } from "./charts/calendar.js";
import { combo } from "./charts/combo.js";
import { dumbbell } from "./charts/dumbbell.js";
import { gauge } from "./charts/gauge.js";
import { rose } from "./charts/rose.js";
import { sankey } from "./charts/sankey.js";
import { candle } from "./charts/candle.js";
import { funnel } from "./charts/funnel.js";
import { histogram } from "./charts/histogram.js";
import { treemap } from "./charts/treemap.js";
import { waterfall } from "./charts/waterfall.js";
import { donut } from "./charts/donut.js";
import { heat } from "./charts/heat.js";
import { lines } from "./charts/line.js";
import { progress } from "./charts/progress.js";
import { rank } from "./charts/rank.js";
import { split } from "./charts/split.js";
import { radar } from "./charts/radar.js";
import { ring } from "./charts/ring.js";
import { scatter } from "./charts/scatter.js";
import { type Context, context } from "./engine/context.js";
import { describe } from "./engine/describe.js";
import { defs, uidOf } from "./engine/paint.js";
import { toMarkup } from "./engine/render.js";
import { escape } from "./safe.js";
import { type ReadSpec, read } from "./spec.js";
import type { Chart, ChartOptions, Scene } from "./types.js";

export type { Chart, ChartData, ChartOptions, Mark, Reading, Scene } from "./types.js";
export type { Context } from "./engine/context.js";
export { PALETTE, PALETTES } from "./engine/palette.js";
export { parseData } from "./data.js";
export type { ReadSpec } from "./spec.js";
export { type LiveChart, type LiveOptions, mountChart } from "./live/mount.js";

/** A chart type is one function: checked options in, marks out. */
export type Draw = (context: Context) => Scene;

const registry = new Map<string, Draw>(Object.entries({
  line: (c: Context) => lines(c, false),
  area: (c: Context) => lines(c, true),
  bar: bars, donut, ring, radar, scatter, heat, rank, progress, split, funnel, waterfall, treemap, candlestick: candle, histogram,
  combo, gauge, calendar, sankey, dumbbell, boxplot, bullet, rose,
}));

/** Register your own chart type so it's usable by name. */
export function registerChart(name: string, draw: Draw): void {
  registry.set(name, draw);
}

/** Names of all available chart types. */
export function listCharts(): string[] {
  return [...registry.keys()];
}

/**
 * Draw a chart. The one function you need, in a browser or on a server.
 *
 *   createChart("bar", { data: { Mon: 4, Tue: 7 } }).svg
 *   createChart("line", { data: rows, x: "month", y: ["sales", "costs"] }).toDataUri()
 */
export function createChart(type: string, options: ChartOptions): Chart {
  const draw = registry.get(type);
  if (!draw) throw new Error(`Unknown chart "${type}". Available: ${listCharts().join(", ")}`);
  const c = context(options);
  const scene = draw(c);
  const summary = options.summary ?? describe(type, c, scene.about);
  const uid = uidOf(scene.marks);
  const shared = defs(scene.marks, uid);
  const font = options.font ?? "ui-rounded, system-ui, sans-serif";
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${c.width}" height="${c.height}" viewBox="0 0 ${c.width} ${c.height}"` +
    ` font-family="${escape(font)}" role="img" aria-label="${escape(summary)}">${shared && `<defs>${shared}</defs>`}${toMarkup(scene.marks, uid)}</svg>`;
  return { svg, summary, scene, toDataUri: () => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}` };
}

/**
 * Reads a chart written as JSON, such as an AI model's answer (fences and words around it are fine):
 *   { "type": "bar", "data": { "Mon": 4, "Tue": 7 } }
 * Throws with a message that says what to correct.
 */
export function readSpec(spec: string | object): ReadSpec {
  return read(spec, listCharts());
}

/** createChart for a spec. `overrides` wins over the spec, for example the width of the page. */
export function chartFromSpec(spec: string | object, overrides: Partial<ChartOptions> = {}): Chart {
  const { type, options } = readSpec(spec);
  return createChart(type, { ...options, ...overrides });
}
