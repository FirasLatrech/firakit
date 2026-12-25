/* Our own controls, so nothing looks like the operating system's. Each works with a mouse, a finger and the keyboard. */
import { paintIcons } from "./icons.js";

let ids = 0;
export const el = (tag, className = "", text) => {
  const node = Object.assign(document.createElement(tag), { className });
  if (text !== undefined) node.textContent = text;
  return node;
};
export const button = (className, text, onclick) => Object.assign(el("button", className, text), { type: "button", onclick });

/** A dropdown: a button, and a list that opens under it. */
export function menu(label, choices, current, onPick) {
  const wrap = el("div", "menu");
  const trigger = button("menu-button");
  const list = el("div", "menu-list");
  list.id = `menu-${++ids}`;
  list.popover = "auto";
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", label);
  trigger.setAttribute("popovertarget", list.id);
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.innerHTML = '<span></span><i data-icon="chevron-down"></i>';
  const show = (value) => {
    current = value;
    trigger.firstChild.textContent = value;
    trigger.setAttribute("aria-label", `${label}: ${value}`);
    for (const item of list.children) item.setAttribute("aria-selected", item.dataset.value === value);
  };
  list.append(...choices.map((choice) => {
    const item = button("", "", () => { show(choice); list.hidePopover(); trigger.focus(); onPick(choice); });
    item.dataset.value = choice;
    item.setAttribute("role", "option");
    item.innerHTML = '<span></span><i data-icon="check"></i>';
    item.firstChild.textContent = choice;
    return item;
  }));
  list.addEventListener("toggle", (e) => {
    const open = e.newState === "open";
    trigger.setAttribute("aria-expanded", open);
    if (!open) return;
    const at = trigger.getBoundingClientRect();
    const below = at.bottom + 6 + list.offsetHeight < innerHeight;
    list.style.top = `${below ? at.bottom + 6 : at.top - 6 - list.offsetHeight}px`;
    list.style.left = `${Math.max(8, Math.min(innerWidth - list.offsetWidth - 8, at.right - list.offsetWidth))}px`;
    list.querySelector('[aria-selected="true"]')?.focus();
  });
  list.onkeydown = (e) => {
    const items = [...list.children];
    const at = items.indexOf(document.activeElement);
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
    if (e.key === "Tab") list.hidePopover();
    if (to === undefined) return;
    e.preventDefault();
    items[(to + items.length) % items.length].focus();
  };
  // a list left behind by a scrolling page would float over the wrong card
  addEventListener("scroll", () => list.matches(":popover-open") && list.hidePopover(), { passive: true });
  paintIcons(trigger);
  paintIcons(list);
  wrap.append(trigger, list);
  show(current);
  wrap.set = show; // for a choice made somewhere else
  return wrap;
}

export function toggle(label, on, onChange) {
  const row = button("switch", "", () => {
    on = !on;
    row.setAttribute("aria-checked", on);
    onChange(on);
  });
  row.setAttribute("role", "switch");
  row.setAttribute("aria-checked", on);
  row.append(el("span", "", label), el("i"));
  return row;
}

export function slider(label, value, min, max, onChange) {
  const row = el("div", "slider");
  const out = el("output", "", value);
  const track = el("div", "slider-track");
  track.tabIndex = 0;
  track.setAttribute("role", "slider");
  track.setAttribute("aria-label", label);
  track.setAttribute("aria-valuemin", min);
  track.setAttribute("aria-valuemax", max);
  const set = (next, tell = true) => {
    value = Math.min(max, Math.max(min, Math.round(next)));
    out.textContent = value;
    track.setAttribute("aria-valuenow", value);
    track.style.setProperty("--at", (value - min) / (max - min));
    if (tell) onChange(value);
  };
  const point = (e) => {
    const box = track.getBoundingClientRect();
    set(min + ((e.clientX - box.left) / box.width) * (max - min));
  };
  track.onpointerdown = (e) => { track.setPointerCapture(e.pointerId); point(e); };
  track.onpointermove = (e) => track.hasPointerCapture(e.pointerId) && point(e);
  track.onkeydown = (e) => {
    const big = (max - min) / 10;
    const to = { ArrowRight: value + 1, ArrowUp: value + 1, ArrowLeft: value - 1, ArrowDown: value - 1, PageUp: value + big, PageDown: value - big, Home: min, End: max }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    set(to);
  };
  set(value, false);
  row.append(el("span", "", label), out, track);
  return row;
}

export function segmented(label, choices, current, onPick) {
  const row = el("div", "tabs");
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", label);
  row.append(...choices.map((choice) => {
    const item = button("", choice, () => {
      for (const other of row.children) other.setAttribute("aria-pressed", other === item);
      onPick(choice);
    });
    item.setAttribute("aria-pressed", choice === current);
    return item;
  }));
  return row;
}

export function field(label, value, onInput) {
  const row = el("label", "field");
  const input = Object.assign(el("input"), { type: "text", value, spellcheck: false, autocomplete: "off" });
  input.oninput = () => onInput(input.value);
  row.append(el("span", "", label), input);
  return row;
}
