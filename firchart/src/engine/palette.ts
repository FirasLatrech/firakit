/** The default colours: blues first, then three that stand apart from them. */
export const PALETTE = ["#2f6bff", "#22c3ee", "#a3bdff", "#7c5cfc", "#f59e0b", "#ec4899"] as const;

export const PALETTES = {
  ocean: PALETTE,
  /**
   * For readers first: every colour stands at least 3:1 against white and against a dark page, and they stay apart
   * for people with red- or green-blindness. test/palette.test.ts holds them to that.
   */
  contrast: ["#2f6bff", "#de7c00", "#047745", "#ed1c80", "#24a0cc", "#b40eae"],
} as const;

/** As light as this, a colour stands out equally from white and from the navy: sqrt(1.05 * (navy + 0.05)) - 0.05. */
const HALFWAY = 0.204;

/** White or navy, whichever has the higher contrast (WCAG) on a hex colour. Anything else gets white. */
export function textOn(colour: string): string {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(colour)?.[1];
  if (!hex) return "#ffffff";
  const [r, g, b] = [0, 1, 2].map((i) => {
    const v = parseInt(hex.length === 3 ? hex[i] + hex[i] : hex.slice(i * 2, i * 2 + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > HALFWAY ? "#0e1a3a" : "#ffffff";
}

/** After six the colours come round again, one step further, so the seventh is not next to its twin in a ring. */
export const colourAt = (colours: readonly string[], i: number) =>
  colours[(i + (colours.length > 1 ? Math.floor(i / colours.length) : 0)) % colours.length];
