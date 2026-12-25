import { useCallback, useMemo, useState } from "react";
import { type Category, FAMILIES, type Family, NAMES, categoryOf, matches, rank } from "@/data/icons";
import { toTerm } from "@/lib/search";
import { shuffled } from "@/lib/shuffle";

/** Which icons are on the board: what was searched, the family or category chosen, and the order they are dealt in. */
export function useList() {
  const [q, setQ] = useState("");
  const [{ family, category }, setScope] = useState<{ family: Family; category: Category }>({ family: "all", category: "All" });
  const [round, setRound] = useState(0);

  const inScope = useCallback((name: string) => {
    const own = categoryOf(name);
    return category !== "All" ? own === category : family === "all" || FAMILIES[family].includes(own);
  }, [family, category]);

  const list = useMemo(() => {
    const term = toTerm(q);
    const found = NAMES.filter((name) => inScope(name) && matches(name, term));
    return term ? rank(found, term) : shuffled(found, round); // the best match comes first, whatever the order
  }, [q, inScope, round]);

  return {
    q, setQ, list, inScope, category, family,
    /** What the board is narrowed to, in words; empty when it is everything. */
    scope: category !== "All" ? category.toLowerCase() : family === "all" ? "" : family,
    key: `${family}|${category}|${round}`,
    // a family lets go of the category, and a category of the family
    setFamily: useCallback((next: Family) => setScope({ family: next, category: "All" }), []),
    setCategory: useCallback((next: Category) => setScope({ family: "all", category: next }), []),
    shuffle: useCallback(() => setRound((n) => n + 1), []),
  };
}
