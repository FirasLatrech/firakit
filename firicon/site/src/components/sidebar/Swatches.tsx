import { Icon } from "@/components/Icon";
import { PALETTE } from "@/lib/palette";

/** Ink first, then the palette. `null` is ink, which follows the theme. */
const SWATCHES: { name: string; value: string | null }[] = [{ name: "Ink", value: null }, ...PALETTE];

export const Check = ({ className }: { className: string }) => (
  <Icon name="check" size={14} opacity={0.55} className={`pop drop-shadow-[0_0_1px_rgb(0_0_0/0.35)] ${className}`} />
);

export function Swatches({ group, picked, tile, dot, onPick }: {
  group: string; picked: string | null; tile: string; dot: string; onPick: (value: string | null) => void;
}) {
  return SWATCHES.map((s) => {
    const on = picked === s.value;
    const fill = s.value ?? "var(--color-icon)";
    return (
      <label key={s.name} title={s.name.toLowerCase()} className={tile}>
        <input type="radio" name={group} className="sr-only" checked={on} onChange={() => onPick(s.value)} aria-label={s.name} />
        <span className={`${dot} ${on ? "ring-2" : ""}`} style={{ background: fill, ["--tw-ring-color" as string]: fill }}>
          {on && <Check className={s.value ? "text-white" : "text-card"} />}
        </span>
      </label>
    );
  });
}
