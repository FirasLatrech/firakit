import { useEffect, useRef } from "react";

/** Closes the search on a click outside it, and opens it from anywhere with ⌘K or Ctrl+K. */
export function useOutsideAndOpen(box: React.RefObject<HTMLElement | null>, input: React.RefObject<HTMLInputElement | null>, onOutside: () => void) {
  const leave = useRef(onOutside);
  useEffect(() => { leave.current = onOutside; });
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) leave.current(); };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !document.querySelector("[aria-modal]")) { e.preventDefault(); input.current?.focus(); input.current?.select(); }
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); };
  }, [box, input]);
}
