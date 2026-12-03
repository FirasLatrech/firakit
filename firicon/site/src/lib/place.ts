import { clamp } from "@/lib/colour";

/** Puts a popover beside its button where there is room, otherwise centred above or below it. */
export function placeBeside(panel: HTMLElement, button: HTMLElement, width: number, height: number) {
  const at = button.getBoundingClientRect();
  const beside = at.right + 20 + width < innerWidth;
  const left = beside ? at.right + 20 : clamp(at.x + at.width / 2 - width / 2 - 8, innerWidth - width - 16) + 8;
  const wanted = beside ? at.top - height / 2 : at.top - height - 12 > 8 ? at.top - height - 12 : at.bottom + 12;
  panel.style.left = `${left}px`;
  panel.style.top = `${clamp(wanted - 8, innerHeight - height - 16) + 8}px`;
}
