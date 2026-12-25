import { mountChart } from "./index.js";

/** <div use:chart={{ type: "bar", data }} />: works in Svelte 3, 4 and 5, with nothing to compile. */
export function chart(node, { type = "bar", ...options }) {
  const live = mountChart(node, type, options);
  return {
    update({ type = "bar", ...next }) {
      live.set(next, type);
    },
    destroy: live.destroy,
  };
}
