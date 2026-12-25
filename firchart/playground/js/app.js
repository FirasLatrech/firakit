import { listCharts } from "../../dist/index.js";
import { board } from "./board.js";
import { editor, openEditor } from "./editor.js";
import { FAMILIES } from "./families.js";
import { glyph } from "./glyphs.js";
import { maker } from "./maker.js";
import { paintIcons } from "./icons.js";
import { palettePanel } from "./palette-panel.js";
import { products } from "./products.js";
import { stars } from "./stars.js";
import { themeSwitch } from "./theme.js";
import { menu, segmented } from "./ui.js";

const $ = (id) => document.getElementById(id);
const SIZES = { small: 196, medium: 222, large: 330 };
const state = { type: "", family: "all", seed: 0 };

palettePanel($("palettes"), $("tune"), $("palette-name")); // before the cards, so they are born in your colours
paintIcons();
themeSwitch();
editor();
maker($("make"));
const { cards, wall } = board($("board"), openEditor);

function filter() {
  const words = $("name").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const family = FAMILIES[state.family];
  let shown = 0;
  for (const card of cards) {
    const match = (!state.type || card.types.includes(state.type))
      && (!family || card.types.some((t) => family.includes(t)))
      && words.every((w) => card.words.includes(w));
    card.el.hidden = !match;
    shown += match;
  }
  $("status").textContent = shown ? "" : `No chart matches "${$("name").value || state.type}".`;
  $("count").textContent = `${shown} ${shown === 1 ? "card" : "cards"}`;
  $("clear").hidden = !$("name").value;
  document.querySelector(".keys").hidden = Boolean($("name").value);
  wall.arrange();
}

/** The tabs choose a family and the sidebar one type, so choosing in one lets go of the other. */
function choose(family, type) {
  Object.assign(state, { family, type });
  for (const row of $("styles").querySelectorAll("button")) row.setAttribute("aria-pressed", row.dataset.type === type);
  for (const tab of $("families").querySelectorAll("button")) tab.setAttribute("aria-pressed", tab.textContent === family);
  typeMenu.set(type || "all types");
  filter();
}

/** On a narrow window the sidebar's list becomes a menu. */
let typeMenu;
function toolbar() {
  typeMenu = menu("Chart type", ["all types", ...listCharts()], "all types", (name) => choose(name === "all types" ? "all" : "", name === "all types" ? "" : name));
  $("types").append(typeMenu);
  $("families").append(segmented("Chart family", ["all", ...Object.keys(FAMILIES)], "all", (name) => choose(name, "")));
  $("sizes").append(segmented("Card size", Object.keys(SIZES), "medium", (name) => wall.size(SIZES[name])));
}

function typeList() {
  $("type-count").textContent = listCharts().length;
  const rowFor = (type) => {
    const row = document.createElement("button");
    row.type = "button";
    row.innerHTML = `${glyph(type)}<span>${type || "all"}</span><output>${type ? cards.filter((c) => c.types.includes(type)).length : cards.length}</output>`;
    row.dataset.type = type;
    row.setAttribute("aria-pressed", type === state.type);
    row.onclick = () => choose(type ? "" : "all", type);
    return row;
  };
  const known = Object.values(FAMILIES).flat();
  const families = { ...FAMILIES, more: listCharts().filter((t) => !known.includes(t)) };
  $("styles").append(rowFor(""), ...Object.entries(families).flatMap(([name, types]) => {
    if (!types.length) return [];
    const heading = Object.assign(document.createElement("h3"), { textContent: name });
    return [heading, ...types.map(rowFor)];
  }));
}

$("name").oninput = filter;
$("clear").onclick = () => { $("name").value = ""; filter(); $("name").focus(); };
$("shuffle").onclick = () => { state.seed += 1; for (const card of cards) card.shuffle(state.seed); };
addEventListener("keydown", (e) => {
  if ($("editor").open || $("maker").open) return;
  const input = $("name");
  const command = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
  if (command || (e.key === "/" && document.activeElement !== input)) { e.preventDefault(); input.focus(); input.select(); }
  else if (e.key === "Escape" && document.activeElement === input) { input.value = ""; filter(); input.blur(); }
});
typeList();
products($("products"), $("arrow"));
stars($("github"));
toolbar();
filter();
