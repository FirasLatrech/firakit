"use client";

import { Icon } from "@/components/Icon";
import { Panel, Value } from "@/components/sidebar/Panel";
import { SIZES } from "@/lib/options";

/** A stage showing the icon at its true size, over a row of the seven sizes. */
export function SizePanel({ index, onChange, colour, tone }: {
  index: number; onChange: (i: number) => void; colour: string; tone: number;
}) {
  const size = SIZES[index];
  return (
    <Panel title="size" icon="maximize" value={<Value>{size} × {size}</Value>}>
      <div className="stage grid h-24 place-items-center rounded-xl max-lg:hidden" style={{ color: colour }} aria-hidden="true">
        <span key={size} className="pop relative grid place-items-center outline-1 outline-offset-0 outline-accent/50 outline-dashed" style={{ width: size, height: size }}>
          <Icon name="home" size={size} opacity={tone} />
        </span>
      </div>
      <fieldset className="relative mt-1 grid grid-cols-7 rounded-xl bg-tile-hover/60 p-1">
        <legend className="sr-only">Icon size</legend>
        <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc((100%-8px)/7)] rounded-lg bg-raised shadow-sm transition-transform duration-200 ease-out-soft"
          style={{ transform: `translateX(${index * 100}%)` }} />
        {SIZES.map((s, i) => (
          <label key={s} className="relative grid h-8 cursor-pointer place-items-center rounded-lg font-mono text-[12px] text-muted tabular-nums transition-colors hover:text-ink has-checked:text-accent has-focus-visible:outline-2 has-focus-visible:outline-accent">
            <input type="radio" name="size" className="sr-only" checked={i === index} onChange={() => onChange(i)} aria-label={`${s} pixels`} />
            {s}
          </label>
        ))}
      </fieldset>
    </Panel>
  );
}
