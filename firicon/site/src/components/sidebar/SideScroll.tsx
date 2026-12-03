"use client";

import { useEffect, useRef, useState } from "react";

/** The sidebar's own scroll area: soft fades appear only at the edges that have more to show. */
export function SideScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ top: false, bottom: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setEdges({ top: el.scrollTop > 2, bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 2 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, []);

  return (
    <div
      ref={ref}
      data-top={edges.top || undefined}
      data-bottom={edges.bottom || undefined}
      className="side-scroll lg:max-h-[calc(100svh-96px)] lg:overflow-y-auto lg:overscroll-contain"
    >
      {children}
    </div>
  );
}
