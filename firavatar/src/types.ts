/** Deterministic random source. Same seed → same avatar, always. */
export interface Rng {
  /** Float in [0, 1) */
  next(): number;
  /** Integer in [0, max) */
  int(max: number): number;
  /** Pick one element */
  pick<T>(arr: readonly T[]): T;
  /** True with probability p (default 0.5) */
  bool(p?: number): boolean;
}

export interface AvatarOptions {
  /** Any string — username, email, id. Same seed = same avatar. Omit for random. */
  seed?: string;
  /** Pixel size of the square avatar. Default 128. */
  size?: number;
  /** Background colour, or "none" for transparent. Default: style picks from its palette (the face styles are transparent). */
  background?: string;
  /** Fix some traits instead of letting the seed pick them (styles built from parts, like `ink`). */
  traits?: Record<string, string>;
  /** Wrap the face styles' layers in `<g data-z="…">`, for viewers that move them apart. Default false. */
  depth?: boolean;
}

export interface DrawContext {
  seed: string;
  background: string;
  traits?: Record<string, string>;
  depth?: boolean;
}

/** A style is just this: a name, a palette, and a draw function. That's the whole plugin API. */
export interface AvatarStyle {
  name: string;
  /** Return inner SVG markup for a `viewBox="0 0 100 100"` canvas. */
  draw(rng: Rng, ctx: DrawContext): string;
  /** Palette the style picks backgrounds from. */
  backgrounds: readonly string[];
}

export interface Avatar {
  /** Full SVG document string. */
  svg: string;
  /** `data:image/svg+xml,...` — drop straight into an <img src>. */
  toDataUri(): string;
}
