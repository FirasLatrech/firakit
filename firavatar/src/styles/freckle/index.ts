import type { AvatarStyle } from "../../types.js";
import { BROWS, HEADS, NOSE, ears } from "../candy/face.js";
import { WEAR } from "../candy/wear.js";
import { EYES, FRECKLES, MOUTHS } from "./face.js";
import { HAIR } from "./hair.js";
import { HAIRS, INK, SKINS, TRIMS, line, shape } from "./pen.js";
import { FRECKLE_TRAITS, pickFreckle } from "./traits.js";
import { allowed } from "../../safe.js";

export { FRECKLE_TRAITS, pickFreckle } from "./traits.js";

function face(t: Record<string, string>) {
  const skin = SKINS[t.skin] ?? SKINS.rose;
  const colour = HAIRS[t.tone] ?? HAIRS.blue;
  const hair = HAIR[t.hair] ?? {};
  const wear = WEAR[t.wear] ?? WEAR.none;
  const top = wear.hat ? "" : (hair.front?.(colour) ?? "") + (hair.shine ? line(hair.shine, 1.500) : "");
  return [
    `<g stroke="${INK}" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round">`,
    hair.back?.(colour) ?? "", ears(skin), shape(HEADS[t.head] ?? HEADS.soft, skin),
    t.freckles === "no" ? "" : FRECKLES, MOUTHS[t.mouth] ?? "", EYES[t.eyes] ?? "", BROWS[t.brows] ?? "", NOSE, top,
    wear.draw(TRIMS[t.trim] ?? TRIMS.blue, colour),
    "</g>",
  ].join("");
}

/** Cheerful freckled faces with a thin pen and a small palette. */
export const freckle: AvatarStyle = {
  name: "freckle",
  backgrounds: ["none"],
  draw: (_rng, { seed, traits }) => face({ ...pickFreckle(seed), ...allowed(FRECKLE_TRAITS, traits) }),
};
