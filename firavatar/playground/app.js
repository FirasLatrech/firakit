import { listStyles } from "../dist/index.js";
import { openEditor } from "./editor.js";
import { copied, copyText } from "./export.js";
import { paintIcons } from "./icons.js";
import { lookList } from "./look-list.js";
import { parse } from "./looks.js";
import { maker } from "./maker.js";
import { products } from "./products.js";
import { COLOURS, colourName, swatches } from "./swatches.js";
import { stars } from "./stars.js";
import { themeSwitch } from "./theme.js";
import { segmented } from "./ui.js";
import { wall } from "./wall.js";

const $ = (id) => document.getElementById(id);
const state = { style: "all", look: "", round: 0, background: "" };

const board = wall($("grid"), $("more"), {
  onOpen: ({ style, seed }, background) => openEditor({ style, seed, background: background || "none" }),
  onCopy: (svg) => copied($("note"), copyText(svg), "SVG"),
  onCount: (shown) => { $("count").textContent = `${shown} ${shown === 1 ? "face" : "faces"}`; },
});

function draw() {
  const { name, looks } = parse($("name").value);
  const wanted = [...new Set([...looks, ...(state.look ? [state.look] : [])])];
  const styles = state.style === "all" ? listStyles() : [state.style];
  const shown = board.show({ name, looks: wanted, styles, round: state.round }, state.background);
  const asked = wanted.join(", ");
  $("status").textContent = shown ? "" : `No ${state.style === "all" ? "" : `${state.style} `}face has all of: ${asked}. Try fewer looks, or another style.`;
  $("clear").hidden = !$("name").value;
  document.querySelector(".keys").hidden = Boolean($("name").value);
}

const looks = lookList({ list: $("styles"), narrow: $("types"), count: $("look-count") }, (look) => {
  Object.assign(state, { look, round: 0 });
  draw();
});

$("families").append(segmented("Style", ["all", ...listStyles()], "all", (style) => {
  Object.assign(state, { style, round: 0, look: looks.use(style) });
  draw();
}));
$("sizes").append(segmented("Face size", ["small", "medium", "large"], "medium", (size) => { $("grid").dataset.size = size; }));

function search() {
  const input = $("name");
  const changed = () => { state.round = 0; draw(); };
  const empty = () => { input.value = ""; changed(); };
  input.oninput = changed;
  $("clear").onclick = () => { empty(); input.focus(); };
  addEventListener("keydown", (e) => {
    if ($("editor").open || $("maker").open) return;
    const command = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
    if (command || (e.key === "/" && document.activeElement !== input)) { e.preventDefault(); input.focus(); input.select(); }
    else if (e.key === "Escape" && document.activeElement === input) { empty(); input.blur(); }
  });
}

$("shuffle").onclick = () => { state.round += 1; draw(); };
swatches($("backdrop"), ["", ...COLOURS], "", (value) => {
  state.background = value;
  $("backdrop-name").textContent = colourName(value);
  draw();
});
$("backdrop-name").textContent = colourName("");
paintIcons();
themeSwitch();
products($("products"), $("arrow"));
stars($("github"));
maker($("make"), () => (state.style === "all" ? [] : [state.style]));
looks.use("all");
search();
draw();
