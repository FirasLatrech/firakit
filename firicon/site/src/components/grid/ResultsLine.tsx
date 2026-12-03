import type { Category } from "@/data/icons";

/** How many icons the search found, easing in above the grid. */
export function ResultsLine({ q, count, category }: { q: string; count: number; category: Category }) {
  return (
    <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out-soft ${q ? "mb-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
      <p className="overflow-hidden text-[14px] text-muted" aria-live="polite">
        <span className="text-ink">{count}</span> {count === 1 ? "icon" : "icons"} for “{q}”{category !== "All" && <> in {category.toLowerCase()}</>}
      </p>
    </div>
  );
}
