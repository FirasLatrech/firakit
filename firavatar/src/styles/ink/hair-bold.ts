import type { Hair } from "./hair.js";
import { STRAND, INK, line, shape } from "./parts.js";

const top = (d: string): Hair => ({ front: (p) => shape(d, p) });
const strands = (d: string) => `<g stroke="${STRAND}">${line(d, 1.2)}</g>`;

export const BOLD: Record<string, Hair> = {
  buzz: top("M30 44C28 29 37 24 50 24C63 24 72 29 70 44C67 35 60 33 50 33C40 33 33 35 30 44Z"),
  mohawk: top("M42 34C37 22 42 9 53 9L51 14L61 11L59 17L67 19L61 22C65 26 64 31 59 35Q51 27 42 34Z"),
  slick: {
    front: (p) => shape("M29 48C24 27 35 19 51 19C67 19 77 28 71 48L68 45C68 37 64 31 57 30C47 29 38 31 33 37L32 47Z", p)
      + strands("M36 29q8-7 18-5M44 28q9-4 19 2"),
  },
  pompadour: top("M29 48C25 34 27 26 35 24C33 11 48 7 58 13C72 8 82 24 71 48L68 45C68 37 63 32 55 31C47 37 38 34 36 30C33 35 32 40 32 47Z"),
  bowl: top("M26 54C22 29 34 18 50 18C66 18 78 29 74 54L68 52L68 39Q50 35 32 39L32 52Z"),
  flattop: top("M30 45L31 14Q50 9 69 14L70 45L67 44L66 35Q50 31 34 35L33 44Z"),
  sidecut: {
    front: (p) => shape("M30 40C30 24 41 16 57 18C74 20 82 35 79 55C73 52 70 46 69 40C59 41 46 36 42 28C39 34 35 38 30 40Z", p)
      + `<g stroke="${INK}">${line("M31 45l2-2M30 50l3-3M31 54l2-2", 1.2)}</g>`,
  },
};
