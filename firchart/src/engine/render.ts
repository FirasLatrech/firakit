/* The only place that knows SVG: it turns a mark into one element. */
import { escape } from "../safe.js";
import type { Mark } from "../types.js";
import { areaPath, linePath, round } from "./curve.js";
import { paintFor } from "./paint.js";
import { rectPath, slicePath } from "./shapes.js";

export interface Element {
  tag: "path" | "circle" | "text";
  attrs: Record<string, string | number>;
  text?: string;
}

function element(m: Mark): Element {
  switch (m.kind) {
    case "rect":
      return { tag: "path", attrs: { d: rectPath(m), fill: m.fill } };
    case "slice":
      return { tag: "path", attrs: { d: slicePath(m), fill: m.fill } };
    case "area":
      return { tag: "path", attrs: { d: areaPath(m.xs, m.ys, m.base, m.curve), fill: m.fill } };
    case "dot":
      return { tag: "circle", attrs: { cx: round(m.x), cy: round(m.y), r: round(Math.max(0, m.r)), fill: m.fill, ...(m.stroke && { stroke: m.stroke, "stroke-width": m.width ?? 2 }) } };
    case "text": {
      const attrs: Element["attrs"] = { x: round(m.x), y: round(m.y + m.size * 0.35), "font-size": m.size, fill: m.fill };
      if (m.anchor && m.anchor !== "start") attrs["text-anchor"] = m.anchor;
      if (m.weight) attrs["font-weight"] = m.weight;
      return { tag: "text", attrs, text: m.text };
    }
    case "line": {
      const attrs: Element["attrs"] = {
        d: linePath(m.xs, m.ys, m.curve, m.close), fill: "none", stroke: m.stroke, "stroke-width": m.width,
        "stroke-linecap": "round", "stroke-linejoin": "round",
      };
      if (m.dash) attrs["stroke-dasharray"] = `${m.dash} ${m.dash}`;
      if (m.upto !== undefined && m.upto < 1) Object.assign(attrs, { pathLength: 1, "stroke-dasharray": `${Math.max(0, m.upto).toFixed(4)} 2` });
      return { tag: "path", attrs };
    }
  }
}

/** `uid` keeps the ids of gradients and patterns apart from those of other charts on the page. */
export function toElement(m: Mark, uid: string): Element {
  const made = element(m);
  const paint = paintFor(m, uid);
  if (paint) made.attrs.fill = `url(#${paint.id})`;
  if (m.opacity !== undefined && m.opacity < 1) made.attrs.opacity = round(m.opacity);
  return made;
}

export function toMarkup(marks: Mark[], uid: string): string {
  return marks.map((m) => {
    const { tag, attrs, text } = toElement(m, uid);
    const open = `<${tag}${Object.entries(attrs).map(([key, value]) => ` ${key}="${escape(String(value))}"`).join("")}`;
    return text === undefined ? `${open}/>` : `${open}>${escape(text)}</${tag}>`;
  }).join("");
}
