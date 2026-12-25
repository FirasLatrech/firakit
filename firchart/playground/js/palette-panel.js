/* The colours panel: ready-made palettes, three chips to make your own, and a memory of the choice. */
import { colourChip } from "./colour-picker.js";
import { PALETTES, usePalette } from "./colours.js";
import { button, el } from "./ui.js";

const KEY = "firchart-palette";
const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const PARTS = ["main", "second", "soft"];

function remembered() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.yours?.length === 3 && saved.yours.every((c) => HEX.test(c))) PALETTES.yours = saved.yours;
    return Object.hasOwn(PALETTES, saved?.name) ? saved.name : "ocean";
  } catch {
    return "ocean";
  }
}

export function palettePanel(tiles, chips, label) {
  let current = remembered();

  function pick(name) {
    current = name;
    usePalette(name);
    label.textContent = name;
    for (const tile of tiles.children) {
      tile.setAttribute("aria-pressed", tile.dataset.name === name);
      paint(tile);
    }
    try { localStorage.setItem(KEY, JSON.stringify({ name, yours: PALETTES.yours })); } catch {}
  }
  const paint = (tile) => PALETTES[tile.dataset.name].forEach((colour, i) => tile.style.setProperty(`--${"abc"[i]}`, colour));

  tiles.append(...Object.keys(PALETTES).map((name) => {
    const tile = button("", "", () => pick(name));
    tile.innerHTML = `<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="name">${name}</span>`;
    tile.dataset.name = name;
    tile.title = `${name} colours`;
    tile.setAttribute("aria-label", `${name} colours`);
    return tile;
  }));
  chips.append(el("span", "sr", "Make your own colours"), ...PARTS.map((part, i) => {
    const chip = colourChip(part, `var(--c${i + 1})`, (colour) => {
      // changing one colour starts your own set from the one on screen
      PALETTES.yours = PALETTES[current].map((old, n) => (n === i ? colour : old));
      pick("yours");
      chip.querySelector("i").style.background = `var(--c${i + 1})`;
    });
    return chip;
  }));
  pick(current);
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("palette-ready")));
}
