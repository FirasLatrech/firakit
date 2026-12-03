"use client";

import { useId, useRef, useState } from "react";
import { HexRow } from "@/components/colour/HexRow";
import { ShadeArea } from "@/components/colour/ShadeArea";
import { type Hsv, toHex, toHsv } from "@/lib/colour";
import { placeBeside } from "@/lib/place";
import { madeColours } from "@/lib/stored";

type Props = {
  value: string;
  /** Called on every move while dragging; keep it cheap. */
  onPreview?: (hex: string) => void;
  onChange: (hex: string) => void;
  label: string;
  className: string;
  children: React.ReactNode;
};

/** A button that opens a colour picker: shade area, hue strip, hex field, screen eyedropper and recent colours. */
export function ColorPicker({ value, onPreview, onChange, label, className, children }: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [hsv, setHsv] = useState(() => toHsv(value));
  const [draft, setDraft] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const touched = useRef(false);
  const recent = madeColours.useItems().filter((c) => /^#[0-9a-f]{6}$/.test(c));
  const hex = toHex(hsv);

  function set(next: Hsv, done: boolean) {
    touched.current = true;
    setHsv(next);
    setDraft(null);
    if (done) onChange(toHex(next));
    else (onPreview ?? onChange)(toHex(next));
  }
  const take = (colour: string) => set(toHsv(colour.toLowerCase()), true);
  const setHue = (value: string, done: boolean) => set({ ...hsv, h: Number(value) }, done);

  return (
    <>
      <button ref={trigger} type="button" popoverTarget={id} aria-label={label} title={label.toLowerCase()} className={className}>{children}</button>
      <div id={id} popover="auto" role="dialog" aria-label={label}
        className="picker w-[264px] rounded-3xl bg-card p-3 text-ink shadow-[0_0_0_1px_var(--color-line),0_30px_60px_-20px_rgb(0_0_0/0.4)]"
        onBeforeToggle={(e) => {
          if (e.newState !== "open") return;
          placeBeside(e.currentTarget, trigger.current!, 264, 366);
          setHsv(toHsv(value));
          setDraft(null);
          touched.current = false;
        }}
        onToggle={(e) => {
          setOpen(e.newState === "open");
          if (e.newState === "closed" && touched.current) madeColours.add(hex);
        }}>
        <ShadeArea hsv={hsv} hex={hex} onChange={set} />
        <input type="range" min={0} max={359} value={Math.round(hsv.h)} aria-label="Hue" className="hue mt-3"
          onChange={(e) => setHue(e.target.value, false)}
          onPointerUp={(e) => setHue(e.currentTarget.value, true)}
          onKeyUp={(e) => { if (/^(Arrow|Page|Home|End)/.test(e.key)) setHue(e.currentTarget.value, true); }}
          style={{ ["--thumb" as string]: `hsl(${hsv.h} 100% 50%)` }} />
        <HexRow hex={hex} draft={draft} onDraft={setDraft} onTake={take} />
        <div className="mt-3 flex h-8 items-center gap-1.5">
          {open && recent.length > 0 ? recent.map((c) => (
            <button key={c} type="button" onClick={() => take(c)} aria-label={`Use ${c}`} title={c}
              className="size-7 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] transition-transform duration-200 ease-spring hover:scale-115 active:scale-95"
              style={{ background: c }} />
          )) : <p className="text-[12px] text-muted">colours you make are kept here</p>}
        </div>
      </div>
    </>
  );
}
