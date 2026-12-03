/* Options may come from a URL or a form, and the result is markup: nothing from them goes in unchecked. */

const COLOUR = /^(none|#[0-9a-f]{3,8}|[a-z]+|(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([\d\s.,%/+-]*\))$/i;

export function checkSize(size: unknown): number {
  if (typeof size !== "number" || !Number.isFinite(size) || size <= 0) throw new Error("size must be a positive number");
  return size;
}

export function checkColour(colour: unknown): string {
  if (typeof colour !== "string" || !COLOUR.test(colour)) {
    throw new Error('background must be "none", a colour name, a hex colour or a colour function such as rgb()');
  }
  return colour;
}

/** Keeps only the traits a style really has, with one of its own choices: "constructor" and friends are dropped. */
export function allowed(choices: Record<string, string[]>, traits: Record<string, string> = {}): Record<string, string> {
  return Object.fromEntries(
    Object.entries(traits).filter(([key, value]) => Object.hasOwn(choices, key) && choices[key].includes(value)),
  );
}
