import type { AvatarStyle } from "../../types.js";
import { BLUSHES, BROWS, EYES, HEADS, MOUTHS, NOSE, ears } from "./face.js";
import { HAIR } from "./hair.js";
import { HAIRS, INK, SKINS, TRIMS, WHITE, line, shape } from "./pen.js";
import { CANDY_TRAITS, pickCandy } from "./traits.js";
import { allowed } from "../../safe.js";
import { WEAR } from "./wear.js";

export { CANDY_TRAITS, pickCandy } from "./traits.js";

/** Back to front. Under a hat the top of the hair is left out, so only what hangs behind shows. */
function face(t: Record<string, string>) {
  const skin = SKINS[t.skin] ?? SKINS.peach;
  const colour = HAIRS[t.tone] ?? HAIRS.black;
  const hair = HAIR[t.hair] ?? {};
  const wear = WEAR[t.wear] ?? WEAR.none;
  const gloss = t.tone === "black" ? WHITE : INK;
  const top = wear.hat ? "" : (hair.front?.(colour) ?? "") + (hair.shine ? `<g stroke="${gloss}">${line(hair.shine, 1.8)}</g>` : "");
  const beard = t.wear === "beard";
  return [
    `<g stroke="${INK}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">`,
    hair.back?.(colour) ?? "", ears(skin), shape(HEADS[t.head] ?? HEADS.soft, skin), BLUSHES,
    beard ? "" : MOUTHS[t.mouth] ?? "", beard ? wear.draw("", colour) : "",
    EYES[t.eyes] ?? "", BROWS[t.brows] ?? "", NOSE, top,
    beard ? "" : wear.draw(TRIMS[t.trim] ?? TRIMS.yellow, colour),
    "</g>",
  ].join("");
}

/** Loud, thick-lined cartoon faces with big hair. */
export const candy: AvatarStyle = {
  name: "candy",
  backgrounds: ["none"],
  draw: (_rng, { seed, traits }) => face({ ...pickCandy(seed), ...allowed(CANDY_TRAITS, traits) }),
};
