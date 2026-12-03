"use client";

import { useCallback, useState } from "react";
import { Icon } from "@/components/Icon";

/* three blurs, each reaching less high than the one before, so the blur deepens towards the bottom */
const LAYERS = [
  { blur: 1.5, mask: "linear-gradient(to top, #000 40%, transparent)" },
  { blur: 4, mask: "linear-gradient(to top, #000 20%, transparent 70%)" },
  { blur: 9, mask: "linear-gradient(to top, #000, transparent 45%)" },
];

/** A soft blur along the bottom while there is more to scroll, with a small button that moves on a screenful. */
export function ScrollHint() {
  const [more, setMore] = useState(false);
  const end = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const seen = new IntersectionObserver(([entry]) => setMore(!entry.isIntersecting && entry.boundingClientRect.top > 0));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  // each layer fades by itself: fading a parent would switch the blur off until the fade finished
  const fade = `transition-opacity duration-500 ease-out ${more ? "opacity-100" : "opacity-0"}`;

  return (
    <>
      <div className="pointer-events-none sticky bottom-0 z-20 h-0">
        <div className="absolute -inset-x-3 bottom-0 h-28">
          {LAYERS.map((l) => (
            <span key={l.blur} aria-hidden="true" className={`absolute inset-0 ${fade}`}
              style={{ backdropFilter: `blur(${l.blur}px)`, WebkitBackdropFilter: `blur(${l.blur}px)`, maskImage: l.mask, WebkitMaskImage: l.mask }} />
          ))}
          <span aria-hidden="true" className={`absolute inset-0 bg-linear-to-t from-page via-page/55 to-transparent ${fade}`} />
          <button type="button" aria-label="Scroll down" title="scroll down" tabIndex={more ? 0 : -1}
            onClick={() => window.scrollBy({ top: innerHeight * 0.8 })}
            className={`absolute bottom-4 left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-line bg-card text-ink transition-[opacity,translate] duration-500 ease-out-soft ${more ? "pointer-events-auto opacity-100" : "translate-y-3 opacity-0"}`}>
            <span className="nudge grid place-items-center"><Icon name="chevrons-down" size={18} /></span>
          </button>
        </div>
      </div>
      <div ref={end} aria-hidden="true" className="h-px" />
    </>
  );
}
