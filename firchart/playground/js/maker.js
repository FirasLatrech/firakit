/*
 * Create with AI, with one box: describe a chart to copy a prompt for any assistant, or paste its answer and the
 * chart draws itself. No key needed.
 */
import { createChart, mountChart, readSpec } from "../../dist/index.js";
import { COMMON, resolve } from "./colours.js";
import { literal } from "./editor.js";
import { copyText, savePng } from "./export.js";

const $ = (id) => document.getElementById(id);
const EXAMPLES = {
  donut: { type: "donut", data: { Pro: 46, Team: 28, Free: 26 }, centerLabel: "customers" },
  gauge: { type: "gauge", data: { "out of 100": 72 } },
  sankey: { type: "sankey", data: [["Search", "Site", 40], ["Social", "Site", 25], ["Site", "Signup", 18], ["Site", "Left", 47]].map(([from, to, value]) => ({ from, to, value })) },
  combo: { type: "combo", data: ["Jan", "Feb", "Mar", "Apr"].map((month, i) => ({ month, revenue: [42, 48, 55, 66][i], profit: [12, 15, 19, 27][i] })), prefix: "$", suffix: "K" },
};
const START = "Works with any assistant. No key needed.";
let guide = "";
let live, made, error;

/** The spec in the playground's colours, unless it brings its own. */
function dressed({ type, options }, more) {
  const { colors, onColors, ...theme } = COMMON;
  return { type, options: { ...theme, ...(!options.colors && { colors, onColors }), ...options, ...more } };
}
const looksLikeSpec = (text) => /^\s*[{`]|"type"\s*:/.test(text);

function note(text, bad = false) {
  $("maker-note").textContent = text;
  $("maker-note").classList.toggle("bad", bad);
}

function show(next) {
  made = next;
  live?.destroy();
  live = undefined;
  $("made").replaceChildren();
  $("made").hidden = $("mk-actions").hidden = !made;
  $("examples").hidden = Boolean(made);
  if (made) live = mountChart($("made"), made.type, made.options);
}

/** Reads the box again: what is in it decides what the button does. */
function read() {
  const box = $("wish");
  const text = box.value.trim();
  box.style.height = "auto";
  box.style.height = `${box.scrollHeight}px`;
  error = undefined;
  if (looksLikeSpec(text)) {
    try {
      const next = dressed(readSpec(text), { height: 300 });
      createChart(next.type, next.options); // data that does not suit the type stops here
      show(next);
      note(`${next.type} chart, ready`);
    } catch (failed) {
      error = failed.message; // the last good chart stays while you type
      note(error, true);
    }
  } else {
    show(undefined);
    note(START);
  }
  const button = $("copy-prompt");
  button.textContent = error ? "copy error for AI" : "copy prompt";
  button.hidden = looksLikeSpec(text) && !error;
  button.disabled = !text;
}

async function ask() {
  const text = $("wish").value.trim();
  const message = error
    ? `That chart spec was refused: ${error}\nPlease send the corrected JSON.`
    : `${guide}\n---\n\nUsing the guide above, make this chart:\n${text}\n\nAnswer with one JSON code block and nothing else.`;
  try {
    await copyText(message);
  } catch {
    return note("The browser blocked the clipboard", true);
  }
  if (error) return note("Error copied. Send it to your AI.");
  $("wish").value = "";
  $("wish").placeholder = "Now paste the answer here";
  read();
  note("Prompt copied. Paste it into your AI.");
}

function code() {
  const { paper, callout, onColors, ...own } = made.options;
  return resolve(`import { mountChart } from "firchart";\n\nmountChart(document.querySelector("#chart"), "${made.type}", ${literal(own)});\n`, $("made"));
}
const file = () => resolve(createChart(made.type, { ...made.options, width: $("made").clientWidth || 560 }).svg, $("made"));
const give = (text, what) => copyText(text).then(() => note(`${what} copied`), () => note("The browser blocked the clipboard", true));

export function maker(open) {
  $("examples").append(...Object.entries(EXAMPLES).map(([name, spec]) => {
    const tile = Object.assign(document.createElement("button"), { type: "button" });
    const small = dressed({ type: spec.type, options: { ...spec, type: undefined } }, { width: 112, height: 72, axes: false, centerLabel: undefined, center: "" });
    delete small.options.type;
    // the engine escapes everything it draws, and these examples are our own
    tile.innerHTML = `${createChart(small.type, small.options).svg}<span>${name}</span>`;
    tile.querySelector("svg").removeAttribute("role");
    tile.querySelector("svg").setAttribute("aria-hidden", "true");
    tile.onclick = () => {
      $("wish").value = JSON.stringify(spec);
      read();
    };
    return tile;
  }));
  open.onclick = async () => {
    $("maker").showModal();
    read();
    $("wish").focus();
    // fetched ahead, so that copying happens right on the click, which some browsers insist on
    guide ||= await fetch("../llms.txt").then((r) => (r.ok ? r.text() : ""), () => "");
  };
  $("wish").oninput = read;
  $("copy-prompt").onclick = ask;
  $("made-code").onclick = () => give(code(), "Code");
  $("made-svg").onclick = () => give(file(), "SVG");
  $("made-png").onclick = () => savePng(file(), getComputedStyle($("maker")).backgroundColor, `firchart-${made.type}.png`);
}
