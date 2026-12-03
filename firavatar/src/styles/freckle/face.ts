import { MOUTHS as CANDY_MOUTHS } from "../candy/face.js";
import { RED, TEAR, WHITE, both, dot, line, shape } from "./pen.js";

// Same anchors as candy (eyes 41|59 at y56, ears 29|71, crown y33), so candy's hair fits too.
const oval = (x: number) => `<ellipse cx="${x}" cy="55" rx="5.800" ry="6.600" fill="${WHITE}" stroke-width="1.800"/>`;
const pair = (dx: number, dy: number) => oval(41) + oval(59) + dot(41 + dx, 55 + dy, 2.7) + dot(59 + dx, 55 + dy, 2.7);
const lidded = (x: number) => shape(`M${x - 6} 54h12q0 7-6 7t-6-7Z`, WHITE) + dot(x + 1, 56.500, 2.4) + line(`M${x - 7} 54h14M${x - 6} 50q6-3 12 0`, 1.7);

export const EYES: Record<string, string> = {
  up: pair(1, -2.500),
  aside: pair(2.600, 0),
  stare: pair(0, 0),
  unsure: lidded(41) + lidded(59),
  closed: line("M36 55q5 5 10 0M54 55q5 5 10 0M36 55l-2 2M64 55l2 2", 1.9),
  glad: line("M36 57q5-7 10 0M54 57q5-7 10 0"),
  crying: line("M36 52l9 4-9 3M64 52l-9 4 9 3") + both(shape("M37 61q-5 8 0 10q5-2 0-10Z", TEAR)),
};

export const FRECKLES = both([[33, 64], [37, 66], [34, 69], [39, 70]].map(([x, y]) => dot(x, y, 0.8)).join(""));

export const MOUTHS: Record<string, string> = {
  ...Object.fromEntries(["smile", "flat", "oh", "frown", "wavy", "grin", "lips", "smirk"].map((k) => [k, CANDY_MOUTHS[k]])),
  shout: shape("M42 70q8 2 16 0q-1 10-8 10t-8-10Z", RED),
};
