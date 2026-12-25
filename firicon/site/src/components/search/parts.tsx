import { Icon } from "@/components/Icon";

/** The matched letters in a name, set in ink on a soft accent; the rest stays grey. */
export function Match({ name, term }: { name: string; term: string }) {
  const i = term ? name.indexOf(term) : -1;
  if (i < 0) return <>{name}</>;
  return (
    <>
      {name.slice(0, i)}
      <span className="rounded-[4px] bg-accent/12 text-ink">{name.slice(i, i + term.length)}</span>
      {name.slice(i + term.length)}
    </>
  );
}

export const Heading = ({ children }: { children: React.ReactNode }) => <p className="mb-2 text-[12px] text-muted">{children}</p>;
export const Key = ({ children }: { children: React.ReactNode }) => (
  <kbd className="inline-flex h-5 min-w-5 items-center justify-center gap-0.5 rounded-md bg-card px-1 font-mono text-[11px] text-muted">{children}</kbd>
);
export const chip = "flex h-8 items-center gap-2 rounded-full bg-page px-3 text-[13px] text-ink lowercase transition-[background-color,transform] duration-200 hover:bg-tile-hover active:scale-95";

/** Opening and painting an icon, as every search view needs it. */
export type IconActions = { paint: (name: string) => string; tone: number; onPick: (name: string) => void };

export function IconTiles({ names, paint, tone, onPick }: IconActions & { names: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {names.map((n) => (
        <button key={n} type="button" onClick={() => onPick(n)} aria-label={`Open ${n}`} title={n}
          className="grid size-11 place-items-center rounded-xl bg-tile transition-[background-color,transform] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-tile-hover active:scale-95"
          style={{ color: paint(n) }}>
          <Icon name={n} size={22} opacity={tone} />
        </button>
      ))}
    </div>
  );
}
