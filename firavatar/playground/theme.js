const KEY = "firavatar-theme";
const system = matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;
const resolve = (mode) => (mode === "system" ? (system.matches ? "dark" : "light") : mode);

function apply(mode) {
  root.dataset.mode = mode;
  root.dataset.theme = resolve(mode);
}

/** Saves the choice; the new theme grows as a circle from the switch, where the browser can. */
function setMode(mode, from) {
  try { localStorage.setItem(KEY, mode); } catch {}
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || resolve(mode) === root.dataset.theme || !document.startViewTransition) return apply(mode);
  root.style.setProperty("--reveal-x", `${from.x}px`);
  root.style.setProperty("--reveal-y", `${from.y}px`);
  root.style.setProperty("--reveal-r", `${Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))}px`);
  const reveal = document.startViewTransition(() => { root.classList.add("theme-switching"); apply(mode); });
  reveal.ready.catch(() => {});
  reveal.finished.finally(() => root.classList.remove("theme-switching"));
}

export function themeSwitch() {
  const thumb = document.querySelector(".thumb span");
  for (const input of document.querySelectorAll('input[name="theme"]')) {
    input.checked = input.value === root.dataset.mode;
    input.onchange = () => {
      const box = input.parentElement.getBoundingClientRect();
      thumb.classList.remove("stretch");
      void thumb.offsetWidth; // restarts the animation
      thumb.classList.add("stretch");
      setMode(input.value, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
    };
  }
  system.addEventListener("change", () => apply(root.dataset.mode));
}
