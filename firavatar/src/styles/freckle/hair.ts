import { HAIR as CANDY_HAIR, type Hair } from "../candy/hair.js";
import { blobs, both, circle, shape } from "./pen.js";

const CAP = "M28 55C25 30 37 22 50 22C63 22 75 30 72 55C68 48 66 44 62 42H38C34 44 32 48 28 55Z";
const borrowed = ["cloud", "ringlets", "curtains", "long", "braids", "tails", "pony", "quiff", "sides", "mop"];

const OWN: Record<string, Hair> = {
  flattop: { front: (c) => shape("M29 48L23 18Q50 12 77 18L71 48L68 40Q50 34 32 40Z", c), shine: "M34 22l1 5M65 23l-1 5" },
  bowl: { front: (c) => shape("M27 50C26 29 37 21 51 21C66 21 76 31 73 45Q52 36 27 50Z", c), shine: "M60 25l5 3M69 31l2 3" },
  blunt: {
    back: (c) => shape("M25 82L24 46C24 24 36 17 50 17C65 17 77 25 77 46L75 82L65 80L66 44H34L35 80Z", c),
    front: (c) => shape("M27 49C27 28 37 20 50 20C64 20 74 28 73 49L67 49V43Q50 46 33 43V49Z", c),
    shine: "M34 28l-2 4M67 27l3 4M71 68v6",
  },
  flare: {
    back: (c) => shape("M16 76L25 40C29 22 40 17 50 17C62 17 73 23 76 40L85 76L68 70L68 46H32L32 70Z", c),
    front: (c) => shape("M28 52C25 30 38 21 51 22C66 23 75 34 72 52C65 42 56 36 51 35C45 44 36 49 28 52Z", c),
    shine: "M34 29l-3 4M66 29l3 3M22 66l2-6",
  },
  topbun: {
    back: (c) => circle(50, 15, 9, c) + shape("M26 80L27 48H73L74 80L66 78L66 46H34L34 78Z", c),
    front: (c) => shape(CAP, c) + shape("M42 23q8 4 16 0l-2 5q-6 3-12 0Z", "#ffcb34"),
    shine: "M45 11l3-2M65 33l3 4",
  },
  puffs: {
    back: (c) => both(blobs([[24, 24], [30, 18], [36, 23], [28, 31]], 6.500, c) + circle(35, 31, 3.200, "#ffcb34")),
    front: (c) => shape("M28 55C24 31 37 25 50 25C63 25 76 31 72 55L66 43q-3 5-8 0q-4 5-8 0q-4 5-8 0q-3 5-8 0Z", c),
    shine: "M23 21l2-3M62 31l4 2",
  },
  wavy: {
    back: (c) => shape("M24 84C14 78 24 70 19 62C13 53 25 48 22 40C24 22 36 17 50 17C64 17 76 22 78 40C75 48 87 53 81 62C76 70 86 78 76 84C68 82 70 74 66 70H34C30 74 32 82 24 84Z", c),
    front: (c) => shape("M28 54C25 30 38 22 50 28C62 22 75 30 72 54C65 46 56 40 50 30C44 40 35 46 28 54Z", c),
    shine: "M31 31l-3 4M69 31l3 4M22 70l3 3",
  },
  spiky: { front: (c) => shape("M28 54L23 40L31 39L25 27L36 29L36 17L46 25L52 13L58 24L69 17L67 29L79 27L72 39L79 43L72 54L68 43L60 46L55 38L47 45L41 38L33 44Z", c), shine: "M40 27l2 4M62 28l-2 4" },
};

export const HAIR: Record<string, Hair> = { ...Object.fromEntries(borrowed.map((k) => [k, CANDY_HAIR[k]])), ...OWN };
