"use client";

import { Icon } from "@/components/Icon";

export function Panel({ title, icon, value, className = "", children }: {
  title: string; icon: string; value: React.ReactNode; className?: string; children: React.ReactNode;
}) {
  return (
    <section className={`shrink-0 overflow-hidden rounded-2xl lg:bg-panel ${className}`} aria-label={title}>
      <div className="m-1 flex h-10 items-center gap-2.5 rounded-xl bg-card pr-1.5 pl-3 text-[14px] text-ink max-lg:hidden">
        <Icon name={icon} size={18} className="text-accent" />
        <span className="flex-1">{title}</span>
        {value}
      </div>
      <div className="lg:px-1 lg:pb-1">{children}</div>
    </section>
  );
}

export const Value = ({ children }: { children: React.ReactNode }) => (
  <output className="pr-1.5 font-mono text-[12px] text-muted tabular-nums">{children}</output>
);
