"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { CATEGORIES, type Category, countIn } from "@/data/icons";

const CAT_ICON: Record<Category, string> = {
  All: "package", Interface: "home", Arrows: "arrow-up-right", Files: "folder", Users: "users",
  Finance: "pie-chart", Media: "play", Devices: "laptop", Commerce: "cart", Time: "clock", Travel: "plane",
  Health: "activity", Editor: "bold", Security: "shield",
  Dev: "git-branch", Chat: "chats", Charts: "line-chart", Nature: "leaf",
};

/** Category list with one white pill that glides to the chosen row. */
export function CategoryNav({ cat, onChange }: { cat: Category; onChange: (c: Category) => void }) {
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ y: number; h: number } | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    // offsets are measured from the ul; it has no size while the sidebar list is hidden on small screens
    const measure = () => {
      const btn = el.querySelector<HTMLElement>(`[data-cat="${cat}"]`);
      if (btn) setPill({ y: btn.offsetTop, h: btn.offsetHeight });
    };
    measure();
    const sized = new ResizeObserver(measure);
    sized.observe(el);
    return () => sized.disconnect();
  }, [cat]);
  // no glide on first paint, only between choices
  useEffect(() => { const t = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(t); }, []);

  return (
    <nav className="overflow-hidden rounded-2xl bg-panel max-lg:hidden" aria-label="Categories">
      <div className="m-1 flex h-10 items-center gap-2.5 rounded-xl bg-card px-3 text-[14px] text-ink">
        <Icon name="folder" size={18} className="text-accent" />
        <span className="flex-1">categories</span>
        <span className="font-mono text-[12px] text-muted">{CATEGORIES.length - 1}</span>
      </div>
      <ul ref={list} className="relative px-1 pb-1">
        {pill && (
          <span
            aria-hidden="true"
            className={`absolute inset-x-1 top-0 rounded-xl bg-card shadow-[0_1px_2px_rgb(17_18_20/0.06),0_2px_8px_-4px_rgb(17_18_20/0.08)] ${ready ? "transition-[transform,height] duration-500 ease-spring" : ""}`}
            style={{ transform: `translateY(${pill.y}px)`, height: pill.h }}
          />
        )}
        {CATEGORIES.map((c) => {
          const on = cat === c;
          return (
            <li key={c}>
              <button
                type="button"
                data-cat={c}
                onClick={() => onChange(c)}
                aria-current={on ? "true" : undefined}
                className={`group relative flex h-[30px] w-full items-center gap-2.5 rounded-xl px-3 text-left text-[14px] lowercase transition-colors duration-300 ${on ? "text-ink" : "text-muted hover:bg-card/45 hover:text-ink"}`}
              >
                <Icon
                  name={CAT_ICON[c]}
                  size={16}
                  className={`transition-[color,transform] duration-300 ease-out-soft ${on ? "scale-110 text-accent" : "group-hover:scale-105"}`}
                />
                <span className="flex-1 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">{c === "All" ? "all icons" : c}</span>
                <span className={`font-mono text-[11px] transition-colors duration-300 ${on ? "text-ink/60" : "text-muted"}`}>{countIn(c)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
