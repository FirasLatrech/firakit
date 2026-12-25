/* A row of colour chips; each opens a small palette with room to type any hex colour. */
import { button, el } from "./ui.js";

const CHOICES = ["#2f6bff", "#22c3ee", "#a9c1ff", "#0e1a3a", "#7c4dff", "#c9b8ff", "#f062b5", "#d6336c", "#f4622a", "#f5b400", "#8bc34a", "#0f8f6f", "#14b8a6", "#64748b", "#c3d0e0", "#e5484d", "#16a34a", "#111827"];
let ids = 0;

export function colourChip(label, current, onPick) {
  const wrap = el("div", "chip");
  const list = el("div", "menu-list palette");
  list.id = `colour-${++ids}`;
  list.popover = "auto";
  const trigger = button("chip-button");
  trigger.setAttribute("popovertarget", list.id);
  trigger.setAttribute("aria-label", `Colour of ${label}`);
  trigger.title = label;
  const dot = el("i");
  dot.style.background = current;
  trigger.append(dot, el("span", "", label));
  const hex = Object.assign(el("input"), { type: "text", placeholder: "#2f6bff", spellcheck: false, autocomplete: "off" });
  hex.setAttribute("aria-label", `Hex colour of ${label}`);
  const choose = (value) => { dot.style.background = value; onPick(value); };
  list.append(...CHOICES.map((colour) => {
    const item = button("swatch", "", () => { choose(colour); list.hidePopover(); });
    item.style.background = colour;
    item.setAttribute("aria-label", colour);
    return item;
  }), hex);
  hex.oninput = () => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex.value.trim()) && choose(hex.value.trim());
  list.addEventListener("toggle", (e) => {
    if (e.newState !== "open") return;
    const at = trigger.getBoundingClientRect();
    const below = at.bottom + 6 + list.offsetHeight < innerHeight;
    list.style.top = `${below ? at.bottom + 6 : at.top - 6 - list.offsetHeight}px`;
    list.style.left = `${Math.max(8, Math.min(innerWidth - list.offsetWidth - 8, at.left))}px`;
  });
  wrap.append(trigger, list);
  return wrap;
}
