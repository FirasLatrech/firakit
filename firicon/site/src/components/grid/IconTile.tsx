import { memo } from "react";
import { TileCopy } from "@/components/grid/TileCopy";
import { Icon } from "@/components/Icon";
import type { Lang } from "@/lib/code";
import { MIX, hexFor, textOn } from "@/lib/palette";

type Props = {
  name: string; order: number; size: number; tone: number; picked: string | null; format: Lang; copied: boolean;
  onOpen: (name: string, from: HTMLElement) => void; onCopy: (name: string) => void;
};

/** One icon in the grid: open it by clicking, copy it from the tag on top. */
export const IconTile = memo(function IconTile({ name, order, size, tone, picked, format, copied, onOpen, onCopy }: Props) {
  return (
    <li className="tile-in tile group hover:z-10 has-focus-visible:z-10" style={{ ["--i" as string]: order, color: picked === MIX ? hexFor(picked, name)! : undefined }}>
      <button
        type="button"
        data-tile
        onClick={(e) => onOpen(name, e.currentTarget)}
        aria-label={`Open ${name}`}
        aria-haspopup="dialog"
        className="tile-face relative grid aspect-square w-full place-items-center transition-[background-color,transform] duration-300 ease-out-soft active:scale-[0.97]"
      >
        <Icon name={name} size={size} opacity={tone} className="transition-transform duration-300 ease-out-soft group-hover:-translate-y-1.5 group-hover:scale-[1.04]" />
        <span className="pointer-events-none absolute inset-x-2 bottom-2 translate-y-1 truncate text-center text-[12px] leading-4 text-[color-mix(in_oklab,currentColor_65%,var(--color-ink))] opacity-0 transition-[opacity,transform] duration-300 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
          {name}
        </span>
      </button>
      <span aria-hidden="true" className="tile-edge" />
      <TileCopy name={name} format={format} copied={copied} text={textOn(hexFor(picked, name))} onClick={() => onCopy(name)} />
    </li>
  );
});
