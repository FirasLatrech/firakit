import type { AvatarStyle } from "../../types.js";
import { BLUSHES, BROWS, EYES, HEADS, MOUTHS, NOSE, ears } from "./face.js";
import { HAIR } from "./hair.js";
import { HAIRS, INK, SKINS, TRIMS, WHITE, line, shape } from "./pen.js";
import { CANDY_TRAITS, pickCandy } from "./traits.js";
import { allowed } from "../../safe.js";
import { type Layer, layering } from "../depth.js";
import { WEAR } from "./wear.js";

export { CANDY_TRAITS, pickCandy } from "./traits.js";

/** Back to front. Under a hat the top of the hair is left out, so only what hangs behind shows. */
function face(t: Record<string, string>, z: Layer) {
  const skin = SKINS[t.skin] ?? SKINS.peach;
  const colour = HAIRS[t.tone] ?? HAIRS.black;
  const hair = HAIR[t.hair] ?? {};
  const wear = WEAR[t.wear] ?? WEAR.none;
  const gloss = t.tone === "black" ? WHITE : INK;
  const top = wear.hat ? "" : (hair.front?.(colour) ?? "") + (hair.shine ? `<g stroke="${gloss}">${line(hair.shine, 1.8)}</g>` : "");
  const beard = t.wear === "beard";
  return [
    `<g stroke="${INK}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">`,
    z(-0.5, hair.back?.(colour) ?? ""), z(-0.45, ears(skin)), shape(HEADS[t.head] ?? HEADS.soft, skin), z(0.4, BLUSHES),
    z(0.65, beard ? "" : MOUTHS[t.mouth] ?? ""), z(0.35, beard ? wear.draw("", colour) : ""),
    z(0.75, EYES[t.eyes] ?? ""), z(0.8, BROWS[t.brows] ?? ""), z(1.2, NOSE), z(0.2, top),
    z(wear.hat ? 0.25 : t.wear === "earrings" ? -0.45 : 0.95, beard ? "" : wear.draw(TRIMS[t.trim] ?? TRIMS.yellow, colour)),
    "</g>",
  ].join("");
}

/** Loud, thick-lined cartoon faces with big hair. */
export const candy: AvatarStyle = {
  name: "candy",
  backgrounds: ["none"],
  draw: (_rng, { seed, traits, depth }) => face({ ...pickCandy(seed), ...allowed(CANDY_TRAITS, traits) }, layering(depth)),
};
