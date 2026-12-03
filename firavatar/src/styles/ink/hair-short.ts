import type { Hair } from "./hair.js";
import { STRAND, blobs, both, line, shape } from "./parts.js";

const cap = (d: string): Hair => ({ front: (p) => shape(d, p) });
const CROP = "M29 46C27 28 37 21 50 21C63 21 73 28 71 46L68 45C68 39 66 36 63 33L37 33C34 36 32 39 32 45Z";
const CURLS: [number, number][] = [[31, 41], [31, 32], [37, 25], [46, 22], [55, 22], [64, 25], [69, 32], [69, 41]];
const AFRO: [number, number][] = [[27, 55], [23, 44], [25, 32], [32, 22], [43, 17], [57, 17], [68, 22], [75, 32], [77, 44], [73, 55]];

export const SHORT: Record<string, Hair> = {
  bald: {},
  tufts: { front: (p) => both(shape("M30 52C21 49 21 36 32 31C29 38 34 43 31 52Z", p)) },
  crop: cap(CROP),
  part: cap("M28 50C23 28 36 20 52 20C68 20 77 31 72 51L69 50C70 43 68 38 65 35C54 41 43 40 38 31C35 38 31 42 31 50Z"),
  quiff: cap("M29 47C26 35 30 27 36 25C36 14 53 11 62 18C71 19 75 29 71 47L68 46C68 39 66 35 63 33C52 36 43 33 39 28C38 34 33 37 32 46Z"),
  messy: cap("M28 50C22 40 25 31 31 29L28 22L37 24L40 15L47 21L55 13L59 21L69 18L68 26L76 29L71 33C76 39 74 45 71 50C69 42 66 38 62 34L58 40L52 33L46 40L42 33L35 41C32 43 31 46 30 50Z"),
  curly: {
    front: (p) => blobs(CURLS, 6.6, p) + shape("M30 41C30 21 70 21 70 41C60 31 40 31 30 41Z", p)
      + `<g stroke="${STRAND}">${line("M35 27q4-3 6 1M50 23q5-2 6 3M63 31q4 0 3 5", 1.2)}</g>`,
  },
  afro: {
    back: (p) => blobs(AFRO, 9.5, p) + `<ellipse cx="50" cy="43" rx="26" ry="25" fill="${p}" stroke="none"/>`,
    front: (p) => blobs([[35, 31], [43, 28], [52, 27], [61, 29], [67, 34]], 5, p),
  },
  topknot: {
    back: (p) => `<circle cx="59" cy="15" r="8.5" fill="${p}"/>`,
    front: (p) => shape(CROP, p),
  },
};
