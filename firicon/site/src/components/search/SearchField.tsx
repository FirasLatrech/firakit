import { Icon } from "@/components/Icon";
import { Key } from "@/components/search/parts";
import { NAMES } from "@/data/icons";

type Props = {
  q: string; count: number; focused: boolean; activeId?: string; inputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void; onOpen: () => void; onClear: () => void; onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
};

/** The search pill itself. */
export function SearchField({ q, count, focused, activeId, inputRef, onChange, onOpen, onClear, onKeyDown }: Props) {
  return (
    <label
      className={`relative z-20 flex h-10 items-center gap-2.5 rounded-full px-3 md:h-11 md:px-4 transition-[background-color,box-shadow,color] duration-300 ease-out-soft ${
        focused
          ? "bg-card text-ink shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-accent)_45%,transparent),0_0_0_5px_color-mix(in_oklab,var(--color-accent)_12%,transparent),0_10px_30px_-12px_rgb(17_18_20/0.25)]"
          : "bg-tile text-muted hover:bg-tile-hover"
      }`}
    >
      <Icon name="search" size={18} className={`transition-[color,transform] duration-300 ease-spring max-[479px]:hidden ${focused ? "scale-110 text-accent" : ""}`} />
      <span className="sr-only">Search icons</span>
      <input
        ref={inputRef}
        value={q}
        onChange={(e) => { onChange(e.target.value); onOpen(); }}
        onFocus={onOpen}
        onClick={onOpen}
        onKeyDown={onKeyDown}
        placeholder={`search ${NAMES.length} icons`}
        className="search-input h-full min-w-0 flex-1 bg-transparent text-[14px] text-ellipsis md:text-[15px] text-ink placeholder:text-muted"
        autoComplete="off"
        spellCheck={false}
        role="combobox"
        aria-expanded={focused}
        aria-controls="search-list"
        aria-activedescendant={activeId}
      />
      {q ? (
        <span className="flex items-center gap-2">
          <span className="font-mono text-[12px] text-muted tabular-nums">{count}</span>
          <button type="button" onClick={onClear} aria-label="Clear search"
            className="grid size-6 place-items-center rounded-full bg-muted/20 text-ink/70 transition-[background-color,transform] duration-200 hover:bg-muted/30 active:scale-90">
            <Icon name="x" size={14} />
          </button>
        </span>
      ) : (
        <span className="hidden items-center gap-1 md:flex" aria-hidden="true">
          {focused ? <Key>esc</Key> : <><Key>⌘K</Key><Key>/</Key></>}
        </span>
      )}
    </label>
  );
}
