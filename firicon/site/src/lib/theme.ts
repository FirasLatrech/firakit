import { useSyncExternalStore } from "react";
import { DARK, KEY } from "@/lib/theme.script";

export type Mode = "light" | "system" | "dark";
export type Theme = "light" | "dark";

const PAGE = { light: "#ffffff", dark: "#0f1012" };

/** The ink icon colour per theme, where a real hex is needed. Copied code uses currentColor for ink. */
export const INK: Record<Theme, string> = { light: "#262626", dark: "#d5d9e1" };
export const ON_SCREEN_INK = "var(--color-icon)";

function apply(mode: Mode) {
  const theme: Theme = mode === "system" ? (matchMedia(DARK).matches ? "dark" : "light") : mode;
  const root = document.documentElement;
  root.dataset.mode = mode;
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PAGE[theme]);
}

const currentMode = () => (document.documentElement.dataset.mode ?? "system") as Mode;

function subscribe(onChange: () => void) {
  apply(currentMode()); // also brings the theme-color meta tag in line after the first paint
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributeFilter: ["data-mode", "data-theme"] });
  const media = matchMedia(DARK);
  const onSystem = () => apply(currentMode());
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) apply((e.newValue ?? "system") as Mode); };
  media.addEventListener("change", onSystem);
  window.addEventListener("storage", onStorage);
  return () => {
    watch.disconnect();
    media.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  const mode = useSyncExternalStore(subscribe, currentMode, () => "system" as Mode);
  const theme = useSyncExternalStore(subscribe, () => (document.documentElement.dataset.theme ?? "light") as Theme, () => "light" as Theme);
  return { mode, theme };
}

/** Saves the choice; the new theme grows as a circle from the point that was clicked, where the browser can. */
export function setMode(mode: Mode, from?: { x: number; y: number }) {
  try { localStorage.setItem(KEY, mode); } catch {}
  const root = document.documentElement;
  const next = mode === "system" ? (matchMedia(DARK).matches ? "dark" : "light") : mode;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!from || still || next === root.dataset.theme || !document.startViewTransition) return apply(mode);
  root.style.setProperty("--reveal-x", `${from.x}px`);
  root.style.setProperty("--reveal-y", `${from.y}px`);
  // exactly to the farthest corner, so the circle moves for the whole of its time
  root.style.setProperty("--reveal-r", `${Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))}px`);
  // colours switch at once underneath; their own transitions would lag behind the circle
  // (set in the same step as the theme, so the page is restyled once, not twice)
  const reveal = document.startViewTransition(() => { root.classList.add("theme-switching"); apply(mode); });
  // the browser skips the reveal if the window resizes mid-way; the theme still applies, so that is not an error
  reveal.ready.catch(() => {});
  reveal.finished.finally(() => root.classList.remove("theme-switching"));
}
