/* Where the pointer is, in the chart's own pixels, and whether it is on a legend entry. */
import type { Scene } from "../types.js";

export function locate(svg: SVGSVGElement, scene: Scene, width: number, e: MouseEvent) {
  const r = svg.getBoundingClientRect();
  const scale = r.width ? width / r.width : 1;
  const [x, y] = [(e.clientX - r.left) * scale, (e.clientY - r.top) * scale];
  return { x, y, key: scene.legend?.find((k) => x >= k.x && x <= k.x + k.w && y >= k.y && y <= k.y + k.h) };
}
