import type { LiveOptions } from "./index.js";

export interface ChartParams extends LiveOptions {
  /** Any of listCharts(). Default "bar". */
  type?: string;
}

/** A Svelte action: <div use:chart={{ type: "bar", data }} />. In Svelte 5, {@attach} works through fromAction. */
export function chart(node: HTMLElement, params: ChartParams): {
  update(params: ChartParams): void;
  destroy(): void;
};
