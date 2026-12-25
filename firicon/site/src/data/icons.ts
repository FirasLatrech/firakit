import { ALIASES } from "./aliases/index";
import { type Category, categoryOf } from "./categories/index";
import raw from "./icons.json";

export { CATEGORIES, type Category, FAMILIES, type Family, categoryOf } from "./categories/index";

/** Every icon's SVG by name, in the order of the set (written by build.py). */
const SET: Record<string, string> = Object.fromEntries(Object.entries(raw).map(([name, styles]) => [name, styles["two-tone"]]));
export const NAMES = Object.keys(SET);
export const hasIcon = (name: string) => Object.hasOwn(SET, name);

const TOTALS = new Map<string, number>([["All", NAMES.length]]);
for (const name of NAMES) TOTALS.set(categoryOf(name), (TOTALS.get(categoryOf(name)) ?? 0) + 1);
export const countIn = (category: Category) => TOTALS.get(category) ?? 0;

/** An icon's SVG at a pixel size, with the strength of its body tone. */
export function sized(name: string, size: number, tone?: number) {
  const svg = SET[name].replace('width="24" height="24"', `width="${size}" height="${size}"`);
  return tone === undefined ? svg : svg.replaceAll('opacity="0.4"', `opacity="${tone}"`);
}

/** Does an icon match what was typed? Name first, then its other words and its category. */
export function matches(name: string, term: string) {
  if (!term) return true;
  const words = term.replace(/-/g, " ");
  return (
    name.includes(term) ||
    name.replace(/-/g, " ").includes(words) ||
    (Object.hasOwn(ALIASES, name) && ` ${ALIASES[name]}`.includes(` ${words}`)) ||
    categoryOf(name).toLowerCase().startsWith(words)
  );
}

/** The icons for a sentence: a whole word of it is in the name, or in the other words for the icon. Most words first. */
export function named(sentence: string) {
  const one = (w: string) => w.replace(/s$/, "");
  const asked = (sentence.toLowerCase().match(/[a-z]{3,}/g) ?? []).map(one);
  const score = (n: string) => {
    const own = n.split("-").map(one);
    const other = (Object.hasOwn(ALIASES, n) ? ALIASES[n] : "").split(" ").map(one);
    return asked.reduce((sum, w) => sum + (own.includes(w) ? 2 : other.includes(w) ? 1 : 0), 0);
  };
  return NAMES.map((n) => ({ n, s: score(n) })).filter((x) => x.s).sort((a, b) => b.s - a.s || a.n.length - b.n.length).map((x) => x.n);
}

/** Best matches first: name starts with it, then name contains it, then the other words. */
export function rank(found: string[], term: string) {
  const score = (n: string) => (n.startsWith(term) ? 0 : n.includes(term) ? 1 : 2);
  return [...found].sort((a, b) => score(a) - score(b));
}
