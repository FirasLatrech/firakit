/*
 * An avatar as one JSON object, for "create with AI": the guide an assistant gets, and a reader that checks its answer
 * and says what to correct. The guide is written from the styles themselves, so it can never fall behind them.
 */
import { PARTS, createAvatar, listStyles } from "../dist/index.js";
import { describe } from "./describe.js";
import { chosen } from "./rules.js";

const KEYS = ["style", "seed", "traits", "background"];
const list = (words) => words.join(", ");

export function guide() {
  const styles = listStyles().map((style) => {
    const parts = Object.entries(PARTS[style].traits).map(([part, choices]) => `- ${part}: ${list(choices)}`);
    return `### ${style}\n${parts.join("\n")}`;
  });
  return `# Firavatar: an avatar is one JSON object

{ "style": "candy", "seed": "Sam", "traits": { "hair": "cloud", "tone": "blue", "wear": "specs", "mouth": "grin" }, "background": "#c9e8ff" }

- "style": one of ${list(listStyles())}. ink is black and white, pop is flat colour, candy is loud with thick lines, freckle is soft with thin lines.
- "seed": a name. The same name always gives the same face.
- "traits": only the parts and choices listed below for that style. Set every part you care about. Accessories you leave out stay off, and the seed picks the rest.
- "background": a CSS colour, or "none" for transparent.
- Headgear and hats hide the hair, so choose one of them.
- If a photo is attached, match its hair, hair colour, skin, glasses, beard and mood.

## Parts and choices

${styles.join("\n\n")}
`;
}

/** A face to start from: the seed's own, with nothing on it that was not asked for. */
export function plainFace(style, seed) {
  const traits = { ...PARTS[style].pick(seed) };
  for (const [part, choices] of Object.entries(PARTS[style].traits)) if (part !== "brows" && choices.includes("none")) traits[part] = "none";
  return traits;
}

const HOST = "Meg"; // open eyes and a light heart in every style
const OPEN = { ink: "dots", pop: "dots", candy: "dots", freckle: "up" };

/** A friendly face with nothing on it, for a description to change. */
export function blankFace(style) {
  return { style, seed: HOST, traits: { ...plainFace(style, HOST), mouth: "smile", ...(OPEN[style] && { eyes: OPEN[style] }) }, background: "none" };
}

function check(style, traits) {
  const known = PARTS[style].traits;
  for (const [part, choice] of Object.entries(traits)) {
    if (!Object.hasOwn(known, part)) throw new Error(`${style} has no part called "${part}". Its parts: ${list(Object.keys(known))}.`);
    if (!known[part].includes(choice)) throw new Error(`"${choice}" is not a choice for ${part} in ${style}. Use one of: ${list(known[part])}.`);
  }
}

/** Reads an assistant's answer, with or without a code block around it. */
export function readSpec(text) {
  let spec;
  try {
    spec = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
  } catch {
    throw new Error("That is not complete JSON yet.");
  }
  const odd = Object.keys(spec).find((key) => !KEYS.includes(key));
  if (odd) throw new Error(`There is no "${odd}". An avatar has: ${list(KEYS)}.`);
  const { style = "ink", seed = "face", traits = {}, background = "none" } = spec;
  if (!listStyles().includes(style)) throw new Error(`There is no style "${style}". Use one of: ${list(listStyles())}.`);
  if (typeof seed !== "string" || !seed.trim() || seed.length > 200) throw new Error('"seed" must be a short name in quotes.');
  if (!traits || typeof traits !== "object" || Array.isArray(traits)) throw new Error('"traits" must be an object, such as { "hair": "bob" }.');
  check(style, traits);
  let face = plainFace(style, seed);
  for (const [part, choice] of Object.entries(traits)) face = chosen(face, part, choice);
  const made = { style, seed, traits: { ...face, ...traits }, background };
  createAvatar(style, made); // a background that is no colour stops here
  return made;
}

/** Draws a sentence here, without any AI, in the style that understands most of it. A style named in it wins. */
export function fromWords(text, preferred = listStyles()) {
  const named = listStyles().find((style) => new RegExp(`\\b${style}\\b`, "i").test(text));
  const words = named ? text.replace(new RegExp(`\\b${named}\\b( style)?`, "i"), " ") : text;
  const tries = (named ? [named] : [...new Set([...preferred, ...listStyles()])]).map((style) => {
    const start = blankFace(style);
    const { traits, background, unknown, asked } = describe(words, start);
    return { ...start, traits, background, unknown, asked };
  });
  return tries.reduce((best, next) => (next.unknown.length < best.unknown.length ? next : best));
}
