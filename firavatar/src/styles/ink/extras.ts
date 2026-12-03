import { BODY, INK, SHINE, SKIN, both, dot, line, shape, solid } from "./parts.js";

const mouthRoom = `<path d="M39 68q11-3 22 0q-2 10-11 10t-11-10Z" fill="${SKIN}" stroke="none"/>`;

/** Beards are drawn under the mouth, so the mouth always shows. */
export const BEARDS: Record<string, (paint: string) => string> = {
  none: () => "",
  full: (p) => shape("M30 54C29 77 38 87 50 87C62 87 71 77 70 54C66 67 61 64 56 63C52 62 48 62 44 63C39 64 34 67 30 54Z", p) + mouthRoom,
  goatee: (p) => shape("M43 79q7-4 14 0q-1 8-7 8t-7-8Z", p),
  moustache: (p) => shape("M50 64c-5-3-12-1-14 5c5 1 10 0 14-2c4 2 9 3 14 2c-2-6-9-8-14-5Z", p),
  stubble: () => [[38, 72], [41, 76], [45, 78], [50, 77], [55, 78], [59, 76], [62, 72], [36, 68], [64, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.7" fill="${INK}" stroke="none"/>`).join(""),
};

const arms = line("M33 51l-4-1M67 51l4-1M49 51q1-1.500 2 0", 1.8);
export const GLASSES: Record<string, string> = {
  none: "",
  round: `<g fill="none">${both(`<circle cx="41" cy="52" r="8"/>`)}</g>` + arms,
  square: `<g fill="none">${both(`<rect x="33" y="46" width="16" height="12" rx="2.5"/>`)}</g>` + arms,
  shades: both(solid("M32 47h17c0 9-3 12-8 12s-9-4-9-12Z")) + line("M49 49h2M32 49l-3-1M68 49l3-1")
    + `<g stroke="${SHINE}">${line("M36 50l4 5M54 50l4 5", 1.2)}</g>`,
};

export const HATS: Record<string, string> = {
  none: "",
  bucket: shape("M33 36C33 12 67 12 67 36L80 45C66 50 34 50 20 45Z") + line("M33 36q17 5 34 0"),
  beanie: shape("M29 41C25 11 75 11 71 41Z", BODY) + shape("M27 36q23-6 46 0v8q-23-6-46 0Z") + line("M35 36v6M42 34v7M50 33v7M58 34v7M65 36v6", 1.1) + dot(50, 17, 4.500),
  cap: shape("M29 39C28 15 72 15 71 39Q50 33 29 39Z", BODY) + shape("M52 35C68 32 82 36 88 43C74 43 63 40 52 39Z", BODY),
};

export const EXTRAS: Record<string, string> = {
  none: "",
  earrings: both(`<circle cx="27" cy="65" r="3" fill="${SHINE}"/>`),
  freckles: [[35, 61], [38, 63], [34, 65], [65, 61], [62, 63], [66, 65]].map(([x, y]) => dot(x, y, 0.9)).join(""),
  blush: line("M33 63l3-4M37 64l3-4M60 64l3-4M64 63l3-4", 1.2),
  wrinkles: line("M42 33q8-2 16 0M44 37q6-1 12 0M35 63q-1 4 2 7M65 63q1 4-2 7", 1.2),
};
