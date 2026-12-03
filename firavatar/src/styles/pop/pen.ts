/** Colours and pen for the pop faces: flat fills, black outline, 100×100 canvas, head turned left. */
export const INK = "#171412";
export const WHITE = "#fffaf3";
export const GLASS = "#bfe0f5";

export const SKINS: Record<string, string> = { peach: "#f7a68c", sand: "#f4c59c", tan: "#d9946a", brown: "#a96a46", deep: "#7c4a33" };
export const HAIRS: Record<string, string> = { black: "#1d1a19", brown: "#5a3426", ginger: "#c05a2b", blond: "#e8b64c" };
export const COLOURS: Record<string, string> = { green: "#2f9e3f", red: "#cf2f55", teal: "#2c6b5d", coral: "#ee6352", sage: "#82bfae", plum: "#5a2b72", blue: "#4a86d8", cream: "#efe9de" };
export const ACCENTS: Record<string, string> = { orange: "#f4731f", lime: "#c4f23c", sky: "#9db8ff", gold: "#e3b53f", pink: "#ff9db5", wine: "#4a2328" };

export const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
export const line = (d: string, width = 2.2) => `<path d="${d}" fill="none" stroke-width="${width}"/>`;
export const circle = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const dot = (x: number, y: number, r: number, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`;
/** A shell with a window cut out of it, so the face shows through. */
export const windowed = (outer: string, hole: string, fill: string) => `<path d="${outer}${hole}" fill="${fill}" fill-rule="evenodd"/>`;
export const rounded = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
export const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
