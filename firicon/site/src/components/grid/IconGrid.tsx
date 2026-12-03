import { IconTile } from "@/components/grid/IconTile";
import type { Category } from "@/data/icons";
import { BATCH, useBatches } from "@/lib/useBatches";

type Props = {
  list: string[]; listKey: string; category: Category; size: number; tone: number; picked: string | null; flash: string | null;
  onOpen: (name: string, from: HTMLElement) => void; onCopy: (name: string) => void;
};

/** The arrow keys move between tiles. */
function onGridKey(e: React.KeyboardEvent<HTMLUListElement>) {
  const cols = getComputedStyle(e.currentTarget).gridTemplateColumns.split(" ").length;
  const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols };
  if (!(e.key in steps) || e.metaKey || e.ctrlKey || e.altKey) return;
  const tiles = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-tile]")];
  const i = tiles.indexOf(document.activeElement as HTMLButtonElement);
  if (i < 0) return;
  e.preventDefault();
  tiles[Math.min(Math.max(i + steps[e.key], 0), tiles.length - 1)]?.focus();
}

export function IconGrid({ list, listKey, category, size, tone, picked, flash, onOpen, onCopy }: Props) {
  const { limit, sentinel } = useBatches(listKey);
  const column = Math.max(76, size + 44);
  return (
    <>
      <ul key={category} onKeyDown={onGridKey} className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${column}px, 1fr))` }}>
        {list.slice(0, limit).map((name, i) => (
          <IconTile key={name} name={name} order={i % BATCH} size={size} tone={tone} picked={picked}
            copied={flash === name} onOpen={onOpen} onCopy={onCopy} />
        ))}
      </ul>
      {limit < list.length && <div ref={sentinel} aria-hidden="true" className="h-px" />}
    </>
  );
}
