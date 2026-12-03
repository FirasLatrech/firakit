"use client";

import { useState } from "react";
import { ColorPicker } from "@/components/colour/ColorPicker";
import { Icon } from "@/components/Icon";
import { HexField } from "@/components/sidebar/HexField";
import { Panel } from "@/components/sidebar/Panel";
import { Check, Swatches } from "@/components/sidebar/Swatches";
import { MIX, PALETTE } from "@/lib/palette";
import { INK, useTheme } from "@/lib/theme";

/** The multicolour mix, preset swatches, a picker for any colour, and a hex field that takes a pasted value. */
export function ColourPanel({ picked, onPick, onPreview }: {
  picked: string | null; onPick: (value: string | null) => void; onPreview: (hex: string) => void;
}) {
  const { theme } = useTheme();
  const [draft, setDraft] = useState<string | null>(null);
  const mix = picked === MIX;
  const hex = mix || picked === null ? "" : picked.slice(1);
  const custom = hex !== "" && !PALETTE.some((s) => s.value === picked);
  const choose = (value: string | null) => { setDraft(null); onPick(value); };
  const tile = "relative grid h-10 cursor-pointer place-items-center rounded-xl transition-[background-color,transform] duration-200 hover:bg-card active:scale-95 has-checked:bg-card has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent";
  const dot = "grid size-6 place-items-center rounded-full ring-offset-2 ring-offset-card transition-transform duration-200 ease-spring";

  return (
    <Panel title="colour" icon="brush" value={<HexField value={hex} mix={mix} draft={draft} onDraft={setDraft} onPick={onPick} />}>
      <fieldset>
        <legend className="sr-only">Icon colour</legend>
        <label className="mb-1 flex h-10 cursor-pointer items-center justify-between rounded-xl px-3 text-[14px] text-muted transition-[background-color,color,transform] duration-200 hover:bg-card hover:text-ink active:scale-[0.98] has-checked:bg-card has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent">
          <input type="radio" name="colour" className="sr-only" checked={mix} onChange={() => choose(MIX)} />
          multicolour
          <span className="flex -space-x-1.5" aria-hidden="true">
            {[0, 2, 4, 6, 8, 9].map((i) => <span key={i} className="size-4 rounded-full ring-2 ring-card" style={{ background: PALETTE[i].value }} />)}
          </span>
        </label>
        <div className="grid grid-cols-6 gap-0.5 pb-0.5">
          <Swatches picked={picked} tile={tile} dot={dot} onPick={choose} />
          <ColorPicker value={hex ? picked! : INK[theme]} label="Custom colour" onPreview={onPreview} onChange={choose}
            className={`${tile} ${custom ? "bg-card shadow-sm" : ""}`}>
            <span className={`${dot} ${custom ? "ring-2" : "border-[1.5px] border-dashed border-muted text-muted"}`}
              style={custom ? { background: picked!, ["--tw-ring-color" as string]: picked! } : undefined}>
              {custom ? <Check className="text-white" /> : <Icon name="plus" size={13} />}
            </span>
          </ColorPicker>
        </div>
      </fieldset>
    </Panel>
  );
}
