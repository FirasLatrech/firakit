import { GLASS, WHITE, circle, dot, line, shape } from "./pen.js";

/** Headgear: drawn over the head. `keepsEar` and `keepsHair` leave those showing. */
export type Gear = { draw: (main: string, accent: string) => string; keepsEar?: boolean; keepsHair?: boolean };

export const OPEN: Record<string, Gear> = {
  cap: {
    keepsEar: true,
    draw: (c, a) => shape("M30 39C29 12 74 12 75 41Q54 31 30 39Z", c) + shape("M34 36C24 34 15 39 14 44C25 44 34 42 42 38Z", a) + circle(53, 20, 3, a),
  },
  racer: {
    draw: (c, a) => shape("M27 42C26 11 82 9 82 48L79 62L67 63L65 42Q46 32 27 42Z", c)
      + shape("M38 22Q52 17 66 20L63 27Q52 24 42 28Z", a)
      + line("M67 62Q58 81 41 77", 4) + circle(73, 52, 6, WHITE) + dot(73, 52, 2),
  },
  goggles: {
    draw: (c, a) => shape("M66 36L83 42L76 74L65 66Z", a)
      + shape("M27 40C27 12 78 11 82 46Q55 29 27 40Z", c) + line("M30 33Q56 23 79 40", 4.500)
      + circle(40, 30, 7.500, WHITE) + circle(57, 30, 7.500, WHITE) + circle(40, 30, 4, GLASS) + circle(57, 30, 4, GLASS) + line("M47.500 30h2"),
  },
  headphones: {
    keepsHair: true,
    draw: (c, a) => line("M30 36C32 10 74 10 74 46", 8) + `<path d="M30 36C32 10 74 10 74 46" fill="none" stroke="${a}" stroke-width="3.500"/>`
      + shape("M65 43Q82 38 82 55Q82 70 66 65Z", c) + line("M72 48v12"),
  },
  beanie: {
    keepsEar: true,
    draw: (c, a) => shape("M29 40C27 8 77 8 76 41Z", c) + shape("M27 34Q52 24 78 35V44Q52 34 27 43Z", a)
      + line("M36 33v6M45 30v7M55 30v7M65 32v6", 1.2) + circle(53, 14, 5, a),
  },
};
