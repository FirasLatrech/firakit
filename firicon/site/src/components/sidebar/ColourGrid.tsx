import { ColorPicker } from "@/components/colour/ColorPicker";
import { Icon } from "@/components/Icon";
import { Check, Swatches } from "@/components/sidebar/Swatches";
import { MIX, PALETTE } from "@/lib/palette";
import { INK, useTheme } from "@/lib/theme";

const tile = "relative grid h-10 cursor-pointer place-items-center rounded-xl transition-[background-color,transform] duration-200 hover:bg-card active:scale-95 has-checked:bg-card has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent max-lg:w-10 max-lg:shrink-0";
const dot = "grid size-6 place-items-center rounded-full ring-offset-2 ring-offset-card transition-transform duration-200 ease-spring";

/** Ink, ten colours, and a picker for any other. `group` names the radio buttons. */
export function ColourGrid({ group, picked, onPick, onPreview, className }: {
  group: string; picked: string | null; onPick: (value: string | null) => void; onPreview?: (hex: string) => void; className: string;
}) {
  const { theme } = useTheme();
  const custom = picked !== null && picked !== MIX && !PALETTE.some((s) => s.value === picked);
  return (
    <div className={className}>
      <Swatches group={group} picked={picked} tile={tile} dot={dot} onPick={onPick} />
      <ColorPicker value={picked === null || picked === MIX ? INK[theme] : picked} label="Custom colour" onPreview={onPreview} onChange={onPick}
        className={`${tile} ${custom ? "bg-card shadow-sm" : ""}`}>
        <span className={`${dot} ${custom ? "ring-2" : "border-[1.5px] border-dashed border-muted text-muted"}`}
          style={custom ? { background: picked, ["--tw-ring-color" as string]: picked } : undefined}>
          {custom ? <Check className="text-white" /> : <Icon name="plus" size={13} />}
        </span>
      </ColorPicker>
    </div>
  );
}
