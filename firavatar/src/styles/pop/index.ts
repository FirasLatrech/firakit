import type { AvatarStyle } from "../../types.js";
import { BROWS, EYES, MOUTHS, NOSE, ear, head, neck } from "./face.js";
import { HAIR } from "./hair.js";
import { ACCENTS, COLOURS, HAIRS, INK, SKINS } from "./pen.js";
import { POP_TRAITS, GEAR, pickPop } from "./traits.js";
import { allowed } from "../../safe.js";
import { type Layer, layering } from "../depth.js";

export { POP_TRAITS, pickPop } from "./traits.js";

/** Back to front. Headgear covers the hair; open pieces may leave the ear showing. */
function face(t: Record<string, string>, z: Layer) {
  const skin = SKINS[t.skin] ?? SKINS.peach;
  const gear = GEAR[t.gear];
  const turn = t.facing === "right" ? ' transform="matrix(-1 0 0 1 100 0)"' : "";
  return [
    `<g${turn}><g stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">`,
    z(-0.4, neck(skin)), head(skin), z(0.75, EYES[t.eyes] ?? ""), z(0.8, BROWS), z(1.1, NOSE), z(0.65, MOUTHS[t.mouth] ?? ""),
    z(0.2, gear && !gear.keepsHair ? "" : (HAIR[t.hair]?.(HAIRS[t.tone] ?? HAIRS.black) ?? "")),
    z(-0.35, !gear || gear.keepsEar ? ear(skin) : ""),
    z(0.2, gear?.draw(COLOURS[t.colour] ?? COLOURS.red, ACCENTS[t.accent] ?? ACCENTS.gold) ?? ""),
    "</g></g>",
  ].join("");
}

/** Flat colour faces, turned to one side, with hair or headgear. */
export const pop: AvatarStyle = {
  name: "pop",
  backgrounds: ["none"],
  draw: (_rng, { seed, traits, depth }) => face({ ...pickPop(seed), ...allowed(POP_TRAITS, traits) }, layering(depth)),
};
