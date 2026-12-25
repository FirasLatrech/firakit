import { Fragment } from "react";
import { Icon } from "@/components/Icon";

/** The icon at large size on its keyline grid. */
export function Preview({ name, tone, colour }: { name: string; tone: number; colour: string }) {
  return (
    <div className="relative aspect-square w-[min(400px,100%)] max-[860px]:w-[min(44vw,24dvh)]">
      <svg className="absolute inset-0 size-full" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <g className="stroke-line/70" strokeWidth="0.03">
          {Array.from({ length: 25 }, (_, i) => (
            <Fragment key={i}><line x1={i} y1="0" x2={i} y2="24" /><line x1="0" y1={i} x2="24" y2={i} /></Fragment>
          ))}
        </g>
        <g className="stroke-line" strokeWidth="0.05">
          <path d="M0 0 24 24M24 0 0 24" />
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="12" cy="12" r="9" />
        </g>
      </svg>
      <div key={name} className="pop absolute inset-0 grid place-items-center transition-colors duration-300" style={{ color: colour }}>
        <Icon name={name} size={0} opacity={tone} className="size-[62%] [&_svg]:size-full" />
      </div>
    </div>
  );
}

/** Previous and next (also ← and → on the keyboard). */
export function StepButtons({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <>
      {[["prev", onPrev, "chevron-left", "left-3 sm:left-4"], ["next", onNext, "chevron-right", "right-3 sm:right-4"]].map(([id, fn, icon, place]) => (
        <button key={id as string} type="button" onClick={fn as () => void} aria-label={id === "prev" ? "Previous icon" : "Next icon"}
          className={`absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-tile text-muted transition-[background-color,color,transform] duration-200 ease-out-soft hover:bg-tile-hover hover:text-ink active:scale-90 ${place}`}>
          <Icon name={icon as string} size={20} />
        </button>
      ))}
    </>
  );
}
