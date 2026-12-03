/** What each word asks for: per trait, the values that would satisfy it. A style uses the traits it has. */
const hair = (...v) => ({ hair: v });
const mouth = (...v) => ({ mouth: v });
const eyes = (...v) => ({ eyes: v });

export const MEANINGS = {
  glasses: { glasses: ["round", "square"], wear: ["specs"] },
  sunglasses: { glasses: ["shades"], wear: ["shades", "darks"] }, shades: { glasses: ["shades"], wear: ["shades", "darks"] },
  beard: { beard: ["full", "goatee"], wear: ["beard"] }, moustache: { beard: ["moustache"] }, mustache: { beard: ["moustache"] },
  hat: { hat: ["bucket", "beanie", "cap"], gear: ["cap", "beanie"], wear: ["cap", "bucket"] },
  helmet: { gear: ["racer", "moto", "astronaut"] }, space: { gear: ["astronaut"] },
  earrings: { extra: ["earrings"], wear: ["earrings"] }, freckles: { extra: ["freckles"], freckles: ["yes"] },
  curly: hair("curly", "afro", "cloud", "ringlets", "curls", "mop"), afro: hair("afro", "cloud"),
  long: hair("long", "swoop", "waves", "blunt", "wavy", "flare", "bob"), short: hair("crop", "part", "buzz", "bowl", "mop", "sweep", "curtains"),
  bald: hair("bald", "sides", "tufts"), spiky: hair("messy", "spikes", "spiky", "crown"), wavy: hair("waves", "wavy", "ringlets"),
  ponytail: hair("ponytail", "pony"), pigtails: hair("pigtails", "tails", "puffs"), braids: hair("braids", "braid"),
  bun: hair("buns", "topknot", "bun", "topbun"), buns: hair("buns", "topknot", "bun", "topbun"),
  dreads: hair("locs"), hijab: hair("headscarf"),
  happy: mouth("smile", "grin", "laugh", "teeth", "shout"), smiling: mouth("smile", "grin"), smile: mouth("smile"),
  laughing: mouth("laugh", "shout", "grin", "open"), sad: mouth("frown", "flat"), surprised: mouth("oh"), serious: mouth("flat"),
  angry: { brows: ["cross"], mouth: ["frown", "flat"] }, worried: { brows: ["worried"], mouth: ["wavy", "frown"] },
  sleepy: eyes("sleepy", "tired", "unsure", "closed"), tired: eyes("sleepy", "tired", "unsure"),
  crying: eyes("crying"), love: eyes("hearts"), winking: eyes("wink"),
  old: { extra: ["wrinkles"], tone: ["white"] },
};

/** Colour words, with the palette names that count as that colour, best first. */
export const COLOUR_WORDS = {
  black: ["black", "ink", "navy"], dark: ["black", "ink", "navy"], blond: ["blond", "yellow"], blonde: ["blond", "yellow"],
  yellow: ["yellow", "blond", "gold"], red: ["red", "coral", "ginger"], ginger: ["ginger", "coral", "red"], orange: ["orange", "coral", "ginger"],
  brown: ["brown", "wine"], white: ["white", "cream"], grey: ["white"], gray: ["white"], pink: ["pink"], purple: ["purple", "plum"],
  green: ["green", "teal", "sage", "lime"], blue: ["blue", "sky"], teal: ["teal", "sage"],
};

export const SKIN_WORDS = {
  dark: ["deep", "brown"], black: ["deep"], brown: ["brown", "deep"], tan: ["tan"], light: ["rose", "sand", "peach"],
  pale: ["rose", "sand"], fair: ["rose", "sand"], white: ["rose", "sand"], pink: ["rose"], peach: ["peach"],
};

export const BACKGROUND_WORDS = {
  white: "#ffffff", cream: "#fcecdb", yellow: "#ffe08a", orange: "#ffc6a1", red: "#ff8f80", pink: "#ffc2d4", purple: "#a78bfa",
  blue: "#5b9dff", green: "#4fd18b", teal: "#2fb7ac", grey: "#64748b", gray: "#64748b", black: "#1f2430", dark: "#1f2430",
  transparent: "none", no: "none",
};

/** Which colour trait a noun talks about. */
export const NOUNS = {
  hair: "tone", skin: "skin", background: "background", bg: "background",
  helmet: "colour", headgear: "colour", hat: "colour", cap: "colour", glasses: "trim", sunglasses: "trim", bow: "trim", headband: "trim", earrings: "trim",
};

export const FILLER = ["a", "an", "the", "with", "and", "has", "have", "wearing", "wears", "some", "make", "it", "him", "her", "them", "me", "give", "add", "please", "colour", "color", "coloured", "colored", "face", "person", "very", "is", "looks", "look"];
