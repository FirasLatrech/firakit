/* How wide text is, without a browser to ask. Estimates for a rounded sans-serif, a little on the wide side. */
const NARROW = /[ijlftrI1.,:;'"!|()[\]\s-]/;
const WIDE = /[mwMW%@—…]/;
const FULL = /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uff60]|\p{Extended_Pictographic}/u;

export function measure(text: string, size: number): number {
  let em = 0;
  for (const c of text) em += FULL.test(c) ? 1 : /\p{M}/u.test(c) ? 0 : NARROW.test(c) ? 0.34 : WIDE.test(c) ? 0.9 : /\p{Lu}/u.test(c) ? 0.68 : 0.58;
  return em * size;
}

/** How wide the widest is. Not Math.max(...list): that stops working at about 100,000 texts. */
export const widest = (texts: string[], size: number) => texts.reduce((most, text) => Math.max(most, measure(text, size)), 0);

/** The text, cut with "…" when it is wider than the room there is. */
export function fit(text: string, size: number, room: number): string {
  if (measure(text, size) <= room) return text;
  const letters = [...text];
  while (letters.length && measure(`${letters.join("")}…`, size) > room) letters.pop();
  return letters.length ? `${letters.join("").trimEnd()}…` : "";
}

/** Moves places apart so none is closer than `room`, as little as possible, inside lo to hi. Order is kept. */
export function spread(places: number[], room: number, lo: number, hi: number): number[] {
  const order = places.map((_, i) => i).sort((a, b) => places[a] - places[b]);
  const out = [...places];
  let floor = lo;
  for (const i of order) floor = (out[i] = Math.max(out[i], floor)) + room;
  let roof = hi;
  for (const i of order.reverse()) roof = (out[i] = Math.min(out[i], roof)) - room;
  return out;
}
