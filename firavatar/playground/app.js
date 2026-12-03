import { createAvatar, listStyles } from "../dist/index.js";
import { openEditor } from "./editor.js";
import { copied, copyText } from "./export.js";
import { paintIcons } from "./icons.js";
import { findSeeds, parse } from "./looks.js";
import { COLOURS, swatches } from "./swatches.js";
import { themeSwitch } from "./theme.js";
import { liveGrid } from "./tilt.js";

// Running locally, the switcher opens the local icon site; anywhere else, its folder in the repository.
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const FIRICON_URL = LOCAL ? "http://localhost:3217/" : "https://github.com/FirasLatrech/firakit/tree/main/firicon";
const COUNT = 60;
const $ = (id) => document.getElementById(id);
const state = { style: "ink", batch: 0, background: "" };

const avatar = (style, options) => createAvatar(style, { size: 256, ...options }).svg;

function draw() {
  const background = state.background || undefined;
  const query = parse($("name").value);
  if (query.looks.length) pickStyle("ink"); // the search knows the parts of ink faces
  const seeds = findSeeds(query, state.batch, COUNT);
  const asked = query.looks.join(", ");
  $("status").textContent = !query.looks.length ? "" : seeds.length ? `Ink faces with ${asked}` : `No face has all of: ${asked}. Random faces keep beards off long hair, and hats hide hair.`;
  $("grid").classList.toggle("plain", !background);
  $("grid").replaceChildren(...seeds.map((seed, i) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.style.setProperty("--i", Math.min(i, 40));
    button.setAttribute("aria-label", `Open avatar ${seed}`);
    button.title = seed;
    button.innerHTML = avatar(state.style, { seed, background, depth: true });
    button.onclick = () => openEditor(state.style, seed, background);
    const copy = document.createElement("button");
    copy.className = "copy";
    copy.setAttribute("aria-label", `Copy ${seed} as SVG`);
    copy.innerHTML = '<span data-icon="copy"></span>copy';
    copy.onclick = () => copied($("note"), copyText(avatar(state.style, { seed, background })), "SVG");
    button.className = "face";
    paintIcons(copy);
    item.append(button, copy);
    return item;
  }));
}

function pickStyle(name) {
  state.style = name;
  for (const row of $("styles").children) row.setAttribute("aria-pressed", row.dataset.style === name);
}

function styleList() {
  $("style-count").textContent = listStyles().length;
  $("styles").parentElement.hidden = listStyles().length < 2; // one style needs no list
  $("styles").append(...listStyles().map((name) => {
    const row = document.createElement("button");
    row.innerHTML = `${avatar(name, { seed: "firas" })}<span>${name}</span>`;
    row.dataset.style = name;
    row.setAttribute("aria-pressed", name === state.style);
    row.onclick = () => {
      const query = parse($("name").value);
      if (name !== "ink" && query.looks.length) setName(query.name);
      state.batch = 0;
      pickStyle(name);
      draw();
    };
    return row;
  }));
}

function setName(value) {
  $("name").value = value;
  $("clear").hidden = !value;
  document.querySelector(".keys").hidden = Boolean(value);
}

function search() {
  const input = $("name");
  const changed = () => { state.batch = 0; setName(input.value); draw(); };
  input.oninput = changed;
  $("clear").onclick = () => { input.value = ""; changed(); input.focus(); };
  addEventListener("keydown", (e) => {
    if ($("editor").open) return;
    const command = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
    if (command || (e.key === "/" && document.activeElement !== input)) { e.preventDefault(); input.focus(); input.select(); }
    else if (e.key === "Escape" && document.activeElement === input) { input.value = ""; changed(); input.blur(); }
  });
}

$("products").addEventListener("beforetoggle", (e) => {
  if (e.newState !== "open") return;
  const at = $("arrow").getBoundingClientRect();
  e.target.style.left = `${Math.max(Math.min(at.right - 220, innerWidth - 228), 8)}px`;
  e.target.style.top = `${at.bottom + 8}px`;
});
$("to-firicon").href = FIRICON_URL;
$("shuffle").onclick = () => { state.batch += 1; draw(); };
swatches($("backdrop"), ["", ...COLOURS], "", (value) => { state.background = value; draw(); });
paintIcons();
liveGrid($("grid"));
themeSwitch();
styleList();
search();
draw();
