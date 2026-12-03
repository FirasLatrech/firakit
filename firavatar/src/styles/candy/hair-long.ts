import type { Hair } from "./hair.js";
import { INK, blobs, both, circle, line, shape } from "./pen.js";

const CAP = "M28 55C25 30 37 22 50 22C63 22 75 30 72 55C68 48 66 44 62 41H38C34 44 32 48 28 55Z";
const ring = (at: [number, number][], r: number, c: string) => blobs(at, r, c);

export const LONG: Record<string, Hair> = {
  sweep: {
    back: (c) => shape("M24 76C10 66 14 28 36 18C58 8 88 22 87 50C86 66 82 76 70 78L70 60L30 60L32 76Z", c),
    front: (c) => shape("M26 63C20 32 34 16 54 16C75 16 87 34 80 66L68 64C70 56 69 49 66 44C55 52 40 51 30 46C28 50 27 56 26 63Z", c),
    shine: "M38 25l3 4M43 23l3 4M76 44l3 5M71 41l3 5",
  },
  long: {
    back: (c) => shape("M21 88C12 80 20 62 20 47C20 24 33 15 50 15C67 15 80 24 80 47C80 62 88 80 79 88C71 93 64 89 66 78H34C36 89 29 93 21 88Z", c),
    front: (c) => shape("M27 52C25 29 37 20 50 20C63 20 75 29 73 52C69 50 68 46 67 43H33C32 46 31 50 27 52Z", c) + line("M42 43v-9M52 43v-8M60 43v-6", 1.4),
    shine: "M25 76l1 6M30 78l1 6M69 28l4 4",
  },
  cloud: {
    back: (c) => ring([[26, 62], [21, 49], [24, 35], [34, 24], [50, 20], [66, 24], [76, 35], [79, 49], [74, 62]], 10.500, c)
      + `<ellipse cx="50" cy="48" rx="28" ry="26" fill="${c}" stroke="none"/>`,
    front: (c) => ring([[35, 36], [45, 33], [56, 33], [66, 37]], 6, c),
    shine: "M27 30l4 4M31 27l4 4M72 58l4 3",
  },
  ringlets: {
    back: (c) => ring([[28, 34], [21, 45], [24, 58], [18, 69], [25, 81], [72, 34], [79, 45], [76, 58], [82, 69], [75, 81], [38, 24], [50, 21], [62, 24]], 9.500, c),
    front: (c) => ring([[37, 35], [49, 31], [61, 34]], 6.500, c),
    shine: "M19 70l2 5M80 66l2 5M44 20l5 1",
  },
  braids: {
    back: (c) => both(blobs([[26, 62], [23, 69], [22, 76], [21, 83]], 5, c) + circle(20, 89, 2.800, "#ee3340")),
    front: (c) => shape("M28 54C24 28 40 20 50 30C60 20 76 28 72 54C66 46 56 40 50 30C44 40 34 46 28 54Z", c),
    shine: "M34 32l-2 4M66 32l2 4",
  },
  tails: {
    back: (c) => both(shape("M33 34C20 34 10 22 16 12L23 19L24 9L31 18L36 11C43 18 43 28 39 36Z", c) + line("M28 31l9-8", 5)
      + `<path d="M28 31l9-8" fill="none" stroke="#1dab69" stroke-width="2.600"/>`),
    front: (c) => shape("M28 56C25 34 36 25 50 25C64 25 75 34 72 56L66 45L60 50L54 41L46 50L40 42L34 49Z", c),
    shine: "M38 31l-2 4M62 31l2 4",
  },
  pony: {
    back: (c) => shape("M55 26C58 7 85 9 85 31C85 47 77 57 85 70C91 82 76 91 68 83C61 75 73 66 70 50Z", c) + circle(57, 24, 4.500, "#ffd23c"),
    front: (c) => shape(CAP, c),
    shine: "M76 22l3 6M78 74l1 6M36 30l-2 4",
  },
};
