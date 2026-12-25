import { PARTS, listStyles } from "../dist/index.js";
import { targets } from "./describe.js";
import { hides } from "./rules.js";
import { COLOUR_WORDS, MEANINGS } from "./words.js";

const hair = (...values) => ({ hair: values, hat: ["none"] }); // a hat would hide the hair
const one = (trait, ...values) => ({ [trait]: values });

/** Ink has the most parts, so its words are spelled out here. Every other style goes by words.js. */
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
const WHOLE = ["angry", "worried"]; // these need the brows and the mouth together
const has = (table, word) => Object.hasOwn(table, word);

/** The looks in the sidebar. Each is a word the search knows too. */
export const GROUPS = {
  hair: ["curly", "long", "short", "wavy", "spiky", "braids", "ponytail", "bun", "bald"],
  wearing: ["glasses", "sunglasses", "beard", "hat", "helmet", "earrings"],
  mood: ["happy", "sad", "surprised", "angry", "sleepy", "winking", "love", "crying"],
};

/** Splits what was typed into a name and the looks asked for. A name in "quotes" is never read as a look. */
export function parse(text) {
  const parts = text.match(/"[^"]*"?|[^\s"]+/g) ?? [];
  const lower = parts.map((part) => part.toLowerCase());
  const quoted = (part) => part.startsWith('"');
  // a colour is a look only right before "hair": "blue hair" is, "Mr Brown" is a name
  const isTint = (i) => has(COLOUR_WORDS, lower[i]) && lower[i + 1] === "hair";
  const isLook = (i) => !quoted(parts[i]) && (has(WORDS, lower[i]) || has(MEANINGS, lower[i]));
  const looks = parts.flatMap((part, i) => (isTint(i) ? [`${lower[i]} hair`] : isLook(i) ? [lower[i]] : []));
  const filler = looks.length ? FILLER : [];
  const name = parts
    .filter((part, i) => !isTint(i) && !isLook(i) && !filler.includes(lower[i]))
    .map((part) => (quoted(part) ? part.replaceAll('"', "").trim() : part))
    .filter(Boolean)
    .join(" ");
  return { name, looks };
}

/** What a face of this style needs for a look: [trait, allowed values], or nothing if the style cannot show it. */
function needs(style, look) {
  if (look.endsWith(" hair")) {
    const tones = (COLOUR_WORDS[look.slice(0, -5)] ?? []).filter((tone) => PARTS[style].traits.tone?.includes(tone));
    return tones.length ? [["tone", tones]] : [];
  }
  return style === "ink" && has(WORDS, look) ? Object.entries(WORDS[look]) : targets(style, look);
}
export const canShow = (style, look) => needs(style, look).length > 0;

function shows(style, traits, look) {
  const wanted = needs(style, look);
  const all = WHOLE.includes(look) || (style === "ink" && has(WORDS, look));
  const fits = ([key, allowed]) => allowed.includes(traits[key]) && !(["hair", "tone"].includes(key) && hides(traits, "hair"));
  return wanted.length > 0 && (all ? wanted.every(fits) : wanted.some(fits));
}
export const matches = (style, seed, looks) => {
  const traits = PARTS[style].pick(seed);
  return looks.every((look) => shows(style, traits, look));
};

/** A number that jumps about, so neighbouring rows do not start with the same style. */
const jump = (n) => (Math.imul(n + 7, 2654435761) >>> 13) & 255;

const LOOKED = 60000; // rare mixes need a long look; impossible ones stop here

/** Faces without end: `next(count)` gives the following ones. With looks, only faces that have them all. */
export function faces({ name = "", looks = [], styles = listStyles(), round = 0 }) {
  const able = styles.filter((style) => looks.every((look) => canShow(style, look)));
  const base = name || "face";
  function* walk() {
    for (let n = round * 1000; ; n++) {
      const seed = name && !n ? name : `${base}-${n}`;
      const start = jump(n);
      for (let i = 0; i < able.length; i++) {
        const style = able[(start + i) % able.length];
        yield !looks.length || matches(style, seed, looks) ? { style, seed } : undefined;
      }
    }
  }
  const all = walk();
  return {
    next(count) {
      const found = [];
      for (let looked = 0; able.length && found.length < count && looked < LOOKED; looked++) {
        const { value } = all.next();
        if (value) found.push(value);
      }
      return found;
    },
  };
}
