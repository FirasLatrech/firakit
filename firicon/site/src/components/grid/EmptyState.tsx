import { Icon } from "@/components/Icon";
import { type Category, categoryOf } from "@/data/icons";
import { find, suggest, toTerm } from "@/lib/search";

type Props = { q: string; category: Category; onSearch: (word: string) => void; onEverywhere: () => void; onReset: () => void };

/** Shown when nothing matches: matches elsewhere or the likely intended word, and a way back to everything. */
export function EmptyState({ q, category, onSearch, onEverywhere, onReset }: Props) {
  const term = toTerm(q);
  const here = (name: string) => category === "All" || categoryOf(name) === category;
  const elsewhere = category === "All" ? 0 : find(term).length;
  const word = elsewhere ? undefined : suggest(term)?.word;
  const guess = word && word !== term && find(word).some(here) ? word : undefined;
  return (
    <div className="grid place-items-center rounded-3xl bg-panel px-6 py-20 text-center text-ink">
      <span className="grid size-16 place-items-center rounded-2xl bg-card text-muted"><Icon name="search" size={28} /></span>
      <p className="mt-4 font-display text-[18px]">no icon called “{q}”{elsewhere > 0 && <> in {category.toLowerCase()}</>}</p>
      <p className="mt-1 text-[14px] text-muted">
        {elsewhere ? <><button type="button" onClick={onEverywhere} className="text-accent underline-offset-4 hover:underline">{elsewhere} in other categories</button></> : guess ? <>Did you mean <button type="button" onClick={() => onSearch(guess)} className="text-accent underline-offset-4 hover:underline">{guess}</button>?</> : "Try a shorter word, like “arrow”, “cloud” or “user”."}
      </p>
      <button type="button" onClick={onReset}
        className="mt-5 h-10 rounded-full bg-card px-5 text-[14px] text-ink shadow-[0_1px_2px_rgb(17_18_20/0.08)] transition-transform active:scale-[0.97]">
        show all icons
      </button>
    </div>
  );
}
