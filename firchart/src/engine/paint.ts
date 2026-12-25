/* Fills that are more than a colour: hatched tracks and areas that fade out. */
import { escape } from "../safe.js";
import type { Mark } from "../types.js";

export interface Paint {
  id: string;
  markup: string;
}

export function paintFor(m: Mark, uid: string): Paint | undefined {
  const kind = m.kind === "rect" && m.hatch ? "h" : m.kind === "area" && m.fade ? "f" : "";
  if (!kind || !("fill" in m)) return undefined;
  const colour = escape(m.fill);
  const id = `${uid}${kind}-${m.fill.replace(/[^\w]+/g, "_")}`;
  const markup = kind === "h"
    ? `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.5" height="6" fill="${colour}"/></pattern>`
    : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${colour}" stop-opacity="1"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></linearGradient>`;
  return { id, markup };
}

/** Everything the marks refer to, each once. */
export function defs(marks: Mark[], uid: string): string {
  return [...new Set(marks.flatMap((m) => paintFor(m, uid)?.markup ?? []))].join("");
}

/** A short stable name for a drawing, so the server and the browser write the same ids. */
export function uidOf(marks: Mark[]): string {
  let h = 0x811c9dc5;
  for (const c of JSON.stringify(marks)) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
  return `fc${(h >>> 0).toString(36)}`;
}
