"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IconModal } from "@/components/dialog/IconModal";
import { CategoryTabs } from "@/components/grid/CategoryTabs";
import { EmptyState } from "@/components/grid/EmptyState";
import { IconGrid } from "@/components/grid/IconGrid";
import { ResultsLine } from "@/components/grid/ResultsLine";
import { ScrollHint } from "@/components/grid/ScrollHint";
import { Toast } from "@/components/grid/Toast";
import { Header } from "@/components/header/Header";
import { SearchBox } from "@/components/search/SearchBox";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { type Category, NAMES, categoryOf, matches, rank, sized } from "@/data/icons";
import { SIZES, TONE } from "@/lib/options";
import { MIX, paintFor } from "@/lib/palette";
import { toTerm } from "@/lib/search";
import { useColour } from "@/lib/useColour";
import { useCopy } from "@/lib/useCopy";
import { useHashIcon } from "@/lib/useHashIcon";
import { useShortcuts } from "@/lib/useShortcuts";

export function Browser() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [sizeIndex, setSizeIndex] = useState(3);
  const [tone, setTone] = useState(TONE.usual);
  const [open, show] = useHashIcon();
  const { picked, grid, pick, preview } = useColour();
  const { toast, flash, say, copy } = useCopy();
  const search = useRef<HTMLInputElement>(null);
  const lastTile = useRef<HTMLElement | null>(null);
  const size = SIZES[sizeIndex];

  const list = useMemo(() => {
    const term = toTerm(q);
    const found = NAMES.filter((n) => (category === "All" || categoryOf(n) === category) && matches(n, term));
    return term ? rank(found, term) : found;
  }, [q, category]);

  // a quick copy keeps currentColor, so the icon follows the text around it
  const copySvg = useCallback((name: string) => copy(name, sized(name, size, tone)), [copy, size, tone]);
  const openFrom = useCallback((name: string, from: HTMLElement) => { lastTile.current = from; show(name); }, [show]);
  const close = useCallback(() => {
    const from = lastTile.current;
    lastTile.current = null;
    show(null);
    // back to the tile it came from; from the search or a link, to that icon's tile, or else the grid
    requestAnimationFrame(() => (from ?? document.querySelector<HTMLElement>(`[aria-label="Open ${open}"]`) ?? grid.current)?.focus({ preventScroll: true }));
  }, [show, open, grid]);

  // the icons the dialog steps through: the visible list, or all icons if the open one is filtered out
  const ring = open && list.includes(open) ? list : NAMES;
  const step = useCallback((by: number) => {
    if (open) show(ring[(ring.indexOf(open) + by + ring.length) % ring.length]);
  }, [open, ring, show]);
  useShortcuts({ open: open !== null, search, onStep: step, onClose: close });

  // a new category starts at the top of the grid (not the first render: a reload keeps its place)
  const shownCategory = useRef(category);
  useEffect(() => {
    if (shownCategory.current === category) return;
    shownCategory.current = category;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  }, [category]);

  return (
    <div className="min-h-svh">
      <Header>
        <SearchBox q={q} setQ={setQ} inputRef={search} paint={(n) => paintFor(picked, n)} tone={tone}
          onCopy={copySvg} onCategory={setCategory} onPick={(n) => { lastTile.current = null; show(n); }} />
      </Header>

      {/* beside the sidebar: 72 header + 12 + sidebar (100svh - 96) + 12 is exactly the window, so a short list never scrolls */}
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 pt-3 pb-16 sm:px-6 lg:grid-cols-[264px_minmax(0,1fr)] lg:pb-3">
        <Sidebar sizeIndex={sizeIndex} onSize={setSizeIndex} picked={picked} onPick={pick} onPreview={preview}
          tone={tone} onTone={setTone} category={category} onCategory={setCategory} />

        <main ref={grid} tabIndex={-1} className="min-w-0 transition-colors duration-200 focus:outline-none" aria-labelledby="grid-h"
          style={{ color: picked === MIX ? "var(--color-icon)" : paintFor(picked, "") }}>
          <CategoryTabs category={category} onChange={setCategory} />
          <h1 id="grid-h" className="sr-only">{category === "All" ? "All icons" : `${category} icons`}</h1>
          <ResultsLine q={q} count={list.length} category={category} />
          {list.length > 0 ? (
            <IconGrid list={list} listKey={`${category}|${q}`} category={category} size={size} tone={tone}
              picked={picked} flash={flash} onOpen={openFrom} onCopy={copySvg} />
          ) : (
            <EmptyState q={q} category={category} onSearch={setQ} onEverywhere={() => setCategory("All")}
              onReset={() => { setQ(""); setCategory("All"); }} />
          )}
          <ScrollHint />
        </main>
      </div>

      {open && (
        <IconModal name={open} size={size} tone={tone} colour={picked} onClose={close} onDone={say}
          onPrev={() => step(-1)} onNext={() => step(1)} pos={[ring.indexOf(open) + 1, ring.length]} />
      )}
      {toast && <Toast key={toast.id} text={toast.text} />}
    </div>
  );
}
