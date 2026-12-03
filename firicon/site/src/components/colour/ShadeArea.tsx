import { useState } from "react";
import { type Hsv, clamp } from "@/lib/colour";

/** The square of shades of one hue: drag, click, or use the arrow keys. */
export function ShadeArea({ hsv, hex, onChange }: { hsv: Hsv; hex: string; onChange: (next: Hsv, done: boolean) => void }) {
  const [dragging, setDragging] = useState(false);

  function point(e: React.PointerEvent<HTMLDivElement>, done: boolean) {
    const box = e.currentTarget.getBoundingClientRect();
    onChange({ h: hsv.h, s: clamp((e.clientX - box.x) / box.width), v: 1 - clamp((e.clientY - box.y) / box.height) }, done);
  }

  function onAreaKey(e: React.KeyboardEvent) {
    const step = e.shiftKey ? 0.1 : 0.02;
    const move: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (!(e.key in move)) return;
    e.preventDefault();
    onChange({ h: hsv.h, s: clamp(hsv.s + move[e.key][0]), v: clamp(hsv.v + move[e.key][1]) }, true);
  }

  return (
    <div role="slider" tabIndex={0} aria-label="Shade" aria-valuenow={Math.round(hsv.s * 100)}
      aria-valuetext={`saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); point(e, false); }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) { setDragging(true); point(e, false); } }}
      onPointerUp={(e) => { setDragging(false); point(e, true); }}
      onPointerCancel={() => { setDragging(false); onChange(hsv, true); }}
      onKeyDown={onAreaKey}
      className="relative h-40 cursor-crosshair touch-none rounded-2xl select-none"
      style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hsv.h} 100% 50%)` }}>
      <span className={`pointer-events-none absolute -mt-2.5 -ml-2.5 size-5 rounded-full border-[3px] border-white shadow-[0_1px_5px_rgb(0_0_0/0.45)] ${dragging ? "scale-125 transition-transform duration-150" : "transition-[left,top,transform] duration-200 ease-out-soft"}`}
        style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: hex }} />
    </div>
  );
}
