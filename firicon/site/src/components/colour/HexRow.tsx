import { useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";

type EyeDropperWindow = Window & { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } };
const noWatch = () => () => {};

/** The colour being made, its hex value, and the screen eyedropper where the browser has one. */
export function HexRow({ hex, draft, onDraft, onTake }: {
  hex: string; draft: string | null; onDraft: (draft: string | null) => void; onTake: (colour: string) => void;
}) {
  const canDrop = useSyncExternalStore(noWatch, () => "EyeDropper" in window, () => false);
  return (
    <div className="mt-3 flex items-center gap-2">
      <span aria-hidden="true" className="size-9 shrink-0 rounded-xl shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]" style={{ background: hex }} />
      <label className="flex h-9 min-w-0 flex-1 items-center gap-1 rounded-xl bg-panel px-2.5 font-mono text-[13px] focus-within:outline-2 focus-within:outline-accent">
        <span className="text-muted" aria-hidden="true">#</span>
        <input value={draft ?? hex.slice(1)} aria-label="Hex colour" spellCheck={false} autoComplete="off"
          onChange={(e) => {
            const next = e.target.value.replace(/[^0-9a-f]/gi, "").slice(0, 6).toLowerCase();
            if (next.length === 6) onTake(`#${next}`);
            onDraft(next);
          }}
          onBlur={() => onDraft(null)}
          className="hex-input w-full min-w-0 bg-transparent uppercase" />
      </label>
      {canDrop && (
        <button type="button" aria-label="Pick a colour from the screen" title="pick from screen"
          onClick={async () => {
            try { onTake((await new (window as EyeDropperWindow).EyeDropper!().open()).sRGBHex); } catch {} // cancelled
          }}
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-panel transition-[background-color,transform] duration-200 hover:bg-tile-hover active:scale-95">
          <Icon name="pipette" size={18} />
        </button>
      )}
    </div>
  );
}
