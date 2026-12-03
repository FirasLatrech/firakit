import { pickTraits } from "../dist/index.js";

const hair = (...values) => ({ hair: values, hat: ["none"] }); // a hat would hide the hair
const one = (trait, ...values) => ({ [trait]: values });

/** Words the search bar understands, and the traits a face needs for each. */
const WORDS = {
  glasses: one("glasses", "round", "square", "shades"),
  round: one("glasses", "round"), square: one("glasses", "square"),
  shades: one("glasses", "shades"), sunglasses: one("glasses", "shades"),
  beard: one("beard", "full", "goatee", "stubble"), goatee: one("beard", "goatee"), stubble: one("beard", "stubble"),
  moustache: one("beard", "moustache"), mustache: one("beard", "moustache"),
  hat: one("hat", "bucket", "beanie", "cap"), cap: one("hat", "cap"), beanie: one("hat", "beanie"), bucket: one("hat", "bucket"),
  bald: hair("bald", "tufts"), curly: hair("curly", "afro"), afro: hair("afro"), long: hair("long", "swoop", "bob", "waves"),
  short: hair("crop", "part", "quiff", "messy", "buzz", "slick", "bowl"), bob: hair("bob"), ponytail: hair("ponytail"), pigtails: hair("pigtails"),
  buns: hair("buns", "topknot"), bun: hair("buns", "topknot"), quiff: hair("quiff"),
  mohawk: hair("mohawk"), buzz: hair("buzz"), slick: hair("slick"), pompadour: hair("pompadour"), bowl: hair("bowl"),
  flattop: hair("flattop"), sidecut: hair("sidecut"), mullet: hair("mullet"), waves: hair("waves"), wavy: hair("waves"),
  braids: hair("braids", "braid"), braid: hair("braid"), locs: hair("locs"), dreads: hair("locs"), puffs: hair("puffs"),
  headscarf: hair("headscarf"), hijab: hair("headscarf"), frown: one("mouth", "frown"), sad: one("mouth", "frown"),
  white: one("tone", "white"), grey: one("tone", "white"), gray: one("tone", "white"),
  smile: one("mouth", "smile"), grin: one("mouth", "grin", "teeth"), laugh: one("mouth", "laugh"),
  wink: one("eyes", "wink"), happy: one("eyes", "happy"),
  earrings: one("extra", "earrings"), freckles: one("extra", "freckles"), blush: one("extra", "blush"), wrinkles: one("extra", "wrinkles"),
};
const FILLER = ["with", "and", "a", "hair"];

/** Splits what was typed into a name and the looks asked for. A name in "quotes" is never read as a look. */
export function parse(text) {
  const parts = text.match(/"[^"]*"?|[^\s"]+/g) ?? [];
  const quoted = (part) => part.startsWith('"');
  const isLook = (part) => !quoted(part) && Object.hasOwn(WORDS, part.toLowerCase());
  const looks = parts.filter(isLook).map((part) => part.toLowerCase());
  const filler = looks.length ? FILLER : [];
  const name = parts
    .filter((part) => !isLook(part) && !filler.includes(part.toLowerCase()))
    .map((part) => (quoted(part) ? part.replaceAll('"', "").trim() : part))
    .filter(Boolean)
    .join(" ");
  return { name, looks };
}

export function matches(seed, looks) {
  const traits = pickTraits(seed);
  return looks.every((word) => Object.entries(WORDS[word]).every(([key, allowed]) => allowed.includes(traits[key])));
}

const LIMIT = 60000; // rare mixes need a long look; impossible ones stop here

/** The seeds for one page of the grid. With looks, only seeds whose own face has all of them. */
export function findSeeds({ name, looks }, page, count) {
  const base = name || "face";
  const found = [];
  const wanted = (page + 1) * count;
  for (let i = 0; found.length < wanted && i < LIMIT; i++) {
    const seed = name && !i ? name : `${base}-${i}`;
    if (!looks.length || matches(seed, looks)) found.push(seed);
  }
  const slice = found.slice(page * count, wanted);
  return slice.length || !page ? slice : found.slice(0, count);
}
