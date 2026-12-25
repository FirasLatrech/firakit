/* Create with AI: copy a prompt for any assistant, paste its answer, and the chart draws itself. No key needed. */
import { createChart, mountChart, readSpec } from "../../dist/index.js";
import { COMMON, resolve } from "./colours.js";
import { literal } from "./editor.js";
import { copied, copyText, savePng } from "./export.js";

const $ = (id) => document.getElementById(id);
const EXAMPLES = {
  donut: { type: "donut", data: { Pro: 46, Team: 28, Free: 26 }, centerLabel: "customers" },
  gauge: { type: "gauge", data: { "out of 100": 72 } },
  sankey: { type: "sankey", data: [["Search", "Site", 40], ["Social", "Site", 25], ["Site", "Signup", 18], ["Site", "Left", 47]].map(([from, to, value]) => ({ from, to, value })) },
  combo: { type: "combo", data: ["Jan", "Feb", "Mar", "Apr"].map((month, i) => ({ month, revenue: [42, 48, 55, 66][i], profit: [12, 15, 19, 27][i] })), prefix: "$", suffix: "K" },
};
let guide = "";
let live, made;

/** The spec in the playground's colours, unless it brings its own. */
function dressed({ type, options }) {
  const { colors, onColors, ...theme } = COMMON;
  return { type, options: { ...theme, ...(!options.colors && { colors, onColors }), height: 340, ...options } };
}

function draw() {
  const text = $("answer").value.trim();
  const note = $("maker-note");
  let error;
  try {
    const next = text ? dressed(readSpec(text)) : undefined;
    if (next) createChart(next.type, next.options); // data that does not suit the type stops here
    made = next;
  } catch (failed) {
    error = failed.message;
  }
  note.textContent = error ?? (made ? `${made.type} chart, ready` : "");
  note.classList.toggle("bad", Boolean(error));
  $("copy-error").hidden = !error;
  if (error) return; // the last good chart stays while you type
  live?.destroy();
  live = undefined;
  $("made").replaceChildren();
  $("made-empty").hidden = Boolean(made);
  for (const button of $("maker").querySelectorAll(".actions button")) button.disabled = !made;
  if (made) live = mountChart($("made"), made.type, made.options);
}

function code() {
  const { paper, callout, onColors, ...own } = made.options;
  return resolve(`import { mountChart } from "firchart";\n\nmountChart(document.querySelector("#chart"), "${made.type}", ${literal(own)});\n`, $("made"));
}
const file = () => resolve(createChart(made.type, { ...made.options, width: $("made").clientWidth || 600 }).svg, $("made"));

export function maker(open) {
  open.onclick = async () => {
    $("maker").showModal();
    $("wish").focus();
    // fetched ahead, so that copying happens right on the click, which some browsers insist on
    guide ||= await fetch("../llms.txt").then((r) => (r.ok ? r.text() : ""), () => "");
    draw();
  };
  $("copy-prompt").onclick = () => {
    const wish = $("wish").value.trim() || "(describe your chart here)";
    const prompt = `${guide}\n---\n\nUsing the guide above, make this chart:\n${wish}\n\nAnswer with one JSON code block and nothing else.`;
    copied($("maker-toast"), copyText(prompt), "Prompt");
  };
  $("copy-error").onclick = () => copied($("maker-toast"), copyText(`That spec was refused: ${$("maker-note").textContent}\nPlease send the corrected JSON.`), "Error");
  $("answer").oninput = draw;
  $("examples").append(...Object.entries(EXAMPLES).map(([name, spec]) => Object.assign(document.createElement("button"), {
    type: "button",
    textContent: name,
    onclick: () => {
      $("answer").value = JSON.stringify(spec, null, 2);
      draw();
    },
  })));
  $("made-code").onclick = () => copied($("maker-toast"), copyText(code()), "Code");
  $("made-svg").onclick = () => copied($("maker-toast"), copyText(file()), "SVG");
  $("made-png").onclick = () => savePng(file(), getComputedStyle($("maker")).backgroundColor, `firchart-${made.type}.png`);
}
