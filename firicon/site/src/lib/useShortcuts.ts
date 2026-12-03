import { useEffect } from "react";

type Options = {
  open: boolean;
  search: React.RefObject<HTMLInputElement | null>;
  onStep: (by: number) => void;
  onClose: () => void;
};

const TEXT = "textarea, input:not([type=radio]):not([type=range])";

/** "/" focuses the search, the arrows step through the open icon, and Escape closes it. */
export function useShortcuts({ open, search, onStep, onClose }: Options) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (open && !document.querySelector(":popover-open")) onClose(); // a popover closes first
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return; // those belong to the browser
      const target = e.target as HTMLElement | null;
      if (e.key === "/" && !open && !target?.closest?.(TEXT)) { e.preventDefault(); search.current?.focus(); }
      if (!open || target?.closest?.("input, textarea, [popover]")) return; // sliders and radios use the arrows
      if (e.key === "ArrowRight") { e.preventDefault(); onStep(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); onStep(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, search, onStep, onClose]);
}
