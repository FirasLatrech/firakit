import { SHORT } from "./hair-short.js";
import { LONG } from "./hair-long.js";
import { BOLD } from "./hair-bold.js";
import { FLOW } from "./hair-flow.js";

/** A hairstyle: what sits behind the head, and what sits over it. `paint` is the hair colour. */
export type Hair = { back?: (paint: string) => string; front?: (paint: string) => string };

export const HAIR: Record<string, Hair> = { ...SHORT, ...BOLD, ...LONG, ...FLOW };
