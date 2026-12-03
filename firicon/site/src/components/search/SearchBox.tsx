"use client";

import { useMemo, useRef, useState } from "react";
import { SearchField } from "@/components/search/SearchField";
import { SearchMiss } from "@/components/search/SearchMiss";
import { SearchResults } from "@/components/search/SearchResults";
import { SearchStart } from "@/components/search/SearchStart";
import { type Category, hasIcon } from "@/data/icons";
import { categoriesFor, find, suggest, toTerm } from "@/lib/search";
import { recentIcons } from "@/lib/stored";
import { useOutsideAndOpen } from "@/lib/useOutsideAndOpen";

const SHOWN = 6;

type Props = {
  q: string; setQ: (q: string) => void; inputRef: React.RefObject<HTMLInputElement | null>;
  onPick: (name: string) => void; onCopy: (name: string) => void; onCategory: (c: Category) => void;
  paint: (name: string) => string; tone: number;
};

export function SearchBox({ q, setQ, inputRef, onPick, onCopy, onCategory, paint, tone }: Props) {
  const [focused, setFocused] = useState(false);
  const term = toTerm(q);
  const [cursor, setCursor] = useState({ term: "", i: 0 }); // a new term starts at the first row
  const box = useRef<HTMLDivElement>(null);
  const stored = recentIcons.useItems();
  const recent = useMemo(() => stored.filter(hasIcon), [stored]);

  const results = useMemo(() => find(term), [term]);
  const shown = results.slice(0, SHOWN);
  const active = cursor.term === term ? Math.min(cursor.i, Math.max(shown.length - 1, 0)) : 0;
  const move = (i: number) => setCursor({ term, i });
  useOutsideAndOpen(box, inputRef, () => setFocused(false));

  function close() { setFocused(false); inputRef.current?.blur(); }
  function pick(name: string) { recentIcons.add(name); close(); onPick(name); }
  function type(word: string) { setQ(word); inputRef.current?.focus(); }
  function browse(c: Category) { setQ(""); close(); onCategory(c); }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") { e.stopPropagation(); if (q) setQ(""); else close(); return; }
    if (!focused) setFocused(true);
    if (e.key === "ArrowDown" && shown.length) { e.preventDefault(); move((active + 1) % shown.length); }
    else if (e.key === "ArrowUp" && shown.length) { e.preventDefault(); move((active - 1 + shown.length) % shown.length); }
    else if (e.key === "Enter" && shown[active]) {
      e.preventDefault();
      if (e.metaKey || e.ctrlKey) onCopy(shown[active]);
      else pick(shown[active]);
    } else if (e.key === "Enter" && !shown.length) {
      const guess = suggest(term);
      if (guess) { e.preventDefault(); setQ(guess.word); }
    }
  }

  const actions = { paint, tone, onPick: pick };
  // from md up the wrapper is static, so the dropdown spans the whole bar, GitHub button included
  return (
    <div ref={box} className="relative z-10 min-w-0 flex-1 md:static"
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
      <SearchField q={q} count={results.length} focused={focused} inputRef={inputRef} onKeyDown={onKey}
        activeId={shown[active] ? `opt-${shown[active]}` : undefined}
        onChange={setQ} onOpen={() => setFocused(true)} onClear={() => type("")} />
      {/* stays mounted, so it can ease out as well as in */}
      <div data-open={focused || undefined}
        className="invisible absolute inset-x-0 top-[calc(100%+8px)] z-10 max-h-[calc(100dvh-96px)] origin-top -translate-y-1.5 scale-[0.985] overflow-y-auto overscroll-contain rounded-3xl bg-card p-2 text-ink opacity-0 shadow-[0_0_0_1px_var(--color-line),0_24px_50px_-16px_rgb(0_0_0/0.35)] transition-[opacity,transform,visibility] duration-200 ease-out-soft data-open:visible data-open:translate-y-0 data-open:scale-100 data-open:opacity-100 max-sm:fixed max-sm:inset-x-3 max-sm:top-[68px]">
        {term && shown.length > 0 && (
          <SearchResults {...actions} term={term} categories={categoriesFor(term)} shown={shown} total={results.length}
            active={active} onMove={move} onCopy={onCopy} onBrowse={browse} />
        )}
        {term && !shown.length && <SearchMiss {...actions} q={q} term={term} onType={type} />}
        {!term && <SearchStart {...actions} recent={recent} onType={type} onBrowse={browse}
          onClear={() => { recentIcons.clear(); inputRef.current?.focus(); }} />}
      </div>
    </div>
  );
}
