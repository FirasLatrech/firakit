// The editor's React format: the install command and the code that draws this face with the firavatar package.
import { PARTS } from "../dist/index.js";

export const INSTALL = "npm install firavatar";

// JSX decodes entities and has no escapes inside quotes, so an unusual value goes in braces.
const attr = (key, value) => (/["\\&\n]/.test(value) ? `${key}={${JSON.stringify(value)}}` : `${key}="${value}"`);

/** The <Avatar> tag for what is in the editor. Only what differs from the seed's own face is written. */
export function tagFor({ style, seed, traits, background }) {
  const own = PARTS[style].pick(seed);
  const changed = Object.entries(traits).filter(([key, value]) => own[key] !== value);
  const props = [
    attr("seed", seed),
    style !== "ink" && attr("variant", style),
    "size={96}",
    background !== "none" && attr("background", background),
    changed.length && `traits={{ ${changed.map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join(", ")} }}`,
  ].filter(Boolean);
  return `<Avatar ${props.join(" ")} />`;
}

const IMPORT = 'import { Avatar } from "firavatar/react";';

/** What the editor shows: the two lines that matter. */
export const previewFor = (now) => `${IMPORT}\n${tagFor(now)}`;

/** What copy and download give: a whole file. */
export const codeFor = (now) => `${IMPORT}\n\nexport function Example() {\n  return ${tagFor(now)};\n}\n`;
