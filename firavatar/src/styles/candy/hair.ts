import { LONG } from "./hair-long.js";
import { SHORT } from "./hair-short.js";

/** Behind the head, over it, and the little gloss strokes that go on top. */
export type Hair = { back?: (colour: string) => string; front?: (colour: string) => string; shine?: string };

export const HAIR: Record<string, Hair> = { ...LONG, ...SHORT };
export const LONG_HAIR = Object.keys(LONG);
