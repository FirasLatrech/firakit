"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconModal } from "@/components/dialog/IconModal";
import { EmptyState } from "@/components/grid/EmptyState";
import { IconGrid } from "@/components/grid/IconGrid";
import { Toast } from "@/components/grid/Toast";
import { Toolbar } from "@/components/grid/Toolbar";
import { Header } from "@/components/header/Header";
import { Maker } from "@/components/maker/Maker";
import { SearchBox } from "@/components/search/SearchBox";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { NAMES, sized } from "@/data/icons";
import { type Lang, codeOf } from "@/lib/code";
import { TONE } from "@/lib/options";
import { MIX, paintFor } from "@/lib/palette";
import { useColour } from "@/lib/useColour";
import { useCopy } from "@/lib/useCopy";
import { useHashIcon } from "@/lib/useHashIcon";
import { useList } from "@/lib/useList";
import { useShortcuts } from "@/lib/useShortcuts";

export function Browser() {
  const board = useList();
  const { q, setQ, list, scope } = board;
  const [size, setSize] = useState(32);
  const [tone, setTone] = useState(TONE.usual);
  const [format, setFormat] = useState<Lang>("svg");
  const [making, setMaking] = useState(false);
  const [open, show] = useHashIcon();
  const { picked, grid, pick, preview } = useColour();
  const { toast, flash, say, copy } = useCopy();
  const search = useRef<HTMLInputElement>(null);
  const lastTile = useRef<HTMLElement | null>(null);

  // a quick copy keeps currentColor, so the icon follows the text around it
  const copyIcon = useCallback((name: string, as: Lang) => (
    as === "svg" ? copy(name, sized(name, size, tone)) : copy(name, codeOf(name, as, { size, tone, colour: "currentColor" }, "package"), as)
  ), [copy, size, tone]);
  const copyTile = useCallback((name: string) => { copyIcon(name, format); }, [copyIcon, format]);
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

  // another category or order starts at the top of the board (not the first render: a reload keeps its place)
  const shownKey = useRef(board.key);
  useEffect(() => {
    if (shownKey.current === board.key) return;
    shownKey.current = board.key;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  }, [board.key]);

  return (
    <div className="min-h-svh">
      <Header onShuffle={board.shuffle}>
        <SearchBox q={q} setQ={setQ} inputRef={search} paint={(n) => paintFor(picked, n)} tone={tone}
          onCopy={(n) => copyIcon(n, "svg")} onCategory={board.setCategory} onPick={(n) => { lastTile.current = null; show(n); }} />
      </Header>

      <div className="mx-auto grid max-w-[1760px] grid-cols-[minmax(0,1fr)] gap-2.5 px-4 pt-3 pb-16 lg:px-6 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[264px_minmax(0,1fr)]">
        <Sidebar size={size} onSize={setSize} picked={picked} onPick={pick} onPreview={preview}
          tone={tone} onTone={setTone} category={board.category} everything={board.category !== "All" || board.family === "all"} onCategory={board.setCategory} />

        <main ref={grid} tabIndex={-1} className="min-w-0 focus:outline-none" aria-labelledby="grid-h">
          <h1 id="grid-h" className="sr-only">{scope ? `${scope} icons` : "All icons"}</h1>
          <Toolbar family={board.family} onFamily={board.setFamily} category={board.category} onCategory={board.setCategory}
            count={list.length} onMake={() => setMaking(true)} format={format} onFormat={setFormat} />
          <div className="transition-colors duration-200" style={{ color: picked === MIX ? "var(--color-icon)" : paintFor(picked, "") }}>
            {list.length > 0 ? (
              <IconGrid list={list} listKey={board.key} q={q} size={size} tone={tone} picked={picked} format={format} flash={flash}
                onOpen={openFrom} onCopy={copyTile} />
            ) : (
              <EmptyState q={q} scope={scope} inScope={board.inScope} onSearch={setQ} onEverywhere={() => board.setCategory("All")}
                onReset={() => { setQ(""); board.setCategory("All"); }} />
            )}
          </div>
        </main>
      </div>

      {making && <Maker onClose={() => setMaking(false)} onOpen={(n) => { lastTile.current = null; show(n); }} picked={picked} tone={tone} />}
      {open && (
        <IconModal name={open} size={size} tone={tone} colour={picked} format={format} onClose={close} onDone={say}
          onPrev={() => step(-1)} onNext={() => step(1)} pos={[ring.indexOf(open) + 1, ring.length]} />
      )}
      {toast && <Toast key={toast.id} text={toast.text} />}
    </div>
  );
}
