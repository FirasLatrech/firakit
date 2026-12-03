import { useCallback, useState } from "react";

export const BATCH = 120; // tiles added each time the end of the grid comes near

/** Only the tiles near the screen are in the page, so a theme or size change restyles hundreds of nodes, not thousands. */
export function useBatches(listKey: string) {
  const [more, setMore] = useState({ key: "", n: BATCH });
  const limit = more.key === listKey ? more.n : BATCH;
  const sentinel = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setMore({ key: listKey, n: limit + BATCH });
    }, { rootMargin: "800px" });
    seen.observe(el);
    return () => seen.disconnect();
  }, [listKey, limit]);
  return { limit, sentinel };
}
