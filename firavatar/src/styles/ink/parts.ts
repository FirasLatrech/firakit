/** Shared pen for the ink faces: one line weight, black on white, on a 100×100 canvas. */
export const INK = "#141414"; // lines and features
export const BODY = INK; // solid masses: hair, beards, hats
export const SKIN = "#ffffff";
export const SHINE = "#fff"; // glints, teeth, eye whites
export const PALE = SKIN; // white hair
export const STRAND = "#8a8a8a"; // texture lines on hair
export const LINE = 2.2;

export const shape = (d: string, fill = SKIN) => `<path d="${d}" fill="${fill}"/>`;
export const solid = (d: string) => shape(d, INK);
export const line = (d: string, width = LINE) => `<path d="${d}" fill="none" stroke-width="${width}"/>`;
export const dot = (x: number, y: number, r: number, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
/** Overlapping circles that read as one mass: outlined first, then filled again without the inner lines. */
export const blobs = (at: [number, number][], r: number, fill: string) => {
  const all = at.map(([x, y]) => dot(x, y, r, fill)).join("");
  return `${all}<g stroke="none">${all}</g>`;
};
/** Draws a left-side part again, mirrored on the right. */
export const both = (svg: string) => `${svg}<g transform="matrix(-1 0 0 1 100 0)">${svg}</g>`;
