export { circle, dot, line, shape } from "../pop/pen.js";
export { blobs, both } from "../ink/parts.js";

/** Colours of the candy faces: loud flat fills under a thick black line. */
export const INK = "#141216";
export const WHITE = "#ffffff";
export const BLUSH = "#ff7d7d";
export const RED = "#ee3340";

export const SKINS: Record<string, string> = { rose: "#ffd6cc", peach: "#fcb797", tan: "#dc9a70", brown: "#a96849", deep: "#6e4231" };
export const HAIRS: Record<string, string> = {
  black: "#35323d", pink: "#ff7db6", red: "#ee3b3b", coral: "#ff6d4c", blue: "#2f66dc",
  sky: "#169ade", yellow: "#ffd23c", purple: "#9e7bd6", green: "#1dab69", white: "#ffffff",
};
export const TRIMS: Record<string, string> = { yellow: "#ffd23c", green: "#1dab69", blue: "#2f66dc", pink: "#ff7db6", red: "#ee3b3b", purple: "#9e7bd6" };
