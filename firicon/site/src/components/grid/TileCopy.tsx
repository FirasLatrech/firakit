"use client";

import { Icon } from "@/components/Icon";
import type { Lang } from "@/lib/code";

const word = "col-start-1 row-start-1 transition-[transform,opacity] duration-300 ease-out-soft";

/** The "copy" tag that rises onto a tile's top edge while you point at it, filled with the icon's own colour. */
export function TileCopy({ name, format, copied, text, onClick }: { name: string; format: Lang; copied: boolean; text: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Copy ${name} as ${format}`}
      className={`tile-copy absolute top-0 left-1/2 flex h-7 items-center rounded-full px-3 text-[13px] font-bold whitespace-nowrap max-lg:hidden ${copied ? "is-copied" : ""}`}>
      {/* both words share one cell, so the tag keeps its width while they roll */}
      <span className="grid overflow-hidden text-center leading-5" style={{ color: text }} aria-hidden="true">
        <span className={`${word} ${copied ? "-translate-y-full opacity-0" : ""}`}>copy {format}</span>
        <span className={`flex items-center justify-center gap-1 ${word} ${copied ? "" : "translate-y-full opacity-0"}`}>copied <Icon name="check" size={13} opacity={0.55} /></span>
      </span>
    </button>
  );
}
