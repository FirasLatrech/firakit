import { PARTS } from "../dist/index.js";
import { chosen } from "./rules.js";
import { BACKGROUND_WORDS, COLOUR_WORDS, FILLER, MEANINGS, NOUNS, SKIN_WORDS } from "./words.js";

const has = (table, word) => Object.hasOwn(table, word);
const isColour = (w) => has(COLOUR_WORDS, w) || has(SKIN_WORDS, w) || has(BACKGROUND_WORDS, w);
const NEGATE = ["no", "without", "remove"];

/** The same seed and word always land on the same choice. */
function one(list, key) {
  let h = 0;
  for (const c of key) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}

/** The [trait, allowed values] this style has for a word: a known meaning, else a part's own name. */
export function targets(style, word) {
  const { traits, colours } = PARTS[style];
  if (has(MEANINGS, word)) {
    return Object.entries(MEANINGS[word])
      .map(([key, values]) => [key, values.filter((v) => traits[key]?.includes(v))])
      .filter(([, values]) => values.length);
  }
  const key = Object.keys(traits).find((k) => !has(colours, k) && word !== "none" && traits[k].includes(word));
  return key ? [[key, [word]]] : [];
}

function paint(style, noun, word) {
  if (noun === "background") return has(BACKGROUND_WORDS, word) ? ["background", BACKGROUND_WORDS[word]] : null;
  const names = noun === "skin" ? SKIN_WORDS[word] : COLOUR_WORDS[word];
  const value = names?.find((name) => PARTS[style].traits[noun]?.includes(name));
  return value ? [noun, value] : null;
}

/** Changes a face by a sentence such as "curly blue hair, glasses, sad". Returns what it did and what it could not. */
export function describe(text, { style, seed, traits, background }) {
  const words = text.toLowerCase().replace(/[^a-z\s-]/g, " ").split(/\s+/).filter(Boolean);
  const wanted = {};
  const unknown = [];
  let colour = null;
  let negate = false;
  let back = background;
  const set = (key, value) => { wanted[key] = value; };
  const useColour = (noun) => {
    const done = paint(style, noun, colour);
    if (!done) unknown.push(`${colour} ${noun === "tone" ? "hair" : noun}`);
    else if (noun === "background") back = done[1];
    else set(done[0], done[1]);
    colour = null;
  };
  for (const word of words) {
    if (NEGATE.includes(word)) { negate = true; continue; }
    if (has(NOUNS, word)) {
      const noun = NOUNS[word];
      if (negate && noun === "background") back = "none";
      else if (colour) useColour(noun);
      if (!has(MEANINGS, word)) { negate = false; continue; }
    }
    if (isColour(word) && !targets(style, word).length) { if (colour) useColour("tone"); colour = word; continue; }
    if (FILLER.includes(word) || (has(NOUNS, word) && !has(MEANINGS, word))) continue;
    const found = targets(style, word);
    if (!found.length) unknown.push(word);
    else if (negate) {
      for (const [key] of found) if (PARTS[style].traits[key].includes(key === "freckles" ? "no" : "none")) set(key, key === "freckles" ? "no" : "none");
    } else if (has(MEANINGS, word) && ["angry", "worried"].includes(word)) for (const [key, values] of found) set(key, values[0]);
    else set(found[0][0], one(found[0][1], `${seed}:${word}`));
    negate = false;
  }
  if (colour) useColour("tone");

  let next = { ...traits };
  for (const [key, value] of Object.entries(wanted)) next = chosen(next, key, value);
  Object.assign(next, wanted); // what was asked for wins over what would be taken off
  const changed = Object.keys(next).filter((k) => next[k] !== traits[k]).map((k) => [k, next[k]]);
  if (back !== background) changed.push(["background", back === "none" ? "transparent" : Object.keys(BACKGROUND_WORDS).find((w) => BACKGROUND_WORDS[w] === back)]);
  return { traits: next, background: back, changed, asked: Object.keys(wanted).length > 0 || back !== background, unknown };
}
