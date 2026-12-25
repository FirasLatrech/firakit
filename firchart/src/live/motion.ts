/* Carries the drawing on screen to the next one. Whatever is moving starts again from where it is. */
import { between } from "../engine/tween.js";
import type { Mark } from "../types.js";

const MANY = 1500; // past this many marks a frame takes too long to move them all

export function motion(paint: (marks: Mark[]) => void, wanted: () => boolean) {
  let shown: Mark[] = [];
  let frame = 0;
  const still = () => !wanted() || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (marks: Mark[]) => paint((shown = marks));
  const stop = () => cancelAnimationFrame(frame);

  function move(to: Mark[], time: number, lag?: number) {
    stop();
    const from = shown;
    if (!time || from.length + to.length > MANY || still()) return show(to);
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / time);
      show(between(from, to, t, lag));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }
  return { show, move, stop, still };
}
