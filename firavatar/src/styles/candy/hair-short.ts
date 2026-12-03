import type { Hair } from "./hair.js";
import { blobs, both, shape } from "./pen.js";

const top = (d: string, shine: string): Hair => ({ front: (c) => shape(d, c), shine });
const chain = (points: [number, number][], c: string) => blobs(points, 4.200, c);

export const SHORT: Record<string, Hair> = {
  crown: top("M30 43L28 17L37 28L43 13L50 26L58 13L63 28L72 17L70 43Q50 35 30 43Z", "M35 33l1 4M65 33l-1 4"),
  quiff: top("M29 54C23 35 29 24 42 24C40 11 64 6 80 15C72 15 68 18 70 23C79 29 77 43 71 54C70 46 68 42 64 39C54 41 42 40 36 38C32 43 31 48 29 54Z", "M60 15l6 1M70 17l3 1"),
  curtains: top("M26 56C21 31 35 20 50 25C65 20 79 31 74 56C65 53 57 43 52 29C46 45 37 53 26 56Z", "M33 31l-2 4M68 31l2 4"),
  buzz: top("M30 48C29 31 39 28 50 28C61 28 71 31 70 48C66 39 60 37 50 37C40 37 34 39 30 48Z", "M62 31l4 3"),
  mop: {
    front: (c) => blobs([[33, 38], [37, 29], [46, 24], [56, 24], [65, 29], [69, 38]], 7.500, c),
    shine: "M43 22l5-1M61 25l4 3",
  },
  locs: {
    back: (c) => both(chain([[34, 34], [28, 39], [24, 46], [22, 54], [21, 62]], c)),
    front: (c) => chain([[48, 25], [42, 27], [36, 31], [31, 37], [53, 27], [58, 31], [62, 36], [66, 42], [45, 32], [41, 37], [38, 43]], c),
  },
  sides: {
    front: (c) => both(shape("M32 52C20 54 18 34 32 33C28 40 34 44 32 52Z", c)),
    shine: "M40 38q4-3 8 0t8 0",
  },
};
