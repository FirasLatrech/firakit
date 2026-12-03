import { IconTiles, type IconActions, chip } from "@/components/search/parts";
import { POPULAR } from "@/components/search/popular";
import { suggest } from "@/lib/search";

/** No results: what was probably meant, or a few words that do find something. */
export function SearchMiss({ q, term, onType, ...actions }: IconActions & { q: string; term: string; onType: (word: string) => void }) {
  const guess = suggest(term);
  return (
      <div className="px-3 py-3" aria-live="polite">
        <p className="text-[14px]">no icon matches “{q.trim()}”</p>
        {guess ? (
          <>
            <p className="mt-1 mb-3 text-[13px] text-muted">
              did you mean{" "}
              <button type="button" onClick={() => onType(guess.word)} className="text-accent underline-offset-4 hover:underline">{guess.word}</button>?
            </p>
            <IconTiles names={guess.names} {...actions} />
          </>
        ) : (
          <>
            <p className="mt-1 mb-3 text-[13px] text-muted">Try one of these instead.</p>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR.slice(0, 5).map((p) => <button key={p.word} type="button" onClick={() => onType(p.word)} className={chip}>{p.word}</button>)}
            </div>
          </>
        )}
      </div>
  );
}
