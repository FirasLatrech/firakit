/* Charts are given CSS variables, so a palette or theme change recolours them without drawing again. */
export const PALETTES = {
  ocean: ["#2f6bff", "#22c3ee", "#a9c1ff"],
  grape: ["#7c4dff", "#f062b5", "#c9b8ff"],
  forest: ["#0f8f6f", "#8bc34a", "#a5dcc9"],
  sunset: ["#f4622a", "#f5b400", "#ffc3a8"],
  berry: ["#d6336c", "#845ef7", "#f7b3ca"],
  slate: ["#3b5575", "#7d97b8", "#c3d0e0"],
  contrast: ["#2f6bff", "#de7c00", "#047745"],
  yours: ["#14b8a6", "#f5b400", "#a7e3da"], // replaced by whatever you make
};

/** White or navy, whichever is easier to read on `hex`. */
export function inkOn(hex) {
  const full = hex.length === 4 ? [...hex.slice(1)].map((d) => d + d).join("") : hex.slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (light + 0.05) >= (light + 0.05) / 0.061 ? "#ffffff" : "#0e1a3a";
}
export const [BLUE, CYAN, PALE, NAVY, MIST, SOFT] = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--navy)", "var(--mist)", "var(--mid)"];
export const COMMON = { paper: "var(--card)", callout: "var(--navy)", colors: [BLUE, CYAN, PALE], onColors: ["var(--on1)", "var(--on2)", "var(--on3)"] };

export function usePalette(name) {
  const [a, b, c] = PALETTES[name];
  const root = document.documentElement.style;
  root.setProperty("--c1", a);
  root.setProperty("--c2", b);
  root.setProperty("--c3", c);
  [a, b, c].forEach((colour, i) => root.setProperty(`--on${i + 1}`, inkOn(colour)));
  root.setProperty("--mid", `color-mix(in oklab, ${a} 72%, ${c})`);
  root.setProperty("--light", `color-mix(in oklab, ${b} 55%, var(--card))`);
}

/** For files and pasted code, which have no page to read the variables from. */
export function resolve(text, from) {
  const style = getComputedStyle(from);
  const probe = from.appendChild(document.createElement("i"));
  const out = text.replace(/var\(--[\w-]+\)/g, (name) => {
    probe.style.color = name;
    const rgb = getComputedStyle(probe).color;
    const canvas = document.createElement("canvas").getContext("2d");
    canvas.fillStyle = rgb;
    canvas.fillRect(0, 0, 1, 1);
    return `#${[...canvas.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  }).replaceAll("currentColor", style.color);
  probe.remove();
  return out;
}
