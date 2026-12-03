import { Icon } from "@/components/Icon";
import { type IconActions, Key, Match, chip } from "@/components/search/parts";
import { type Category, categoryOf, countIn } from "@/data/icons";

type Props = IconActions & {
  term: string; categories: Category[]; shown: string[]; total: number; active: number;
  onMove: (index: number) => void; onCopy: (name: string) => void; onBrowse: (category: Category) => void;
};

/** Matching categories and the first few icons, with a highlight that glides to the active row. */
export function SearchResults({ term, categories: cats, shown, total, active, paint, tone, onPick, onMove, onCopy, onBrowse }: Props) {
  return (
    <>
      {cats.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-1 pt-1 pb-2">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => onBrowse(c)} className={chip}>
              browse {c} <span className="font-mono text-[11px] text-muted tabular-nums">{countIn(c)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="relative">
        {shown.length > 0 && (
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-12 rounded-2xl bg-page transition-transform duration-200 ease-out-soft"
            style={{ transform: `translateY(${active * 100}%)` }} />
        )}
        <ul id="search-list" role="listbox" aria-label="Matching icons">
          {shown.map((n, i) => (
            <li key={n} id={`opt-${n}`} role="option" aria-selected={i === active} className="relative h-12" onMouseMove={() => i !== active && onMove(i)}>
              <button type="button" onClick={() => onPick(n)} className="flex size-full items-center gap-3 rounded-2xl pr-24 pl-2 text-left">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tile" style={{ color: paint(n) }}>
                  <Icon name={n} size={22} opacity={tone} className={`transition-transform duration-200 ease-spring ${i === active ? "scale-110" : ""}`} />
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-muted"><Match name={n} term={term} /></span>
                <span className="text-[12px] text-muted lowercase max-sm:hidden">{categoryOf(n)}</span>
              </button>
              <button type="button" onClick={() => onCopy(n)} aria-label={`Copy ${n} as SVG`}
                className={`absolute top-2 right-2 flex h-8 items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 text-[12px] text-ink hover:bg-page ${i === active ? "" : "invisible"}`}>
                <Icon name="copy" size={14} />
                copy svg
              </button>
            </li>
          ))}
        </ul>
      </div>

      {shown.length > 0 && (
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-line px-2 pt-2 pb-0.5 text-[12px] text-muted">
          <span className="tabular-nums">{total > shown.length ? `${total - shown.length} more in the grid below` : "all matches shown"}</span>
          <span className="flex items-center gap-3 max-sm:hidden">
            <span className="flex items-center gap-1"><Key><Icon name="arrow-up" size={12} /></Key><Key><Icon name="arrow-down" size={12} /></Key> move</span>
            <span className="flex items-center gap-1"><Key><Icon name="corner-down-left" size={12} /></Key> open</span>
            <span className="flex items-center gap-1"><Key>⌘<Icon name="corner-down-left" size={12} /></Key> copy</span>
          </span>
        </div>
      )}
    </>
  );
}
