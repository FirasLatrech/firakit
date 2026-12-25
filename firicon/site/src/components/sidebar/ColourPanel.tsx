"use client";

import { useId, useState } from "react";
import { ColourGrid } from "@/components/sidebar/ColourGrid";
import { HexField } from "@/components/sidebar/HexField";
import { Panel } from "@/components/sidebar/Panel";
import { ToneSlider } from "@/components/sidebar/ToneSlider";
import { MIX, PALETTE } from "@/lib/palette";

type Props = {
  picked: string | null; onPick: (value: string | null) => void; onPreview: (hex: string) => void;
  tone: number; onTone: (tone: number) => void;
};

/** The multicolour mix, the colours, how strong the body is, and a hex field that takes a pasted value. */
export function ColourPanel({ picked, onPick, onPreview, tone, onTone }: Props) {
  const group = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const mix = picked === MIX;
  const hex = mix || picked === null ? "" : picked.slice(1);
  const choose = (value: string | null) => { setDraft(null); onPick(value); };

  return (
    <Panel title="colours" icon="palette" value={<HexField value={hex} mix={mix} draft={draft} onDraft={setDraft} onPick={onPick} />}>
      <fieldset className="no-scrollbar max-lg:flex max-lg:gap-1 max-lg:overflow-x-auto">
        <legend className="sr-only">Icon colour</legend>
        <label className="flex h-10 cursor-pointer items-center justify-between rounded-xl px-3 text-[14px] text-muted transition-[background-color,color,transform] duration-200 hover:bg-card hover:text-ink active:scale-[0.98] has-checked:bg-card has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent max-lg:shrink-0 lg:mb-1">
          <input type="radio" name={group} className="sr-only" checked={mix} onChange={() => choose(MIX)} aria-label="Multicolour" />
          <span className="max-lg:hidden">multicolour</span>
          <span className="flex -space-x-1.5" aria-hidden="true">
            {[0, 2, 4, 6, 8, 9].map((i) => <span key={i} className="size-4 rounded-full ring-2 ring-card" style={{ background: PALETTE[i].value }} />)}
          </span>
        </label>
        <ColourGrid group={group} picked={picked} onPick={choose} onPreview={onPreview} className="grid grid-cols-6 gap-0.5 max-lg:flex max-lg:gap-1" />
      </fieldset>
      <ToneSlider tone={tone} onChange={onTone} className="max-lg:hidden" />
    </Panel>
  );
}
