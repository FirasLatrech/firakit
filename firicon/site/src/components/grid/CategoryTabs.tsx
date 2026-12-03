import { CATEGORIES, type Category, countIn } from "@/data/icons";

/** The category row shown above the grid on small screens, where there is no sidebar list. */
export function CategoryTabs({ category, onChange }: { category: Category; onChange: (category: Category) => void }) {
  return (
    <div className="no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 lg:hidden" role="tablist" aria-label="Categories">
      {CATEGORIES.map((c) => (
        <button key={c} type="button" role="tab" aria-selected={category === c} onClick={() => onChange(c)}
          className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[14px] lowercase transition-colors ${category === c ? "bg-card text-ink shadow-[0_1px_2px_rgb(17_18_20/0.08)]" : "bg-tile text-muted"}`}>
          {c === "All" ? "all" : c} <span className="font-mono text-[11px] opacity-70">{countIn(c)}</span>
        </button>
      ))}
    </div>
  );
}
