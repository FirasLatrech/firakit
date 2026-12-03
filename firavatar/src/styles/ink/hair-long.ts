import type { Hair } from "./hair.js";
import { SHINE, both, dot, shape } from "./parts.js";

const FRINGE = "M28 48C27 28 37 21 50 21C63 21 73 28 72 48L69 47L68 37C56 40 44 40 32 37L31 47Z";
const MIDDLE = "M28 49C26 28 37 21 50 22C63 21 74 28 72 49C64 45 54 37 50 29C46 37 36 45 28 49Z";

export const LONG: Record<string, Hair> = {
  bob: {
    back: (p) => shape("M23 73C20 40 28 19 50 19C72 19 80 40 77 73C70 78 63 76 60 70L40 70C37 76 30 78 23 73Z", p),
    front: (p) => shape("M28 47C28 28 38 21 50 21C64 21 73 30 72 47C62 45 55 39 53 30C47 40 38 45 28 47Z", p),
  },
  long: {
    back: (p) => shape("M24 92C18 60 21 19 50 19C79 19 82 60 76 92C68 91 64 85 65 74L35 74C36 85 32 91 24 92Z", p),
    front: (p) => shape(FRINGE, p),
  },
  swoop: {
    back: (p) => shape("M58 20C86 24 77 58 88 76C74 83 62 72 63 54Z", p),
    front: (p) => shape("M27 58C21 31 33 19 52 20C70 20 77 34 73 48C60 46 49 40 45 30C42 42 35 51 27 58Z", p),
  },
  ponytail: {
    back: (p) => shape("M62 25C82 17 91 35 85 53C82 63 85 71 91 75C77 80 68 65 72 49Z", p),
    front: (p) => shape(MIDDLE, p),
  },
  buns: {
    back: (p) => both(`<circle cx="31" cy="22" r="9" fill="${p}"/>`),
    front: (p) => shape(MIDDLE, p),
  },
  pigtails: {
    back: (p) => both(shape("M31 52C18 53 12 68 20 81C23 72 31 72 34 63Z", p)),
    front: (p) => shape(FRINGE, p) + both(dot(27, 57, 2.6, SHINE)),
  },
};
