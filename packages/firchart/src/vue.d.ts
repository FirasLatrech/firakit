import type { DefineComponent } from "vue";
import type { ChartData, LiveOptions, Reading } from "./index.js";

export interface ChartProps {
  /** Any of listCharts(). Default "bar". */
  type?: string;
  data: ChartData;
  /** Every other option. */
  options?: Omit<LiveOptions, "data" | "onSelect">;
  onSelect?: (reading: Reading, point: number) => void;
}

/** A live chart that fits its box, animates between data and answers the pointer and keyboard. */
export const Chart: DefineComponent<ChartProps>;
