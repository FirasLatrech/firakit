import type { Hair } from "./hair.js";
import { STRAND, INK, blobs, both, line, shape } from "./parts.js";

const MIDDLE = "M28 49C26 28 37 21 50 22C63 21 74 28 72 49C64 45 54 37 50 29C46 37 36 45 28 49Z";
const parted = (back: (paint: string) => string): Hair => ({ back, front: (p) => shape(MIDDLE, p) });
/** A thick strand with an ink edge, so white hair shows too. */
const rope = (d: string, paint: string) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="8"/><path d="${d}" fill="none" stroke="${paint}" stroke-width="4"/>`;
const bead = (x: number, y: number, paint: string) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${paint}"/>`;

const SCARF = "M50 19C27 19 19 35 21 56C23 72 30 82 41 87Q50 90 59 87C70 82 77 72 79 56C81 35 73 19 50 19ZM50 32C61 32 68 39 68 52C68 68 60 79 50 79C40 79 32 68 32 52C32 39 39 32 50 32Z";

export const FLOW: Record<string, Hair> = {
  waves: parted((p) => shape("M25 89C13 83 24 74 19 65C13 55 26 50 22 40C22 24 35 18 50 18C65 18 78 24 78 40C74 50 87 55 81 65C76 74 87 83 75 89C67 85 70 76 65 71L35 71C30 76 33 85 25 89Z", p)),
  braids: parted((p) => both([[28, 58], [26, 65], [25, 72], [24, 79]].map(([x, y]) => bead(x, y, p)).join("") + shape("M23 83l-3 8h8Z", p))),
  locs: {
    back: (p) => both(rope("M36 27Q18 40 20 70", p) + rope("M33 34Q26 52 26 77", p)),
    front: (p) => shape("M29 46C26 27 37 20 50 20C63 20 74 27 71 46C68 38 62 35 56 36L50 31L44 36C38 35 32 38 29 46Z", p)
      + `<g stroke="${STRAND}">${line("M38 27l-4 7M46 24l-2 8M54 24l2 8M62 27l4 7", 1.2)}</g>`,
  },
  puffs: parted((p) => both(blobs([[22, 29], [28, 21], [36, 22], [23, 38], [31, 31]], 7, p))),
  mullet: {
    back: (p) => shape("M29 48C23 66 22 76 15 83C26 87 36 82 37 70L63 70C64 82 74 87 85 83C78 76 77 66 71 48Z", p),
    front: (p) => shape("M29 47C26 27 37 19 51 20C65 20 75 29 71 47L68 40L62 33L57 37L51 31L45 37L39 32L32 41Z", p),
  },
  braid: {
    back: (p) => [[70, 52], [73, 60], [75, 68], [76, 76]].map(([x, y]) => bead(x, y, p)).join("") + shape("M76 80l-4 11l10-1Z", p),
    front: (p) => shape("M27 57C22 31 33 20 52 20C69 20 77 33 73 50C60 47 49 40 45 30C42 42 35 51 27 57Z", p),
  },
  headscarf: {
    back: (p) => shape("M18 92C14 54 17 17 50 17C83 17 86 54 82 92Q50 99 18 92Z", p),
    front: (p) => `<path d="${SCARF}" fill="${p}" fill-rule="evenodd"/>`,
  },
};
