import { createRng } from "../../rng.js";
import { EYES, MOUTHS } from "./face.js";
import { CLOSED } from "./gear-closed.js";
import { OPEN, type Gear } from "./gear-open.js";
import { HAIR } from "./hair.js";
import { ACCENTS, COLOURS, HAIRS, SKINS } from "./pen.js";

export const GEAR: Record<string, Gear> = { ...OPEN, ...CLOSED };
const names = (o: object) => Object.keys(o);

export const POP_TRAITS: Record<string, string[]> = {
  gear: ["none", ...names(GEAR)], colour: names(COLOURS), accent: names(ACCENTS), hair: names(HAIR), tone: names(HAIRS),
  skin: names(SKINS), eyes: names(EYES), mouth: names(MOUTHS), facing: ["left", "right"],
};

/** Each trait has its own random stream, so adding a trait later leaves the others unchanged. */
export function pickPop(seed: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, choices] of Object.entries(POP_TRAITS)) {
    const rng = createRng(`pop:${key}:${seed}`);
    if (key === "gear") out[key] = rng.bool(0.4) ? "none" : rng.pick(choices.slice(1));
    else out[key] = rng.pick(choices);
  }
  return out;
}
