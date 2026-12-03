import { BLUSH, INK, RED, WHITE, both, circle, dot, line, shape } from "./pen.js";

// Anchors: brow y47, eyes (41,56) and (59,56), mouth y72, ears at x29|71, crown y33, chin y82.
export const HEADS: Record<string, string> = {
  soft: "M29 54C29 39 37 32 50 32C63 32 71 39 71 54V62C71 76 62 82 50 82C38 82 29 76 29 62Z",
  round: "M28 57C28 41 38 33 50 33C62 33 72 41 72 57C72 73 62 82 50 82C38 82 28 73 28 57Z",
  long: "M30 50C30 38 38 32 50 32C62 32 70 38 70 50C70 68 62 84 50 84C38 84 30 68 30 50Z",
};

export const ears = (skin: string) => both(shape("M31 55C20 50 20 69 32 68Z", skin) + line("M26 59q3 0 3 4", 1.4));

const white = (x: number, y = 56) => circle(x, y, 6.2, WHITE);
const heart = (x: number) => shape(`M${x} 62C${x - 12} 54 ${x - 5} 47 ${x} 53C${x + 5} 47 ${x + 12} 54 ${x} 62Z`, RED);
const heavy = (x: number) => shape(`M${x - 6.5} 55h13q0 7.500-6.500 7.500t-6.500-7.500Z`, WHITE) + dot(x, 58, 2.7) + line(`M${x - 7} 55h14`);

export const EYES: Record<string, string> = {
  round: white(41) + white(59) + dot(41, 56, 2.8) + dot(59, 56, 2.8),
  side: white(41) + white(59) + dot(43.500, 56, 3) + dot(61.500, 56, 3),
  tired: heavy(41) + heavy(59),
  squeeze: line("M36 52l10 4-10 4M64 52l-10 4 10 4"),
  happy: line("M36 58q5-7 10 0M54 58q5-7 10 0"),
  hearts: heart(40) + heart(60),
  wink: white(41) + dot(42, 56, 3) + line("M54 57q5-4 10 0"),
  dots: dot(41, 56, 3) + dot(59, 56, 3),
};

export const BROWS: Record<string, string> = {
  none: "",
  up: line("M36 47q4-4 9-2M55 45q5-2 9 2"),
  cross: line("M35 45l11 4M65 45l-11 4", 2.8),
  worried: line("M36 48l9-4M64 48l-9-4"),
};

export const NOSE = line("M51 60q-5 2-2 5q2 1 4-1", 1.8);
export const BLUSHES = both(`<ellipse cx="35" cy="66" rx="5.500" ry="3.200" fill="${BLUSH}" opacity=".75" stroke="none"/>`);

export const MOUTHS: Record<string, string> = {
  smile: line("M43 71q7 6 14 0"),
  flat: line("M44 73h12"),
  oh: `<ellipse cx="50" cy="73" rx="3.500" ry="4.500" fill="${RED}"/>`,
  frown: line("M43 75q7-6 14 0"),
  wavy: line("M42 73q2.700-3 5.400 0t5.400 0t5.400 0"),
  grin: shape("M39 69q11 3 22 0q-1 11-11 11t-11-11Z", WHITE) + line("M45 71v8M50 72v8M55 71v8", 1.2),
  lips: shape("M41 72q4-5 9-1q5-4 9 1q-9 10-18 0Z", RED) + line("M41 72q9 3 18 0", 1.2),
  blep: shape("M46 72v6q4 5 8 0v-6Z", RED) + line("M42 71q8 3 16 0"),
  smirk: line("M44 74q8 1 13-5"),
};
