import { useEffect } from "react";

/** While a dialog is open: focus starts on its close button, Tab stays inside it, and the page behind holds still. */
export function useDialog(dialog: React.RefObject<HTMLElement | null>, first: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    first.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !dialog.current || document.querySelector(":popover-open")) return;
      const stops = [...dialog.current.querySelectorAll<HTMLElement>("button, input, [tabindex]")]
        .filter((el) => el.tabIndex >= 0 && !el.closest("[popover]") && el.getClientRects().length > 0);
      if (!stops.length) return;
      const at = stops.indexOf(document.activeElement as HTMLElement);
      const leaving = at < 0 || (e.shiftKey ? at === 0 : at === stops.length - 1);
      if (!leaving) return;
      e.preventDefault();
      stops[e.shiftKey ? stops.length - 1 : 0].focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [dialog, first]);
}
