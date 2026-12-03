import { createRng } from "../../rng.js";
import { BROWS, HEADS } from "../candy/face.js";
import { WEAR as CANDY_WEAR } from "../candy/wear.js";
import { EYES, MOUTHS } from "./face.js";
import { HAIR } from "./hair.js";
import { HAIRS, SKINS, TRIMS } from "./pen.js";

const names = (o: object) => Object.keys(o);
export const WEARS = ["none", "specs", "shades", "darks", "earrings", "headband", "bow", "clip"];

export const FRECKLE_TRAITS: Record<string, string[]> = {
  head: names(HEADS), skin: names(SKINS), hair: names(HAIR), tone: names(HAIRS), eyes: names(EYES), brows: names(BROWS),
  mouth: names(MOUTHS), wear: WEARS.filter((w) => w in CANDY_WEAR), trim: names(TRIMS), freckles: ["yes", "no"],
};

/** Each trait has its own random stream, so adding a trait later leaves the others unchanged. */
export function pickFreckle(seed: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, choices] of Object.entries(FRECKLE_TRAITS)) {
    const rng = createRng(`freckle:${key}:${seed}`);
    if (key === "wear") out[key] = rng.bool(0.6) ? "none" : rng.pick(choices.slice(1));
    else if (key === "freckles") out[key] = rng.bool(0.85) ? "yes" : "no";
    else out[key] = rng.pick(choices);
  }
  return out;
}
