import { bodies } from "./data.js";
import { checkColour, checkNumber, toned } from "./safe.js";

export const hasIcon = (name) => Object.hasOwn(bodies, name);

/** One icon as an SVG string. */
export function iconSvg(name, { size = 24, color = "currentColor", tone } = {}) {
  if (!hasIcon(name)) throw new Error(`no icon called ${JSON.stringify(name)}`);
  checkNumber(size, "size", 1, 4096);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor">` +
    `${toned(bodies[name], tone)}</svg>`;
  return svg.replaceAll("currentColor", checkColour(color));
}
