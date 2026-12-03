import { Icon } from "@/components/Icon";
import { Heading, IconTiles, type IconActions, chip } from "@/components/search/parts";
import { POPULAR } from "@/components/search/popular";
import { type Category, countIn } from "@/data/icons";

type Props = IconActions & { recent: string[]; onClear: () => void; onType: (word: string) => void; onBrowse: (category: Category) => void };

/** Before anything is typed: recent icons, popular words and a few categories. */
export function SearchStart({ recent, onClear, onType, onBrowse, ...actions }: Props) {
  return (
      <div className="grid gap-4 p-2">
        {recent.length > 0 && (
          <div>
            <div className="flex items-start justify-between">
              <Heading>recent</Heading>
              <button type="button" onClick={onClear} className="text-[12px] text-muted hover:text-ink">clear</button>
            </div>
            <IconTiles names={recent} {...actions} />
          </div>
        )}
        <div>
          <Heading>popular searches</Heading>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR.map((p) => (
              <button key={p.word} type="button" onClick={() => onType(p.word)} className={chip}>
                <span className="text-accent"><Icon name={p.icon} size={16} /></span>
                {p.word}
              </button>
            ))}
          </div>
        </div>
        <div>
          <Heading>browse a category</Heading>
          <div className="flex flex-wrap gap-1.5">
            {(["Arrows", "Files", "Media", "Devices", "Finance", "Travel"] as Category[]).map((c) => (
              <button key={c} type="button" onClick={() => onBrowse(c)} className={chip}>
                {c} <span className="font-mono text-[11px] text-muted tabular-nums">{countIn(c)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
  );
}
