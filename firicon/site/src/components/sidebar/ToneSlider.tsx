"use client";

import { TONE } from "@/lib/options";

const { min: MIN, max: MAX, usual: USUAL } = TONE;

/** How strong the icon's body is: a label, the figure, and a hairline. The figure turns into a reset once moved. */
export function ToneSlider({ tone, onChange }: { tone: number; onChange: (tone: number) => void }) {
  const percent = Math.round(tone * 100);
  const moved = percent !== USUAL * 100;
  return (
    <section aria-label="body tone" className="shrink-0 rounded-2xl bg-panel px-4 pt-3 pb-2 max-lg:hidden">
      <div className="flex h-5 items-center justify-between text-[14px]">
        <span className="text-ink">body tone</span>
        <button type="button" onClick={() => onChange(USUAL)} disabled={!moved} aria-label={`Reset body tone to ${USUAL * 100}%`}
          className="group font-mono text-[12px] text-muted tabular-nums enabled:hover:text-ink">
          <span className={moved ? "group-hover:hidden" : ""}>{percent}%</span>
          {moved && <span className="hidden group-hover:inline">reset</span>}
        </button>
      </div>
      <input type="range" autoComplete="off" min={MIN} max={MAX} step={0.05} value={tone}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-1.5"
        style={{ ["--fill" as string]: `${((tone - MIN) / (MAX - MIN)) * 100}%` }}
        aria-label="Body tone" aria-valuetext={`${percent} percent`} />
    </section>
  );
}
