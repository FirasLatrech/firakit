import { useId } from "react";
import { SIZES } from "@/lib/options";

/** The seven pixel sizes in one row, with a pill that glides to the chosen one. */
export function SizePicker({ size, onChange }: { size: number; onChange: (size: number) => void }) {
  const group = useId();
  return (
    <fieldset className="relative grid grid-cols-7 rounded-xl bg-tile-hover/60 p-1">
      <legend className="sr-only">Icon size</legend>
      <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc((100%-8px)/7)] rounded-lg bg-raised shadow-sm transition-transform duration-300 ease-spring"
        style={{ transform: `translateX(${SIZES.indexOf(size) * 100}%)` }} />
      {SIZES.map((s) => (
        <label key={s} className="relative grid h-8 cursor-pointer place-items-center rounded-lg font-mono text-[12px] text-muted tabular-nums transition-colors hover:text-ink has-checked:text-accent has-focus-visible:outline-2 has-focus-visible:outline-accent">
          <input type="radio" name={group} className="sr-only" checked={s === size} onChange={() => onChange(s)} aria-label={`${s} pixels`} />
          {s}
        </label>
      ))}
    </fieldset>
  );
}
