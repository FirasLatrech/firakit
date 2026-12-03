import { INK, SHINE, dot, line, shape, solid } from "./parts.js";

const arc = (x: number) => line(`M${x - 4} 54q4-6 8 0`);
const open = (x: number) => dot(x, 52, 2.3);

const ball = (x: number) => `<circle cx="${x}" cy="52" r="4.4" fill="${SHINE}" stroke-width="1.6"/>`;

export const EYES: Record<string, string> = {
  dots: open(41) + open(59),
  lids: open(41) + open(59) + line("M37 49q4-3 8 0M55 49q4-3 8 0", 1.6),
  happy: arc(41) + arc(59),
  wink: open(41) + arc(59),
  aside: dot(43, 52, 2.3) + dot(61, 52, 2.3) + line("M37 52h4M55 52h4", 1.4),
  big: ball(41) + ball(59) + dot(42, 52.5, 2.2) + dot(60, 52.5, 2.2),
  sleepy: line("M37 52h8M55 52h8", 1.8) + dot(41, 54, 1.8) + dot(59, 54, 1.8),
  closed: line("M37 51q4 5 8 0M55 51q4 5 8 0"),
  lashes: open(41) + open(59) + line("M37 49q4-3 8 0M37 49l-3-2M55 49q4-3 8 0M63 49l3-2", 1.5),
  squint: line("M38 49l6 3-6 3M62 49l-6 3 6 3"),
};

export const BROWS: Record<string, string> = {
  soft: line("M36 45q4.5-3 9-1M55 44q4.5-2 9 1"),
  flat: line("M36 44h9M55 44h9"),
  bold: line("M36 45q4-3 9-1M55 44q5-2 9 1", 3.8),
  raised: line("M36 45h9M55 42q5-4 9 0"),
  cross: line("M36 43l9 4M64 43l-9 4", 2.8),
  worried: line("M36 46l9-4M64 46l-9-4"),
  arched: line("M35 46q4-7 11-3M54 43q7-4 11 3", 1.5),
};

export const NOSES: Record<string, string> = {
  curve: line("M50 51C50 56 55 60 53 62C52 63 50 63 48 62"),
  sharp: line("M51 51l4 11h-6"),
  button: line("M46 61q4 4 8 0"),
  long: line("M51 49v13q-3 2-6 0"),
  dot: dot(51, 60, 1.7),
  wide: line("M47 58q-4 5 2 4q1 2 3 0q6 1 2-4"),
};

export const MOUTHS: Record<string, string> = {
  smile: line("M43 69q7 6 14 0"),
  grin: solid("M41 68h18c-1 12-17 12-18 0Z") + `<path d="M43 69h14l-1 3h-12Z" fill="${SHINE}" stroke="none"/>`,
  smirk: line("M44 72q8 2 13-4"),
  flat: line("M44 71h12"),
  oh: `<ellipse cx="50" cy="71" rx="3" ry="3.6" fill="${INK}"/>`,
  tongue: shape("M47 70.5c0 6.5 7 6.5 7 0") + line("M42 68q8 6 16 0"),
  laugh: solid("M40 67h20c0 16-20 16-20 0Z") + `<path d="M45 76q5-5 10 0q-5 4-10 0Z" fill="${SHINE}" stroke="none"/>`,
  teeth: shape("M41 67q9 3 18 0q-1 9-9 9t-9-9Z") + line("M43 72h14M47 69v6M53 69v6", 1.1),
  frown: line("M43 73q7-7 14 0"),
  kiss: line("M48 67q7 1 1 4q6 2-1 5"),
  lips: solid("M43 70q4-4 7-1.500q3-2.500 7 1.500q-7 8-14 0Z"),
};
