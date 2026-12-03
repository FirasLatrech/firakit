import { shift } from "./shift.js";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const touch = matchMedia("(hover: none)");
const clamp = (n) => Math.max(-1, Math.min(1, n));

/** Eases one avatar toward a turn. `find` returns its <svg>; `card` also tips the whole picture. */
export function turner(find, card = 0) {
  let x = 0, y = 0, toX = 0, toY = 0, frame = 0;

  function paint() {
    const svg = find();
    if (!svg) return;
    shift(svg, x, y);
    if (card) svg.style.transform = `perspective(700px) rotateY(${(x * card).toFixed(2)}deg) rotateX(${(-y * card).toFixed(2)}deg)`;
  }
  function step() {
    x += (toX - x) * 0.14;
    y += (toY - y) * 0.14;
    paint();
    frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.004 ? requestAnimationFrame(step) : 0;
  }
  return {
    to(a, b) {
      if (calm.matches) return;
      [toX, toY] = [clamp(a), clamp(b)];
      frame ||= requestAnimationFrame(step);
    },
    paint, // after the drawing is replaced
  };
}

/** Where the pointer is, seen from the middle of an element: -1..1 once it is `reach` pixels away. */
export function toward(el, event, reach) {
  const box = el.getBoundingClientRect();
  return [(event.clientX - box.left - box.width / 2) / reach, (event.clientY - box.top - box.height / 2) / reach];
}

/** The editor preview follows the pointer; without one (touch) it follows a finger, and sways when left alone. */
export function livePreview(dialog, stage) {
  const turn = turner(() => stage.querySelector("svg"), 9);
  let held = 0;
  const follow = (e) => { held = performance.now(); turn.to(...toward(stage, e, 320)); };
  dialog.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") follow(e); });
  dialog.addEventListener("pointerleave", () => turn.to(0, 0));
  stage.addEventListener("pointermove", follow);
  stage.addEventListener("pointerdown", follow);
  setInterval(() => {
    const now = performance.now();
    if (dialog.open && touch.matches && now - held > 2500) turn.to(Math.sin(now / 900) * 0.7, Math.cos(now / 1400) * 0.35);
  }, 60);
  return turn;
}

/** Each face in the grid turns toward the pointer while it is over it. */
export function liveGrid(grid) {
  const turns = new WeakMap();
  const of = (face) => turns.get(face) ?? turns.set(face, turner(() => face.querySelector("svg"))).get(face);
  grid.addEventListener("pointermove", (e) => {
    const face = e.target.closest(".face");
    if (face && e.pointerType === "mouse") of(face).to(...toward(face, e, face.clientWidth / 2));
  });
  grid.addEventListener("pointerout", (e) => {
    const face = e.target.closest(".face");
    if (face && !face.contains(e.relatedTarget)) of(face).to(0, 0);
  });
}
