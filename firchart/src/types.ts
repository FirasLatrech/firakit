/** What a chart accepts as data: plain numbers, `{ name: number }`, or rows such as `{ month: "Jan", sales: 12 }`. */
export type ChartData = readonly (number | null)[] | Record<string, number | null> | readonly object[];

export interface ChartOptions {
  data: ChartData;
  /** The column along the bottom. Default: the first one that is not a number. */
  x?: string;
  /** The column or columns to draw. Default: every other column of numbers. */
  y?: string | readonly string[];
  /** scatter: the column that sets how big a dot is. */
  size?: string;
  /** scatter: the column that sets a dot's colour. */
  group?: string;
  /** Pixels. Default 600 by 300. */
  width?: number;
  height?: number;
  /** Drawn above the chart, and read out by screen readers. */
  title?: string;
  /** Read out by screen readers. Default: a sentence written from the data. */
  summary?: string;
  /** One colour, or one for each series. */
  colors?: string | readonly string[];
  /** The colour of text and grid lines. Default "currentColor": the colour of the text around the chart. */
  ink?: string;
  font?: string;
  /** line and area: how points are joined. Default "smooth", which never passes above or below the data. */
  curve?: "smooth" | "straight" | "step";
  /** area and bar: put series on top of each other. */
  stacked?: boolean;
  /** bar: places to bring forward, by name. The others turn pale. */
  highlight?: string | readonly string[];
  /** bar: hatch the room each bar has not filled. */
  track?: boolean;
  /** bar: the colour of values below zero. */
  negative?: string;
  /** bar: corner radius. Default 5; a large number makes pills. */
  radius?: number;
  /** bar, progress, split, ring: how thick, in pixels, at most. */
  thickness?: number;
  /** line, area, bar: pins a small label to one place, such as `{ at: "Thu", text: "Peak" }`. */
  marker?: { at: string | number; text?: string };
  /** line, area, bar: a dashed line across the chart, such as `{ value: 50, label: "Goal" }`. */
  goal?: { value: number; label?: string };
  /** line, area, bar, radar: series not to draw, by name. */
  hidden?: readonly string[];
  /** A legend that will be clicked: it is shown in place of names at the ends of lines. */
  toggle?: boolean;
  /** combo: the series drawn as lines over the bars. Default: the last one. */
  lines?: string | readonly string[];
  /** histogram: about how many bins. Default: worked out from the data. */
  bins?: number;
  /** donut and ring: what is written in the middle, and under it. */
  center?: string;
  centerLabel?: string;
  /** The colour behind the chart, for the inside of hollow dots. Default white. */
  paper?: string;
  /** The colour of the marker's pill. */
  callout?: string;
  /** Text written on top of each colour. Default: white or dark, whichever reads better. */
  onColors?: string | readonly string[];
  /** bar: lay the bars on their side, which suits long names. */
  horizontal?: boolean;
  /** Write each value next to its mark. */
  labels?: boolean;
  /** Default: shown when there is more than one series. */
  legend?: boolean;
  /** false leaves only the drawing, for a small chart inside text or a table. */
  axes?: boolean;
  /** Fix the ends of the value axis. For a ring, `max` is a full circle (default 100). */
  min?: number;
  max?: number;
  /** donut: the size of the hole, 0 (a pie) to 0.9. Default 0.64. */
  hole?: number;
  /** Put before and after every value, such as "$" or "%". */
  prefix?: string;
  suffix?: string;
  /** Writes a value yourself, in place of `prefix`, `suffix` and `locale`. */
  format?: (value: number) => string;
  /** For numbers and dates. Default "en". */
  locale?: string;
}

interface Base {
  /** Marks with the same key are the same thing: between two drawings one moves into the other. */
  key: string;
  opacity?: number;
  /** Where a new mark starts from. Without it a new mark fades in. */
  from?: Record<string, number | number[]>;
  /** 0 to 1: later marks start a little later. */
  order?: number;
  /** Which of the scene's points this mark belongs to. The others step back while one is focused. */
  item?: number;
}
export type Rect = Base & { kind: "rect"; x: number; y: number; w: number; h: number; /** Corners from the top left, clockwise. */ r: number[]; fill: string; /** Diagonal lines of `fill` instead of a solid. */ hatch?: boolean };
export type Line = Base & { kind: "line"; xs: number[]; ys: number[]; stroke: string; width: number; curve?: ChartOptions["curve"]; close?: boolean; /** 0 to 1: how much of the line is drawn. */ upto?: number; dash?: number };
export type Area = Base & { kind: "area"; xs: number[]; ys: number[]; base: number[]; fill: string; curve?: ChartOptions["curve"]; /** Fades out towards the bottom. */ fade?: boolean };
export type Slice = Base & { kind: "slice"; x: number; y: number; r0: number; r1: number; /** Angles in radians, clockwise from the top. */ a0: number; a1: number; gap: number; round: number; fill: string };
export type Dot = Base & { kind: "dot"; x: number; y: number; r: number; fill: string; stroke?: string; width?: number };
/** `y` is the middle of the text. */
export type Text = Base & { kind: "text"; x: number; y: number; text: string; size: number; fill: string; anchor?: "start" | "middle" | "end"; weight?: number };
export type Mark = Rect | Line | Area | Slice | Dot | Text;

/** What a pointer finds at one place in the chart. */
export interface Reading {
  title: string;
  rows: { name: string; value: string; color?: string }[];
  /** Drawn on top while this place is focused. */
  marks?: Mark[];
}

/** Where one series is written in the legend. */
export interface Key {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A finished drawing: only geometry, so it can become a string, live elements or an animation. */
export interface Scene {
  marks: Mark[];
  /** Places a pointer or the arrow keys can go to; a tooltip points here. */
  points: { x: number; y: number }[];
  read: (point: number) => Reading;
  /** How a pointer picks a point: by column, by row, the nearest one, or the mark under it. */
  pick: "x" | "y" | "near" | "mark";
  /** What the chart shows, in words, for the summary. Without it the summary lists the values of the table. */
  about?: string;
  /** The legend's entries, for charts whose series can be hidden. */
  legend?: Key[];
  /** For "near": how far away a point may be, in pixels. */
  reach?: number;
}

export interface Chart {
  /** Full SVG document string. */
  svg: string;
  /** `data:image/svg+xml,...`, for an <img src>. */
  toDataUri(): string;
  /** One or two sentences that say what the chart shows. */
  summary: string;
  scene: Scene;
}
