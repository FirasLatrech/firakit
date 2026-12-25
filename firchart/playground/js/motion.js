/* Movement outside the charts: numbers that count to their new value, and live feeds. */
import { paintIcons } from "./icons.js";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

/** Writes `text`, counting every number in it from what was there before. */
export function roll(el, text) {
  const before = el.dataset.text?.match(NUMBER);
  const after = text.match(NUMBER);
  el.dataset.text = text;
  cancelAnimationFrame(el.rolling);
  if (!before || !after || before.length !== after.length || still()) return (el.textContent = text);
  let start = 0;
  const step = (now) => {
    start ||= now;
    const t = Math.min(1, (now - start) / 600);
    const eased = 1 - (1 - t) ** 4;
    let i = 0;
    el.textContent = t === 1 ? text : text.replace(NUMBER, (to) => {
      const [a, b] = [before[i++], to].map((n) => Number(n.replaceAll(",", "")));
      const places = to.split(".")[1]?.length ?? 0;
      return (a + (b - a) * eased).toLocaleString("en", { minimumFractionDigits: places, maximumFractionDigits: places, useGrouping: to.includes(",") });
    });
    if (t < 1) el.rolling = requestAnimationFrame(step);
  };
  el.rolling = requestAnimationFrame(step);
}

/** Calls `next` while the card can be seen, and returns the button that pauses it. */
export function live(title, card, next, every = 1500) {
  let running = !still();
  let seen = false;
  const button = Object.assign(document.createElement("button"), { type: "button", className: "open" });
  const show = () => {
    button.innerHTML = `<span data-icon="${running ? "pause" : "play"}"></span>`;
    button.setAttribute("aria-label", `${running ? "Pause" : "Start"} ${title}`);
    paintIcons(button);
  };
  button.onclick = () => { running = !running; show(); };
  new IntersectionObserver(([entry]) => (seen = entry.isIntersecting)).observe(card);
  setInterval(() => running && seen && !document.hidden && !card.querySelector(".chart:hover") && next(), every);
  show();
  return button;
}
