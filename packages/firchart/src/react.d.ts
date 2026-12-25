import type { CSSProperties, ReactElement } from "react";
import type { LiveOptions } from "./index.js";

export interface ChartProps extends LiveOptions {
  /** Any of listCharts(). Default "bar". */
  type?: string;
  className?: string;
  style?: CSSProperties;
}

/** A live chart that fits its box, animates between data and answers the pointer and keyboard. */
export function Chart(props: ChartProps): ReactElement;
