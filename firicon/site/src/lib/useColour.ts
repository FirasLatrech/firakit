import { useCallback, useRef, useState } from "react";
import { MIX } from "@/lib/palette";

/** The chosen icon colour: MIX, a hex value, or null for ink. */
export function useColour() {
  const [picked, setPicked] = useState<string | null>(MIX);
  const grid = useRef<HTMLElement>(null);
  const painted = useRef<HTMLElement[]>([]); // tiles recoloured by hand during a drag

  const pick = useCallback((value: string | null) => {
    painted.current.forEach((tile) => { tile.style.color = ""; });
    painted.current = [];
    setPicked(value);
  }, []);

  // while the picker is dragged, paint only the tiles on screen, with no re-render
  const preview = useCallback((hex: string) => {
    if (picked === MIX) return setPicked(hex);
    if (!painted.current.length) {
      painted.current = [...(grid.current?.querySelectorAll<HTMLElement>("li") ?? [])].filter((tile) => {
        const box = tile.getBoundingClientRect();
        return box.bottom > 0 && box.top < innerHeight;
      });
    }
    painted.current.forEach((tile) => { tile.style.color = hex; });
  }, [picked]);

  return { picked, grid, pick, preview };
}
