import type { AvatarStyle } from "../../types.js";
import { BROWS, EYES, MOUTHS, NOSE, ear, head, neck } from "./face.js";
import { HAIR } from "./hair.js";
import { ACCENTS, COLOURS, HAIRS, INK, SKINS } from "./pen.js";
import { POP_TRAITS, GEAR, pickPop } from "./traits.js";
import { allowed } from "../../safe.js";

export { POP_TRAITS, pickPop } from "./traits.js";

/** Back to front. Headgear covers the hair; open pieces may leave the ear showing. */
function face(t: Record<string, string>) {
  const skin = SKINS[t.skin] ?? SKINS.peach;
  const gear = GEAR[t.gear];
  const turn = t.facing === "right" ? ' transform="matrix(-1 0 0 1 100 0)"' : "";
  return [
    `<g${turn}><g stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">`,
    neck(skin), head(skin), EYES[t.eyes] ?? "", BROWS, NOSE, MOUTHS[t.mouth] ?? "",
    gear && !gear.keepsHair ? "" : (HAIR[t.hair]?.(HAIRS[t.tone] ?? HAIRS.black) ?? ""),
    !gear || gear.keepsEar ? ear(skin) : "",
    gear?.draw(COLOURS[t.colour] ?? COLOURS.red, ACCENTS[t.accent] ?? ACCENTS.gold) ?? "",
    "</g></g>",
  ].join("");
}

/** Flat colour faces, turned to one side, with hair or headgear. */
export const pop: AvatarStyle = {
  name: "pop",
  backgrounds: ["none"],
  draw: (_rng, { seed, traits }) => face({ ...pickPop(seed), ...allowed(POP_TRAITS, traits) }),
};
