import { INK, WHITE, circle, dot, line, shape } from "./pen.js";

// Anchors: crown (52,22), brow y44, eyes (37,51) and (53,51), ear at x72, chin y77, neck down to y88.
const HEAD = "M30 42C30 29 40 22 52 22C66 22 74 32 73 47C73 55 72 60 70 65C66 74 58 77 49 77C37 77 28 72 28 65C28 61 30 59 31 55C31 50 30 46 30 42Z";

export const neck = (skin: string) => shape("M45 70L45 87H64L64 68Z", skin) + line("M42 87H68");
export const head = (skin: string) => shape(HEAD, skin);
export const ear = (skin: string) => shape("M67 51C68 43 79 44 78 53C77 61 71 64 67 61Z", skin) + line("M71 51q4 1 2 6", 1.4);

const oval = (x: number) => `<ellipse cx="${x}" cy="51" rx="4.2" ry="5.8" fill="${WHITE}" stroke-width="1.6"/>`;

export const EYES: Record<string, string> = {
  dots: dot(38, 51, 2.3) + dot(53, 51, 2.3),
  wide: oval(38) + oval(53) + dot(36.6, 51.5, 2.6) + dot(51.6, 51.5, 2.6),
  shiny: dot(38, 51, 4) + dot(53, 51, 4) + dot(36.8, 49.5, 1.3, WHITE) + dot(51.8, 49.5, 1.3, WHITE),
  happy: line("M34 52q4-5 8 0M49 52q4-5 8 0"),
  wink: dot(38, 51, 2.3) + line("M49 52q4-5 8 0"),
};

export const BROWS = line("M34 43q4-2 7-1M49 42q4-1 7 2", 1.8);
export const NOSE = line("M44 54q-4 4 1 5", 1.6);

export const MOUTHS: Record<string, string> = {
  smile: line("M40 65q5 4 10-1"),
  tiny: line("M43 66q3 2 6 0", 1.8),
  open: shape("M40 64q5 1 11-1q-1 9-6 9t-5-8Z", INK),
  grin: shape("M39 63q6 2 13-1q-1 8-7 8t-6-7Z", WHITE),
  oh: circle(45, 67, 3, INK),
};
