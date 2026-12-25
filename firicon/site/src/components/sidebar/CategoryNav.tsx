import { Icon } from "@/components/Icon";
import { CATEGORIES, type Category, FAMILIES, countIn } from "@/data/icons";

const CAT_ICON: Record<Category, string> = {
  All: "package", Interface: "home", Arrows: "arrow-up-right", Files: "folder", Users: "users",
  Finance: "pie-chart", Media: "play", Devices: "laptop", Commerce: "cart", Time: "clock", Travel: "plane",
  Health: "activity", Editor: "bold", Security: "shield",
  Dev: "git-branch", Chat: "chats", Charts: "line-chart", Nature: "leaf",
};

function Row({ category, on, onChange }: { category: Category; on: boolean; onChange: (c: Category) => void }) {
  return (
    <button type="button" onClick={() => onChange(category)} aria-pressed={on}
      className={`group flex h-[34px] w-full shrink-0 items-center gap-2.5 rounded-xl px-2.5 text-left text-[14px] lowercase transition-colors duration-250 ${on ? "bg-card text-ink shadow-[0_1px_2px_rgb(17_18_20/0.08)]" : "text-muted hover:bg-card/60 hover:text-ink"}`}>
      <Icon name={CAT_ICON[category]} size={20}
        className={`transition-[color,scale] duration-350 ease-spring group-hover:scale-114 ${on ? "text-accent" : "group-hover:text-accent"}`} />
      <span className="flex-1">{category}</span>
      <span className="font-mono text-[12px] text-muted">{countIn(category)}</span>
    </button>
  );
}

/** Every category under the name of its family. `cat` is null while a whole family is on the board. */
export function CategoryNav({ cat, onChange }: { cat: Category | null; onChange: (c: Category) => void }) {
  const row = (c: Category) => <Row key={c} category={c} on={cat === c} onChange={onChange} />;
  return (
    <nav className="flex min-h-[220px] flex-col overflow-hidden rounded-2xl bg-panel p-1 max-lg:hidden" aria-label="Categories">
      <div className="mb-1 flex h-10 shrink-0 items-center gap-2.5 rounded-xl bg-card px-3 text-[14px]">
        <Icon name="grid" size={18} className="text-accent" />
        <span className="flex-1">categories</span>
        <span className="font-mono text-[12px] text-muted">{CATEGORIES.length - 1}</span>
      </div>
      <div className="flex min-h-0 flex-col gap-0.5 overflow-y-auto [scrollbar-width:thin]">
        {row("All")}
        {Object.entries(FAMILIES).map(([family, categories]) => (
          <div key={family} className="contents">
            <h3 className="mt-3 mb-0.5 shrink-0 px-2.5 text-[11px] leading-[1.4] font-semibold tracking-[0.02em] text-muted">{family}</h3>
            {categories.map(row)}
          </div>
        ))}
      </div>
    </nav>
  );
}
