/* The small card that shows the values under the pointer. */
import type { Reading } from "../types.js";

const make = (tag: string, css: string, text?: string) => {
  const el = document.createElement(tag);
  el.style.cssText = css;
  if (text !== undefined) el.textContent = text; // never markup: names come from data
  return el;
};

export interface Tip {
  el: HTMLElement;
  show: (reading: Reading, x: number, y: number, width: number) => void;
  hide: () => void;
}

export function tip(): Tip {
  const el = make("div", "position:absolute;left:0;top:0;z-index:1;box-sizing:border-box;max-width:min(260px,100%);padding:8px 12px;border-radius:12px;" +
    "border:1px solid rgb(128 128 128/.25);box-shadow:0 8px 24px -8px rgb(0 0 0/.3);font-size:13px;line-height:1.55;pointer-events:none;opacity:0;" +
    "transition:opacity .15s,transform .2s cubic-bezier(.22,1,.36,1);background:Canvas");
  el.className = "firchart-tip";
  el.setAttribute("role", "status"); // read out when the arrow keys move it
  // white behind dark text and dark behind light text, whatever theme the page has; older browsers keep Canvas
  el.style.background = "var(--firchart-tip,oklch(from currentColor clamp(.27,(.6 - l)*1000,1) 0 0))";
  let open = false;
  return {
    el,
    show({ title, rows }, x, y, width) {
      el.replaceChildren(
        make("div", "font-weight:600;overflow-wrap:anywhere", title),
        ...rows.map((row) => {
          const line = make("div", "display:flex;align-items:center;gap:8px");
          const dot = make("span", `flex:none;width:8px;height:8px;border-radius:50%;background:${row.color ?? "transparent"}`);
          line.append(dot, make("span", "flex:1;opacity:.7;overflow-wrap:anywhere", row.name), make("span", "font-weight:600;padding-left:12px;white-space:nowrap", row.value));
          return line;
        }),
      );
      const [w, h] = [el.offsetWidth, el.offsetHeight];
      const left = Math.max(0, Math.min(width - w, x - w / 2));
      const top = y - h - 14 < -h / 2 ? y + 18 : y - h - 14; // above the point, or below it near the top
      if (!open) {
        el.style.transitionProperty = "opacity"; // it appears in place instead of flying in from the last one
        requestAnimationFrame(() => (el.style.transitionProperty = "opacity,transform"));
      }
      open = true;
      el.style.transform = `translate(${Math.round(left)}px,${Math.round(top)}px)`;
      el.style.opacity = "1";
    },
    hide() {
      open = false;
      el.style.opacity = "0";
    },
  };
}
