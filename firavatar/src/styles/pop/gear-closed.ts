import type { Gear } from "./gear-open.js";
import { GLASS, WHITE, circle, dot, line, oval, rounded, shape, windowed } from "./pen.js";

const FACE = "M26 56C26 39 34 33 47 33C60 33 67 41 67 56C67 72 58 79 47 79C34 79 26 72 26 56Z";

export const CLOSED: Record<string, Gear> = {
  astronaut: {
    draw: (c, a) => windowed(oval(50, 50, 38, 38), FACE, WHITE) + `<path d="${FACE}" fill="none" stroke="${a}" stroke-width="5"/>` + line(FACE, 1.4)
      + shape("M36 16Q50 10 64 16L61 28Q50 25 39 28Z", c) + circle(79, 55, 6, c),
  },
  diver: {
    draw: (c, a) => circle(50, 15, 5, a) + windowed(oval(50, 52, 36, 35), oval(46, 56, 22, 22), c)
      + `<circle cx="46" cy="56" r="24" fill="none" stroke="${a}" stroke-width="5"/>` + line(oval(46, 56, 21.500, 21.500), 1.4)
      + [[46, 28], [74, 56], [46, 84]].map(([x, y]) => dot(x, y, 1.8)).join("") + circle(78, 40, 4, a),
  },
  robot: {
    draw: (c, a) => line("M50 18V10") + circle(50, 9, 3.500, a) + windowed(rounded(17, 18, 66, 66, 14), rounded(26, 35, 41, 42, 9), c)
      + line(rounded(23, 32, 47, 48, 12), 1.4) + circle(31, 26, 2.500, a) + circle(40, 26, 2.500, WHITE) + line("M72 44h7M72 52h7M72 60h7"),
  },
  moto: {
    draw: (c, a) => windowed("M18 58C14 28 30 13 52 13C75 13 88 31 86 56C85 74 74 83 63 83H34C24 80 19 70 18 58Z", rounded(27, 38, 40, 39, 12), c)
      + shape("M27 38Q47 28 67 38L66 45Q47 37 28 45Z", GLASS) + shape("M58 15Q72 19 79 30L72 36Q66 27 55 23Z", a) + circle(76, 56, 5.500, WHITE),
  },
  hood: {
    draw: (c, a) => windowed("M17 88C13 38 24 13 50 13C77 13 87 38 83 88Q50 95 17 88Z", FACE, c)
      + `<path d="${FACE}" fill="none" stroke="${a}" stroke-width="4"/>` + line("M43 80v8M52 80v8", 1.6) + shape("M40 17Q50 9 60 17L55 22Q50 18 45 22Z", a),
  },
};
