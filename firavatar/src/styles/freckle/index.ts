import type { AvatarStyle } from "../../types.js";
import { BROWS, HEADS, NOSE, ears } from "../candy/face.js";
import { WEAR } from "../candy/wear.js";
import { EYES, FRECKLES, MOUTHS } from "./face.js";
import { HAIR } from "./hair.js";
import { HAIRS, INK, SKINS, TRIMS, line, shape } from "./pen.js";
import { FRECKLE_TRAITS, pickFreckle } from "./traits.js";
import { allowed } from "../../safe.js";
import { type Layer, layering } from "../depth.js";

export { FRECKLE_TRAITS, pickFreckle } from "./traits.js";

function face(t: Record<string, string>, z: Layer) {
  const skin = SKINS[t.skin] ?? SKINS.rose;
  const colour = HAIRS[t.tone] ?? HAIRS.blue;
  const hair = HAIR[t.hair] ?? {};
  const wear = WEAR[t.wear] ?? WEAR.none;
  const top = wear.hat ? "" : (hair.front?.(colour) ?? "") + (hair.shine ? line(hair.shine, 1.500) : "");
  return [
    `<g stroke="${INK}" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round">`,
    z(-0.5, hair.back?.(colour) ?? ""), z(-0.45, ears(skin)), shape(HEADS[t.head] ?? HEADS.soft, skin),
    z(0.45, t.freckles === "no" ? "" : FRECKLES), z(0.65, MOUTHS[t.mouth] ?? ""), z(0.75, EYES[t.eyes] ?? ""), z(0.8, BROWS[t.brows] ?? ""), z(1.2, NOSE), z(0.2, top),
    z(wear.hat ? 0.25 : t.wear === "earrings" ? -0.45 : 0.95, wear.draw(TRIMS[t.trim] ?? TRIMS.blue, colour)),
    "</g>",
  ].join("");
}

/** Cheerful freckled faces with a thin pen and a small palette. */
export const freckle: AvatarStyle = {
  name: "freckle",
  backgrounds: ["none"],
  draw: (_rng, { seed, traits, depth }) => face({ ...pickFreckle(seed), ...allowed(FRECKLE_TRAITS, traits) }, layering(depth)),
};
