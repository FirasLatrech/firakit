/* Options may come from a URL, a form or an AI model, and the result is markup: nothing from them goes in unchecked. */

const COLOUR = /^(#[0-9a-f]{3,8}|[a-z]+|var\(--[\w-]+\)|(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([\d\s.,%/+-]*\))$/i;
const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

export function checkSize(name: string, size: unknown): number {
  if (typeof size !== "number" || !Number.isFinite(size) || size <= 0) throw new Error(`${name} must be a positive number`);
  return size;
}

export function checkNumber(name: string, value: unknown): number | undefined {
  if (value !== undefined && (typeof value !== "number" || !Number.isFinite(value))) throw new Error(`${name} must be a number`);
  return value as number | undefined;
}

export function checkColour(name: string, colour: unknown): string {
  if (typeof colour !== "string" || !COLOUR.test(colour)) {
    throw new Error(`${name} must be a colour name, a hex colour, var(--name) or a colour function such as rgb()`);
  }
  return colour;
}

/** Text for inside markup. Control characters go: one of them makes a whole SVG file unreadable. */
export const escape = (text: string) =>
  text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").replace(/[&<>"]/g, (c) => ENTITIES[c]);
