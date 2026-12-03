import { createRng } from "../../rng.js";
import { BROWS, EYES, MOUTHS, NOSES } from "./face.js";
import { BEARDS, EXTRAS, GLASSES, HATS } from "./extras.js";
import { BODY, PALE } from "./parts.js";
import { HAIR } from "./hair.js";
import { HEADS } from "./head.js";

export const TONES: Record<string, string> = { ink: BODY, white: PALE };

const names = (o: object) => Object.keys(o);

/** Everything a face is made of, and the choices for each. */
export const TRAITS: Record<string, string[]> = {
  head: names(HEADS), hair: names(HAIR), tone: names(TONES), eyes: names(EYES), brows: names(BROWS),
  nose: names(NOSES), mouth: names(MOUTHS), beard: names(BEARDS), glasses: names(GLASSES),
  hat: names(HATS), extra: names(EXTRAS),
};

export type Traits = Record<string, string>;

/** How often the first choice ("none", or black hair) wins, so accessories stay special. */
const PLAIN: Record<string, [string, number]> = {
  tone: ["ink", 0.88], beard: ["none", 0.74], glasses: ["none", 0.72], hat: ["none", 0.86], extra: ["none", 0.7],
};

/** Random faces keep beards off these hairstyles; anyone can still choose one by hand. */
const NO_BEARD = ["bob", "long", "swoop", "ponytail", "buns", "pigtails", "waves", "braids", "puffs", "braid", "headscarf"];

/** Each trait has its own random stream, so adding a new trait later leaves the others unchanged. */
export function pickTraits(seed: string): Traits {
  const out: Traits = {};
  for (const [key, choices] of Object.entries(TRAITS)) {
    const rng = createRng(`ink:${key}:${seed}`);
    const plain = PLAIN[key];
    if (!plain) out[key] = rng.pick(choices);
    else out[key] = rng.bool(plain[1]) ? plain[0] : rng.pick(choices.filter((c) => c !== plain[0]));
  }
  if (NO_BEARD.includes(out.hair)) out.beard = "none";
  if (out.hair === "headscarf") out.hat = "none";
  return out;
}
