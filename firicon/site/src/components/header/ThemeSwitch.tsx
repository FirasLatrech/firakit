"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { type Mode, setMode, useTheme } from "@/lib/theme";

/* the set's own icons; each makes its own small move when pointed at or picked */
const MODES: { mode: Mode; label: string; icon: string; move: string }[] = [
  { mode: "light", label: "Light theme", icon: "sun", move: "group-hover:rotate-45 lit:rotate-90 lit:scale-110" },
  { mode: "system", label: "Match the system theme", icon: "monitor", move: "group-hover:-translate-y-0.5 lit:scale-110" },
  { mode: "dark", label: "Dark theme", icon: "moon", move: "rotate-[18deg] group-hover:rotate-0 lit:rotate-0 lit:scale-110" },
];

/** Light, system or dark. The thumb and the lit icon follow <html data-mode> in CSS, so they are right before React loads. */
export function ThemeSwitch() {
  const { mode } = useTheme();
  const [moves, setMoves] = useState(0); // the thumb stretches when it is sent somewhere, not on page load
  return (
    <fieldset data-motion className="theme-switch relative ml-auto flex h-[38px] shrink-0 items-center rounded-full bg-tile p-[3px] sm:h-10 sm:p-1 md:h-11">
      <legend className="sr-only">Theme</legend>
      <span aria-hidden="true" className="theme-thumb absolute top-[3px] left-[3px] h-8 w-7 sm:top-1 sm:left-1 sm:size-8 md:size-9">
        <span key={moves} className={`block size-full rounded-full bg-raised shadow-sm ${moves ? "thumb-stretch" : ""}`} />
      </span>
      {MODES.map((m) => (
        <label key={m.mode} title={m.label} data-opt={m.mode}
          className="group relative grid h-8 w-7 cursor-pointer place-items-center rounded-full text-muted transition-[color,transform] duration-300 hover:text-ink active:scale-90 has-focus-visible:outline-2 has-focus-visible:outline-accent sm:size-8 md:size-9">
          <input type="radio" name="theme" value={m.mode} checked={mode === m.mode} aria-label={m.label} className="sr-only"
            onChange={(e) => {
              const box = e.currentTarget.parentElement!.getBoundingClientRect();
              setMoves((n) => n + 1);
              setMode(m.mode, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
            }} />
          <Icon name={m.icon} size={19} className={`transition-transform duration-500 ease-spring max-sm:scale-85 ${m.move}`} />
        </label>
      ))}
    </fieldset>
  );
}
