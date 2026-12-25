/* A chart that lives in a page: it fits its box, moves between data, and answers the pointer and the arrow keys. */
import { focus, pick } from "../engine/pick.js";
import { between } from "../engine/tween.js";
import { createChart } from "../index.js";
import type { ChartOptions, Reading, Scene } from "../types.js";
import { locate } from "./locate.js";
import { motion } from "./motion.js";
import { painter } from "./patch.js";
import { tip } from "./tip.js";

export interface LiveOptions extends Omit<ChartOptions, "width"> {
  /** false shows every change at once. People who ask their system for less motion always get that. */
  animate?: boolean;
  /** Called on a click, tap or Enter on a place in the chart. */
  onSelect?: (reading: Reading, point: number) => void;
}
export interface LiveChart {
  /** Changes some options, or all of them, and moves to the new drawing. */
  update: (options: Partial<LiveOptions>, type?: string) => void;
  /** Replaces the options: one left out goes back to its default. Series the reader hid stay hidden. */
  set: (options: LiveOptions, type?: string) => void;
  destroy: () => void;
}
const [ENTER, MOVE, HOVER] = [900, 600, 220];

export function mountChart(box: HTMLElement, type: string, options: LiveOptions): LiveChart {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const card = tip();
  const view = motion(painter(svg), () => options.animate !== false);
  let scene: Scene;
  let [drawn, at, wide] = ["", -1, 0];
  let chosen: readonly string[] | undefined; // the series the reader hid, from the legend
  let entered = typeof IntersectionObserver === "undefined" || view.still();

  svg.setAttribute("role", "img");
  svg.style.cssText = "display:block;overflow:visible;touch-action:pan-y";
  const before = { position: box.style.position, tab: box.getAttribute("tabindex") };
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  if (before.tab === null) box.tabIndex = 0; // so the arrow keys can reach it
  box.replaceChildren(svg, card.el);
  const restore = () => {
    box.replaceChildren();
    box.style.position = before.position;
    if (before.tab === null) box.removeAttribute("tabindex");
  };
  /** The room inside the padding, where the drawing goes; the card has to start there too. */
  function room() {
    const { paddingLeft, paddingRight, paddingTop } = getComputedStyle(box);
    [card.el.style.left, card.el.style.top] = [paddingLeft, paddingTop];
    return box.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
  }

  function draw(time: number) {
    wide = Math.max(0, room()) || 600;
    const chart = createChart(type, { font: "inherit", toggle: true, ...options, width: wide });
    if (chart.svg === drawn) return; // the same drawing: whatever is moving may finish
    drawn = chart.svg;
    scene = chart.scene;
    const height = options.height ?? 300;
    for (const [key, value] of Object.entries({ width: wide, height, viewBox: `0 0 ${wide} ${height}`, "aria-label": chart.summary, "font-family": options.font ?? "inherit" })) svg.setAttribute(key, String(value));
    at = -1;
    card.hide();
    // a chart below the fold waits at its starting point, so it is seen growing
    if (entered) view.move(scene.marks, time);
    else view.show(between([], scene.marks, 0));
  }

  function go(point: number) {
    if (point === at) return;
    at = point;
    view.move(focus(scene, at), HOVER, 0);
    if (at < 0) return card.hide();
    card.show(scene.read(at), scene.points[at].x, scene.points[at].y, wide);
  }
  /** Takes other options. When they cannot be drawn it says why, and keeps the ones it had. */
  function change(all: LiveOptions, next: string) {
    const last = [options, type] as const;
    [options, type] = [all, next];
    try {
      draw(MOVE);
    } catch (error) {
      [options, type] = last;
      throw error;
    }
  }
  /** Hides a series, or brings it back. The last one stays. */
  function flip(name: string) {
    const hidden = new Set(options.hidden);
    if (!hidden.delete(name)) hidden.add(name);
    if (hidden.size >= (scene.legend?.length ?? 0)) return;
    chosen = [...hidden];
    change({ ...options, hidden: chosen }, type);
  }
  function point(e: PointerEvent) {
    const { x, y, key } = locate(svg, scene, wide, e);
    svg.style.cursor = key ? "pointer" : "";
    go(key ? -1 : pick(scene, x, y));
  }
  function click(e: MouseEvent) {
    const { x, y, key } = locate(svg, scene, wide, e);
    if (key) return flip(key.name);
    const found = pick(scene, x, y);
    if (found >= 0) options.onSelect?.(scene.read(found), found);
  }
  function key(e: KeyboardEvent) {
    if (e.target !== box || e.metaKey || e.ctrlKey || e.altKey) return; // Cmd+1 is for the browser
    const series = scene.legend?.[Number(e.key) - 1];
    if (series) return flip(series.name); // 1 to 9 hide and show series
    if (e.key === "Enter" && at >= 0) return options.onSelect?.(scene.read(at), at);
    const last = scene.points.length - 1;
    const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at < 0 ? last : at - 1, ArrowUp: at < 0 ? last : at - 1, Home: 0, End: last, Escape: -1 }[e.key];
    if (to === undefined) return;
    if (e.key !== "Escape") e.preventDefault();
    go(e.key === "Escape" ? -1 : Math.min(last, Math.max(0, to)));
  }
  const leave = () => go(-1);
  const events = { pointermove: point, pointerdown: point, pointerleave: leave, blur: leave, keydown: key, click } as unknown as Record<string, EventListener>;
  const listener = (name: string) => (name.startsWith("pointer") || name === "click" ? svg : box);

  try {
    draw(ENTER);
  } catch (error) {
    restore(); // nothing was drawn, so the box goes back to how it was
    throw error;
  }
  for (const [name, does] of Object.entries(events)) listener(name).addEventListener(name, does);
  const seen = entered ? undefined : new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen!.disconnect();
    entered = true;
    view.move(scene.marks, ENTER);
  }, { threshold: 0.2 });
  seen?.observe(box);
  const watch = new ResizeObserver(() => room() > 0 && room() !== wide && draw(0));
  watch.observe(box);

  return {
    update: (some, next = type) => change({ ...options, ...some }, next),
    set: (all, next = type) => change(all.hidden === undefined && chosen ? { ...all, hidden: chosen } : all, next),
    destroy() {
      view.stop();
      seen?.disconnect();
      watch.disconnect();
      for (const [name, does] of Object.entries(events)) listener(name).removeEventListener(name, does);
      restore();
    },
  };
}
