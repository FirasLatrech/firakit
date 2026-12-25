/* Marks as living SVG elements: each keeps its element as long as it is in the drawing. */
import { defs } from "../engine/paint.js";
import { toElement } from "../engine/render.js";
import type { Mark } from "../types.js";

const SVG = "http://www.w3.org/2000/svg";
type Known = { el: SVGElement; attrs: Record<string, string | number> };

let charts = 0;

export function painter(svg: SVGSVGElement): (marks: Mark[]) => void {
  const uid = `fcl${++charts}`; // its own ids, so a hidden chart never takes another's gradient with it
  const shared = document.createElementNS(SVG, "defs");
  svg.append(shared);
  let painted = "";
  let known = new Map<string, Known>();
  return (marks) => {
    const next = new Map<string, Known>();
    const paint = defs(marks, uid);
    if (paint !== painted) shared.innerHTML = painted = paint;
    let after: ChildNode | null = shared.nextSibling;
    for (const mark of marks) {
      const { tag, attrs, text } = toElement(mark, uid);
      let old = known.get(mark.key);
      if (old && old.el.tagName !== tag) old = undefined;
      const el = old?.el ?? (document.createElementNS(SVG, tag) as SVGElement);
      for (const key in attrs) if (old?.attrs[key] !== attrs[key]) el.setAttribute(key, String(attrs[key]));
      for (const key in old?.attrs) if (!(key in attrs)) el.removeAttribute(key);
      if (text !== undefined && el.textContent !== text) el.textContent = text;
      next.set(mark.key, { el, attrs });
      if (el === after) after = after.nextSibling;
      else svg.insertBefore(el, after);
    }
    for (const [key, { el }] of known) if (next.get(key)?.el !== el) el.remove();
    known = next;
  };
}
