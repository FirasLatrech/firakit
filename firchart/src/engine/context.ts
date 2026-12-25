/* What every chart gets: checked options, and the few helpers all of them need. */
import { checkColour, checkNumber, checkSize } from "../safe.js";
import type { ChartOptions, Dot, Text } from "../types.js";
import { type Numbers, numbers } from "./numbers.js";
import { PALETTE, colourAt, textOn } from "./palette.js";

export const FONT = 12;

export interface Context extends Omit<ChartOptions, "colors" | "onColors"> {
  width: number;
  height: number;
  ink: string;
  locale: string;
  numbers: Numbers;
  paper: string;
  callout: string;
  /** The text colour on top of a series. */
  on: (series: number) => string;
  colour: (series: number) => string;
  /** Text in the ink colour; `y` is its middle. Quiet unless asked otherwise. */
  text: (key: string, x: number, y: number, text: string, more?: Partial<Text>) => Text;
}

export function context(o: ChartOptions): Context {
  const colours = o.colors === undefined ? PALETTE : [o.colors].flat().map((c) => checkColour("colors", c));
  const ink = o.ink === undefined ? "currentColor" : checkColour("ink", o.ink);
  const palette = colours.length ? colours : PALETTE;
  const on = o.onColors === undefined ? undefined : [o.onColors].flat().map((c) => checkColour("onColors", c));
  return {
    ...o,
    paper: o.paper === undefined ? "#ffffff" : checkColour("paper", o.paper),
    callout: o.callout === undefined ? "#0e1a3a" : checkColour("callout", o.callout),
    negative: o.negative === undefined ? undefined : checkColour("negative", o.negative),
    on: (i) => (on?.length ? colourAt(on, i) : textOn(colourAt(palette, i))),
    width: checkSize("width", o.width ?? 600),
    height: checkSize("height", o.height ?? 300),
    min: checkNumber("min", o.min),
    max: checkNumber("max", o.max),
    ink,
    locale: o.locale ?? "en",
    numbers: numbers(o),
    colour: (i) => colourAt(palette, i),
    text: (key, x, y, text, more) => ({ kind: "text", key, x, y, text, size: FONT, fill: ink, opacity: 0.65, ...more }),
  };
}

/** A hollow point on a line: the paper shows through the middle. */
export const point = (c: Context, key: string, x: number, y: number, colour: string, more: Partial<Dot> = {}): Dot =>
  ({ kind: "dot", key, x, y, r: 4, fill: c.paper, stroke: colour, width: 2.25, ...more });
