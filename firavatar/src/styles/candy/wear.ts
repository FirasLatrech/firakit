import { INK, WHITE, both, circle, dot, line, shape } from "./pen.js";

/** One extra thing to wear. `hat` pieces sit where the hair's top would be. */
export type Wear = { draw: (trim: string, hair: string) => string; hat?: boolean };

const lenses = (fill: string, r = 8) => both(circle(41, 56, r, fill)) + line("M49 55h2M33 55l-3-1M67 55l3-1");
const glint = `<g stroke="${WHITE}">${line("M37 54l3-3M55 54l3-3", 1.4)}</g>`;

export const WEAR: Record<string, Wear> = {
  none: { draw: () => "" },
  shades: { draw: (t) => both(shape("M32 50h17c0 8-3 13-8.500 13S32 58 32 50Z", t)) + line("M49 52h2M32 52l-3-1M68 52l3-1") + glint },
  specs: {
    draw: (t) => {
      const frames = both(`<circle cx="40" cy="56" r="9.800"/>`) + line("M49.800 55h.400M30 55h-2M70 55h2");
      return `<g fill="none" stroke-width="4.200">${frames}</g><g fill="none" stroke="${t}" stroke-width="1.600">${frames.split(' stroke-width="2.2"').join("")}</g>`;
    },
  },
  darks: { draw: () => lenses("#35323d") + glint },
  earrings: { draw: (t) => both(line("M26 68v6", 1.4) + circle(26, 77, 3.800, t)) },
  beard: { draw: (_t, h) => shape("M30 64C28 84 38 92 50 92C62 92 72 84 70 64C64 70 58 67 50 67C42 67 36 70 30 64Z", h) + `<ellipse cx="50" cy="75" rx="9" ry="5" fill="${WHITE}"/>` + line("M45 75h10") },
  bow: { hat: true, draw: (t) => shape("M50 27L35 18Q31 27 35 36Z", t) + shape("M50 27L65 18Q69 27 65 36Z", t) + circle(50, 27, 4.500, WHITE) },
  clip: { draw: (t) => shape("M62 30l3 5 6 1-4 4 1 6-6-3-5 3 1-6-4-4 6-1Z", t) },
  headband: { draw: (t) => shape("M29 46Q50 33 71 46L70 38Q50 25 30 38Z", t) + dot(44, 36, 1.4, INK) + dot(56, 36, 1.4, INK) },
  cap: { hat: true, draw: (t) => shape("M29 44C27 16 73 16 71 44Q50 37 29 44Z", t) + shape("M32 39C22 36 12 39 10 46C22 47 34 46 44 42Z", t) + circle(52, 22, 3.500, "#ee3340") },
  bucket: { hat: true, draw: (t) => shape("M31 36C31 13 69 13 69 36L84 48Q50 38 16 48Z", t) + line("M31 36q19-7 38 0") },
};
