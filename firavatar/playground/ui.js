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

