import { createRng } from "../../rng.js";
import type { AvatarStyle } from "../../types.js";
import { BROWS, EYES, MOUTHS, NOSES } from "./face.js";
import { BEARDS, EXTRAS, GLASSES, HATS } from "./extras.js";
import { HAIR } from "./hair.js";
import { ears, head } from "./head.js";
import { BODY, INK, LINE, both, shape } from "./parts.js";
import { TRAITS, TONES, type Traits, pickTraits } from "./traits.js";
import { allowed } from "../../safe.js";
import { type Layer, layering } from "../depth.js";

export { TRAITS, pickTraits, type Traits } from "./traits.js";

const SIDEBURNS = "M30 38q-2 9 1 15l3-1q-1-8 2-13Z";

/** The mouth sits a little lower under a moustache, so it stays visible. */
const mouth = (t: Traits) => `<g transform="translate(0 ${t.beard === "moustache" ? 3 : 0})">${MOUTHS[t.mouth] ?? ""}</g>`;

/** Layers from back to front. Under a hat the front hair gives way to sideburns. */
function face(t: Traits, tilt: number, z: Layer) {
  const hair = HAIR[t.hair] ?? {};
  const paint = TONES[t.tone] ?? BODY;
  const hatted = t.hat !== "none" && Boolean(HATS[t.hat]);
  const front = !hatted ? hair.front?.(paint) ?? "" : t.hair === "bald" ? "" : both(shape(SIDEBURNS, BODY));
  return [
    `<g transform="rotate(${tilt} 50 56)" stroke="${INK}" stroke-width="${LINE}" stroke-linecap="round" stroke-linejoin="round">`,
    z(-0.5, hair.back?.(paint) ?? ""), z(-0.45, ears()), head(t.head), z(0.3, BEARDS[t.beard]?.(paint) ?? ""),
    z(0.75, EYES[t.eyes] ?? ""), z(0.8, BROWS[t.brows] ?? ""), z(1.2, NOSES[t.nose] ?? ""), z(0.65, mouth(t)),
    z(0.4, EXTRAS[t.extra] ?? ""), z(0.2, front), z(0.95, GLASSES[t.glasses] ?? ""), z(0.25, HATS[t.hat] ?? ""), "</g>",
  ].join("");
}

/** Black-ink cartoon faces, built from parts. */
export const ink: AvatarStyle = {
  name: "ink",
  backgrounds: ["none"],
  draw(_rng, { seed, traits, depth }) {
    const tilt = createRng(`ink:tilt:${seed}`).int(9) - 4;
    return face({ ...pickTraits(seed), ...allowed(TRAITS, traits) }, tilt, layering(depth));
  },
};
