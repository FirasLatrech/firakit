import { ON_SCREEN_INK } from "@/lib/theme";

export const PALETTE = [
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Lime", value: "#65a30d" },
  { name: "Green", value: "#16a34a" },
  { name: "Teal", value: "#0d9488" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Indigo", value: "#6366f1" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Pink", value: "#ec4899" },
];

/** Picked colour: a hex value, MIX for one palette colour per icon, or null for ink (follows the theme). */
export const MIX = "mix";

/** The same icon always gets the same colour in the mix. */
export function mixOf(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length].value;
}

/** The icon's chosen hex, or null where it is ink. */
export const hexFor = (picked: string | null, name: string) => (picked === MIX ? mixOf(name) : picked);

/** What to paint it with on screen. */
export const paintFor = (picked: string | null, name: string) => hexFor(picked, name) ?? ON_SCREEN_INK;

/** The text colour that reads on a fill of `hex`; for ink (null) it is the card colour, which flips with the theme. */
export function textOn(hex: string | null) {
  if (!hex) return "var(--color-card)";
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) >= 3 ? "#ffffff" : "#0a0a0a"; // white where it still reads
}
