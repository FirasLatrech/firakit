/* The customise panel: whatever you change here is written into the code you copy. */
import { PALETTE, PALETTES, parseData } from "../../dist/index.js";
import { colourChip } from "./colour-picker.js";
import { resolve } from "./colours.js";
import { el, field, segmented, slider, toggle } from "./ui.js";
import { toText } from "./text.js";

const SWITCHES = { line: ["axes", "labels"], area: ["axes", "labels", "stacked"], bar: ["axes", "labels", "stacked", "horizontal", "track"], donut: ["legend"], ring: ["legend"], radar: ["axes", "legend"], scatter: ["axes"], heat: ["axes", "labels", "legend"], split: ["legend"], waterfall: ["axes", "labels"], candlestick: ["axes"], histogram: ["axes"], combo: ["axes", "legend"], gauge: ["axes"], calendar: ["axes"], dumbbell: ["axes", "legend"], boxplot: ["axes"], rose: ["axes"] };
const SLIDERS = { bar: [["radius", 0, 30, 5], ["thickness", 2, 56, 56]], ring: [["thickness", 2, 24, 22]], progress: [["thickness", 3, 24, 14]], split: [["thickness", 3, 24, 8]], rank: [["thickness", 14, 40, 30]], funnel: [["thickness", 10, 40, 30]], waterfall: [["thickness", 6, 56, 40]], candlestick: [["thickness", 2, 24, 14]], combo: [["radius", 0, 30, 5], ["thickness", 4, 56, 30]], gauge: [["thickness", 4, 40, 22]], boxplot: [["thickness", 8, 56, 40]], bullet: [["thickness", 6, 30, 16]] };
const BY_PART = ["donut", "ring", "rank", "progress", "split", "treemap", "rose"];

/** What the chips are called: the parts of a whole, or the series. */
function names(type, chart) {
  if (BY_PART.includes(type)) return chart.scene.points.map((_, i) => chart.scene.read(i).title);
  if (["line", "area", "bar", "radar", "scatter", "combo", "dumbbell"].includes(type)) {
    const found = new Set(chart.scene.points.flatMap((_, i) => chart.scene.read(i).rows.map((r) => r.name)));
    found.delete("total");
    return type === "scatter" ? ["group 1", "group 2"] : [...found];
  }
  return type === "waterfall" ? ["rise", "fall", "total"] : type === "candlestick" ? ["up", "down"] : ["colour"];
}

export function panel({ box, type, options, chart, preview, change, redraw }) {
  const section = (title, ...nodes) => {
    if (!nodes.length) return [];
    const wrap = el("section", "group");
    wrap.append(el("h3", "", title), ...nodes);
    return [wrap];
  };
  const chips = el("div", "chips");
  function fill(chart) {
    const current = [options.colors ?? PALETTE].flat();
    const list = names(type, chart).slice(0, 8);
    const colours = list.map((_, i) => current[i % current.length]);
    chips.replaceChildren(...list.map((name, i) => {
      // waterfall and candlestick fall in the second colour unless one is set for values below zero
      const fall = i === 1 && ["waterfall", "candlestick"].includes(type);
      return colourChip(name, fall ? (options.negative ?? colours[i] ?? PALETTES.ocean[1]) : colours[i], (value) => {
        if (fall) change({ negative: value });
        else {
          colours[i] = value;
          change({ colors: resolve(JSON.stringify(colours), preview) && colours.map((c) => resolve(c, preview)) });
        }
      });
    }));
    if (type === "bar" && chart.scene.points.some((_, i) => chart.scene.read(i).rows.some((r) => r.value.startsWith("-")))) chips.append(colourChip("below zero", options.negative ?? colours[0], (value) => change({ negative: value })));
  }
  fill(chart);

  const style = [];
  if (type === "line" || type === "area") style.push(segmented("Line shape", ["smooth", "straight", "step"], options.curve ?? "smooth", (curve) => change({ curve })));
  for (const name of SWITCHES[type] ?? []) {
    const auto = name === "axes" || (name === "legend" && chart.scene.marks.some((m) => m.key.startsWith("legend")));
    style.push(toggle(name, options[name] ?? auto, (on) => change({ [name]: on })));
  }
  for (const [name, min, max, start] of SLIDERS[type] ?? []) style.push(slider(name, options[name] ?? start, min, max, (v) => change({ [name]: v })));
  style.push(slider("height", options.height, 80, 420, (height) => change({ height })));

  const words = [
    field("title", options.title ?? "", (title) => change({ title: title || undefined })),
    field("prefix", options.prefix ?? "", (prefix) => change({ prefix, format: undefined })),
    field("suffix", options.suffix ?? "", (suffix) => change({ suffix, format: undefined })),
  ];

  const data = Object.assign(el("textarea"), { value: toText(options.data, [options.x, options.y].flat().filter(Boolean)), rows: 7, spellcheck: false });
  data.setAttribute("aria-label", "Chart data");
  const note = el("p", "note", "Paste from a spreadsheet, or type Mon: 4, Tue: 7");
  data.oninput = () => {
    try {
      fill(redraw(parseData(data.value))); // new data, new names on the chips
      note.textContent = "Drawn from your data";
      note.classList.remove("bad");
    } catch (error) {
      note.textContent = error.message;
      note.classList.add("bad");
    }
  };

  box.replaceChildren(...section("your data", data, note), ...section("colours", chips), ...section("style", ...style), ...section("words", ...words));
}
