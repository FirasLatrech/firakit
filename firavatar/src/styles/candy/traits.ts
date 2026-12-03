import { createRng } from "../../rng.js";
import { BROWS, EYES, HEADS, MOUTHS } from "./face.js";
import { HAIR, LONG_HAIR } from "./hair.js";
import { HAIRS, SKINS, TRIMS } from "./pen.js";
import { WEAR } from "./wear.js";

const names = (o: object) => Object.keys(o);

export const CANDY_TRAITS: Record<string, string[]> = {
  head: names(HEADS), skin: names(SKINS), hair: names(HAIR), tone: names(HAIRS), eyes: names(EYES),
  brows: names(BROWS), mouth: names(MOUTHS), wear: names(WEAR), trim: names(TRIMS),
};

/** Each trait has its own random stream, so adding a trait later leaves the others unchanged. */
export function pickCandy(seed: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, choices] of Object.entries(CANDY_TRAITS)) {
    const rng = createRng(`candy:${key}:${seed}`);
    if (key === "wear") out[key] = rng.bool(0.45) ? "none" : rng.pick(choices.slice(1));
    else out[key] = rng.pick(choices);
  }
  if (out.wear === "beard" && LONG_HAIR.includes(out.hair)) out.wear = "none";
  return out;
}
