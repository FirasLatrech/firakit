"use client";

import { useId, useRef } from "react";
import { Icon } from "@/components/Icon";
import { SIZES } from "@/lib/options";

const WIDTH = 112;
const HEIGHT = SIZES.length * 32 + 10;

/** The dialog's size list: a plain menu of the seven sizes. */
export function SizeMenu({ size, onChange }: { size: number; onChange: (size: number) => void }) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  /** Above the button, or below it when there is no room above. */
  function place(el: HTMLElement) {
    const at = trigger.current!.getBoundingClientRect();
    const left = Math.min(Math.max(at.x + at.width / 2 - WIDTH / 2, 8), innerWidth - WIDTH - 8);
    const above = at.top - HEIGHT - 6;
    el.style.left = `${left}px`;
    el.style.top = `${above > 8 ? above : Math.min(at.bottom + 6, innerHeight - HEIGHT - 8)}px`;
  }

  return (
    <>
      <button ref={trigger} type="button" popoverTarget={id} aria-label={`Size, ${size} pixels`} aria-haspopup="dialog"
        className="flex h-9 items-center gap-1.5 rounded-lg border border-line pr-2 pl-3 font-mono text-[13px] tabular-nums hover:bg-page">
        {size}px
        <Icon name="chevron-down" size={14} className="text-muted" />
      </button>
      <div ref={panel} id={id} popover="auto" role="dialog" aria-label="Icon size"
        className="menu rounded-lg border border-line bg-card p-1 text-ink"
        style={{ width: WIDTH }}
        onBeforeToggle={(e) => { if (e.newState === "open") place(e.currentTarget); }}
        onToggle={(e) => { if (e.newState === "open") e.currentTarget.querySelector<HTMLInputElement>("input:checked")?.focus({ preventScroll: true }); }}>
        <fieldset>
          <legend className="sr-only">Icon size</legend>
          {SIZES.map((s) => (
            <label key={s} className="group flex h-8 cursor-pointer items-center justify-between rounded-md px-2.5 font-mono text-[13px] tabular-nums hover:bg-page has-checked:bg-page has-focus-visible:outline-2 has-focus-visible:outline-accent">
              <input type="radio" name={id} className="sr-only" checked={s === size} onChange={() => onChange(s)}
                onClick={(e) => { if (e.detail > 0) panel.current?.hidePopover(); }} // a pointer choice closes; arrow keys keep browsing
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); panel.current?.hidePopover(); } }} />
              {s}px
              <Icon name="check" size={14} className="invisible group-has-checked:visible" />
            </label>
          ))}
        </fieldset>
      </div>
    </>
  );
}
