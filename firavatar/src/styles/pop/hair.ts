import { line, shape } from "./pen.js";

type Paint = (colour: string) => string;
const mass = (d: string): Paint => (c) => shape(d, c);

const bumps = (c: string) => [[33, 30], [41, 23], [51, 20], [61, 22], [69, 28], [74, 37]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join("");

export const HAIR: Record<string, Paint> = {
  curls: (c) => {
    const all = bumps(c) + shape("M30 37C32 20 68 16 76 38C78 44 76 50 72 49C70 40 64 38 62 32C52 36 40 34 30 37Z", c);
    return `${all}<g stroke="none">${bumps(c)}</g>`;
  },
  mop: mass("M26 43C21 23 37 12 55 14C71 15 80 29 77 47C71 48 67 44 66 36C61 41 54 43 48 41L52 33C45 40 36 45 26 43Z"),
  sweep: mass("M29 38C28 22 43 15 57 17C73 18 82 32 75 48C71 48 69 44 69 38C58 39 51 33 49 27C45 33 38 37 29 38Z"),
  buzz: mass("M31 35C34 24 43 19 54 20C68 21 76 31 74 46L69 43C68 33 62 29 52 29C43 29 36 31 31 35Z"),
  spikes: mass("M30 37L27 25L37 27L39 15L49 22L57 13L62 22L74 19L72 29L81 35L74 38L76 47L69 44C67 34 55 31 30 37Z"),
  bun: (c) => `<circle cx="68" cy="19" r="9" fill="${c}"/>` + shape("M30 38C31 23 42 19 54 20C70 21 78 32 74 47L69 43C66 32 48 29 30 38Z", c),
  bob: mass("M28 46C23 24 39 15 54 17C74 18 84 36 78 72C70 76 63 72 63 66L64 42C55 36 44 34 40 29C37 36 33 42 28 46Z"),
  bald: () => line("M50 26q6-1 10 2", 1.2),
};
