import { CATEGORIES, type Category, NAMES, matches, rank } from "@/data/icons";

export const toTerm = (q: string) => q.trim().toLowerCase().replace(/\s+/g, "-");

export const find = (term: string) => (term ? rank(NAMES.filter((n) => matches(n, term)), term) : []);

export const categoriesFor = (term: string): Category[] =>
  term.length < 2 ? [] : CATEGORIES.filter((c) => c !== "All" && c.toLowerCase().startsWith(term)).slice(0, 3);

const WORDS = [...new Set(NAMES.flatMap((n) => [n, ...n.split("-")]))].filter((w) => w.length > 2);

/** Edit distance, counting two swapped letters as one slip. */
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** For a search with no results: the word that was probably meant, and its first icons. */
export function suggest(term: string): { word: string; names: string[] } | null {
  if (term.length < 3) return null;
  const allowed = term.length > 5 ? 2 : 1;
  let word = "";
  let best = allowed + 1;
  for (const w of WORDS) {
    if (Math.abs(w.length - term.length) > allowed) continue;
    const score = distance(term, w);
    if (score < best) { best = score; word = w; }
  }
  // otherwise the longest start of what was typed that still finds something
  for (let n = term.length - 1; !word && n >= 3; n--) {
    const start = term.slice(0, n).replace(/-$/, "");
    if (NAMES.some((name) => name.includes(start))) word = start;
  }
  return word ? { word, names: find(word).slice(0, 8) } : null;
}
