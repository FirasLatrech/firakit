import { createRng } from "./rng.js";
import { checkColour, checkSize } from "./safe.js";
import { HAIRS as CANDY_HAIRS, SKINS as CANDY_SKINS, TRIMS as CANDY_TRIMS } from "./styles/candy/pen.js";
import { HAIRS as FRECKLE_HAIRS, SKINS as FRECKLE_SKINS, TRIMS as FRECKLE_TRIMS } from "./styles/freckle/pen.js";
import { TONES } from "./styles/ink/traits.js";
import { ACCENTS, COLOURS, HAIRS as POP_HAIRS, SKINS as POP_SKINS } from "./styles/pop/pen.js";
import type { Avatar, AvatarOptions, AvatarStyle } from "./types.js";
import { CANDY_TRAITS, candy, pickCandy } from "./styles/candy/index.js";
import { FRECKLE_TRAITS, freckle, pickFreckle } from "./styles/freckle/index.js";
import { ink } from "./styles/ink/index.js";
import { POP_TRAITS, pickPop, pop } from "./styles/pop/index.js";
import { TRAITS, pickTraits } from "./styles/ink/index.js";

export type { Avatar, AvatarOptions, AvatarStyle, Rng, DrawContext } from "./types.js";
export { ink, pop, candy, freckle };
export { FRECKLE_TRAITS, pickFreckle } from "./styles/freckle/index.js";
export { CANDY_TRAITS, pickCandy } from "./styles/candy/index.js";
export { POP_TRAITS, pickPop } from "./styles/pop/index.js";

type Parts = {
  traits: Record<string, string[]>;
  pick: (seed: string) => Record<string, string>;
  /** The traits that are colours, with each choice's hex value. */
  colours: Record<string, Record<string, string>>;
};

/** For editors: each built-in style's parts, what a seed picks from them, and its colour values. */
export const PARTS: Record<string, Parts> = {
  ink: { traits: TRAITS, pick: pickTraits, colours: { tone: TONES } },
  pop: { traits: POP_TRAITS, pick: pickPop, colours: { colour: COLOURS, accent: ACCENTS, tone: POP_HAIRS, skin: POP_SKINS } },
  candy: { traits: CANDY_TRAITS, pick: pickCandy, colours: { skin: CANDY_SKINS, tone: CANDY_HAIRS, trim: CANDY_TRIMS } },
  freckle: { traits: FRECKLE_TRAITS, pick: pickFreckle, colours: { skin: FRECKLE_SKINS, tone: FRECKLE_HAIRS, trim: FRECKLE_TRIMS } },
};
export { TRAITS, pickTraits, type Traits } from "./styles/ink/index.js";

const registry = new Map<string, AvatarStyle>(
  [ink, pop, candy, freckle].map((s) => [s.name, s]),
);

/** Register your own style so it's usable by name. */
export function registerStyle(style: AvatarStyle): void {
  registry.set(style.name, style);
}

/** Names of all available styles. */
export function listStyles(): string[] {
  return [...registry.keys()];
}

/**
 * Create an avatar. The one function you need.
 *
 *   createAvatar("ink", { seed: "firas" }).svg
 *   createAvatar(myCustomStyle, { seed: userId, size: 64 }).toDataUri()
 */
export function createAvatar(style: string | AvatarStyle, options: AvatarOptions = {}): Avatar {
  const s = typeof style === "string" ? registry.get(style) : style;
  if (!s) {
    throw new Error(`Unknown style "${style}". Available: ${listStyles().join(", ")}`);
  }
  const seed = options.seed ?? Math.random().toString(36).slice(2);
  const size = checkSize(options.size ?? 128);
  const rng = createRng(`${s.name}:${seed}`);
  const picked = rng.pick(s.backgrounds); // always drawn, so choosing a background never changes what follows
  const background = options.background === undefined ? picked : checkColour(options.background);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">` +
    (background === "none" ? "" : `<rect width="100" height="100" fill="${background}"/>`) +
    s.draw(rng, { seed, background, traits: options.traits, depth: options.depth === true }) +
    `</svg>`;
  return {
    svg,
    toDataUri: () => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
  };
}
