import { PARTS, createAvatar } from "../dist/index.js";
import { COLOURS, swatches } from "./swatches.js";

const ORDER = ["gear", "hair", "head", "eyes", "brows", "nose", "mouth", "beard", "glasses", "hat", "wear", "extra", "background"];
/** Traits that live inside another part's tab. */
const OWNER = { tone: "hair", skin: "head", trim: "wear", colour: "gear", accent: "gear", facing: "head", freckles: "head" };
const NAMES = { head: "face", tone: "hair colour", extra: "details", gear: "headgear", colour: "headgear colour", accent: "headgear trim", wear: "wearing", trim: "its colour" };
const CLOSE_UP = { eyes: "24 32 52 52", brows: "28 28 44 44", nose: "32 40 36 36", mouth: "24 44 52 42" };
/** What has to come off so a part can be seen: [trait, the values that cover it]. */
const EYEWEAR = ["specs", "shades", "darks"];
const HEADWEAR = [["hat", null], ["gear", null], ["wear", ["bow", "cap", "bucket"]]];
const COVERS = {
  hair: HEADWEAR, tone: HEADWEAR,
  eyes: [["glasses", null], ["wear", EYEWEAR]], brows: [["glasses", null], ["wear", EYEWEAR]], mouth: [["wear", ["beard"]]],
};
const WHY = { trim: "put something on first", colour: "pick some headgear first", accent: "pick some headgear first" };

const name = (key) => NAMES[key] ?? key;
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

export function tabsFor(style) {
  const owners = new Set(Object.keys(PARTS[style].traits).map((key) => OWNER[key] ?? key));
  return ORDER.filter((tab) => tab === "background" || owners.has(tab));
}

export const tabName = name;

/** The traits after choosing `value`, taking off whatever would hide it. */
function chosen(traits, key, value) {
  const next = { ...traits, [key]: value };
  for (const [cover, values] of COVERS[key] ?? []) {
    if (next[cover] && next[cover] !== "none" && (!values || values.includes(next[cover]))) next[cover] = "none";
  }
  return next;
}

const draw = (now, traits, size = 96) => createAvatar(now.style, { seed: now.seed, traits, size });

function section(now, key, pick) {
  const { traits, colours } = PARTS[now.style];
  const results = traits[key].map((value) => ({ value, traits: chosen(now.traits, key, value) }));
  for (const r of results) r.svg = draw(now, r.traits).svg;
  const idle = results.every((r) => r.svg === results[0].svg);
  const takesOff = Object.keys(now.traits).filter((k) => k !== key && results.some((r) => r.traits[k] !== now.traits[k]));
  const note = idle ? WHY[key] ?? "no visible change on this face" : takesOff.length ? `picking one takes off the ${takesOff.map((k) => (k === "wear" ? now.traits[k] : name(k))).join(" and ")}` : "";
  const dots = Boolean(colours[key]);
  const list = el("div", { className: dots ? "dots" : "tiles" }, ...results.map((r) => {
    const button = el("button", { type: "button", title: r.value });
    button.dataset.key = key;
    button.dataset.value = r.value;
    button.setAttribute("aria-pressed", now.traits[key] === r.value);
    button.setAttribute("aria-label", `${name(key)}: ${r.value}`);
    if (dots) button.style.background = colours[key][r.value];
    else {
      const svg = CLOSE_UP[key] ? r.svg.replace('viewBox="0 0 100 100"', `viewBox="${CLOSE_UP[key]}"`) : r.svg;
      button.innerHTML = `<span class="thumb-art">${svg}</span><span>${r.value}</span>`;
    }
    button.onclick = () => pick(key, r.value, r.traits);
    return button;
  }));
  const head = el("h3", {}, name(key), el("em", { textContent: now.traits[key] }), el("small", { textContent: note }));
  return el("section", { className: idle ? "idle" : "" }, head, list);
}

function backgrounds(now, pick) {
  const box = el("div", { id: "colours", className: "backdrop" });
  swatches(box, ["none", ...COLOURS], now.background, (value) => pick("background", value));
  return el("section", {}, el("h3", {}, "background", el("em", { textContent: now.background === "none" ? "transparent" : now.background })), box);
}

/** Everything in one tab: its colours first, then its shapes. */
export function panel(now, tab, pick) {
  if (tab === "background") return [backgrounds(now, pick)];
  const { traits, colours } = PARTS[now.style];
  return Object.keys(traits)
    .filter((key) => (OWNER[key] ?? key) === tab)
    .sort((a, b) => Boolean(colours[b]) - Boolean(colours[a]))
    .map((key) => section(now, key, pick));
}
