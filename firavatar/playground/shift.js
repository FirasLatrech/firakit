/** How far a layer one step in front of the head travels at full turn, on the 100-unit canvas. */
export const REACH = 3.2;

/** Moves each `data-z` layer of an avatar for a turn of x, y in -1..1. At 0, 0 the drawing is the original. */
export function shift(svg, x, y) {
  for (const layer of svg.querySelectorAll("[data-z]")) {
    const z = Number(layer.dataset.z) * REACH;
    // a mirrored face flips its own x axis, so flip it back
    const side = layer.closest('[transform^="matrix(-1"]') ? -1 : 1;
    layer.setAttribute("transform", `translate(${(x * z * side).toFixed(2)} ${(y * z * 0.7).toFixed(2)})`);
  }
}
