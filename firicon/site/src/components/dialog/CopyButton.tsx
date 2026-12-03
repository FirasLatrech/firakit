"use client";

import { Icon } from "@/components/Icon";

/** The copy action: flat, and only its icon and word change once copied. */
export function CopyButton({ copied, label, onClick }: { copied: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-keyshortcuts="Meta+C Control+C" title="⌘C"
      className="flex h-9 shrink-0 items-center gap-2 rounded-lg border border-line px-3 text-[14px] text-ink hover:bg-page">
      <Icon name={copied ? "check" : "copy"} size={16} />
      {/* both words share one cell, so the button keeps its width */}
      <span className="grid text-left">
        <span className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>copy<span className="max-sm:hidden"> {label}</span></span>
        <span className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}>copied</span>
      </span>
    </button>
  );
}
