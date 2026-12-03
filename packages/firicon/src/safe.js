// What callers pass ends up in markup, so it is checked first.
const COLOUR = /^(currentColor|#[0-9a-f]{3,8}|[a-z]+|var\(--[\w-]+\)|(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([\d\s.,%/+-]*\))$/i;

export function checkColour(colour) {
  if (typeof colour !== "string" || !COLOUR.test(colour)) throw new Error(`not a colour: ${JSON.stringify(colour)}`);
  return colour;
}

export function checkNumber(value, what, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max)
    throw new Error(`${what} must be a number from ${min} to ${max}`);
  return value;
}

/** The body is the part drawn at 40%; this changes its strength. */
export const toned = (body, tone) =>
  tone === undefined ? body : body.replaceAll('opacity="0.4"', `opacity="${checkNumber(tone, "tone", 0, 1)}"`);
