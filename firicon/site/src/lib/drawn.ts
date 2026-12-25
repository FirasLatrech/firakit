/*
 * An icon that is not in the set: the guide an AI gets to draw one that matches, and a reader for its answer.
 * The answer can hold anything, so it is never put on the page as it is: the reader builds a new SVG from known
 * shapes and plain numbers, and says what to correct.
 */
import { sized } from "@/data/icons";

const SHAPES = ["path", "circle", "ellipse", "rect", "line", "polyline", "polygon"];
const KEPT = [
  "d", "points", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "transform",
  "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "fill-rule", "clip-rule", "opacity",
];
const WHOLE = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"];
const PLAIN = /^[\w\s.,()+-]*$/;
const BODY = "0.4";

export function guide(wish: string) {
  const examples = ["home", "bell", "coffee", "leaf"].map((name) => `${name}:\n${sized(name, 24)}`).join("\n\n");
  return `# Draw a Firicon: a two-tone SVG icon

- <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">. Keep the artwork between 3 and 21, and centred.
- The body is one solid, softly rounded shape with opacity="${BODY}" and no outline. To round sharp corners, stroke it in the same colour with stroke-width="2" and stroke-linejoin="round".
- One to three details go on top at full strength: solid shapes, or lines with stroke-width="2" and round caps and joins.
- One colour only: currentColor. No gradients, text, images, styles or classes. Use only g, ${SHAPES.join(", ")}.
- It must read at 16 pixels, so keep it simple. Draw something original; do not copy another icon set.

Four icons from the set:

${examples}

---

Following the rules above, draw this icon: ${wish}

Answer with one SVG code block and nothing else.`;
}

/** The attributes worth keeping, checked. A colour that is not "none" becomes currentColor and is noted in `colours`. */
function attributes(el: Element, colours: Set<string>, keys = KEPT) {
  return keys.flatMap((key) => {
    const value = el.getAttribute(key)?.trim();
    if (!value) return [];
    if ((key === "fill" || key === "stroke") && value !== "none") {
      colours.add(value.toLowerCase());
      return [`${key}="currentColor"`];
    }
    if (!PLAIN.test(value)) throw new Error(`${key} on <${el.localName}> can only hold plain numbers and letters.`);
    return [`${key}="${key === "opacity" ? value.replace(/^\./, "0.").replace(/(\.\d+?)0+$/, "$1") : value}"`]; // .4 and 0.40 are 0.4
  }).join(" ");
}

function rebuild(el: Element, colours: Set<string>): string {
  if (el.localName === "title" || el.localName === "desc") return "";
  const inside = [...el.children].map((child) => rebuild(child, colours)).join("");
  const attrs = attributes(el, colours);
  if (el.localName === "g") return `<g${attrs && ` ${attrs}`}>${inside}</g>`;
  if (!SHAPES.includes(el.localName)) throw new Error(`<${el.localName}> cannot be used. Draw with ${SHAPES.join(", ")}.`);
  return `<${el.localName} ${attrs}/>`;
}

/** Reads an AI's answer, with or without a code block around it, and returns an SVG just like the set's own. */
export function readIcon(text: string) {
  const [source] = /<svg[\s\S]*<\/svg>/i.exec(text) ?? [];
  if (!source) throw new Error("That is not a complete <svg> yet.");
  const page = new DOMParser().parseFromString(source, "image/svg+xml");
  const root = page.documentElement;
  if (page.querySelector("parsererror") || root.localName !== "svg") throw new Error("That SVG is not valid XML.");
  if (root.getAttribute("viewBox")?.trim().split(/[\s,]+/).join(" ") !== "0 0 24 24") throw new Error('The grid must be viewBox="0 0 24 24".');
  const colours = new Set<string>();
  const inside = [...root.children].map((child) => rebuild(child, colours)).join("");
  const whole = attributes(root, colours, WHOLE); // the set's own <svg> only has a fill, so these move to a group
  if (colours.size > 1) throw new Error(`Use one colour only, currentColor. This uses ${[...colours].slice(0, 4).join(", ")}.`);
  if (!inside.includes(`opacity="${BODY}"`)) throw new Error(`The soft body is missing. Give the main shape opacity="${BODY}".`);
  const body = whole && whole !== 'fill="currentColor"' ? `<g ${whole}>${inside}</g>` : inside;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">${body}</svg>`;
}

/** A short file name from what was asked for: "a coffee machine" is coffee-machine. */
export const nameFrom = (wish: string) =>
  (wish.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !["a", "an", "the", "icon", "of", "with", "for"].includes(w)).slice(0, 3).join("-") || "my-icon";
