"use client";

import { useId, useRef } from "react";
import { Icon } from "@/components/Icon";

const WIDTH = 220;

/** Where firavatar is served. Until it has a public address this opens its folder in the repository. */
const FIRAVATAR_URL = process.env.NEXT_PUBLIC_FIRAVATAR_URL ?? "https://github.com/FirasLatrech/firakit/tree/main/firavatar";

/** The family of products. One without an `href` is not built yet: it is listed as "soon" and cannot be chosen. */
const PRODUCTS: { name: string; about: string; href?: string; current?: boolean }[] = [
  { name: "firicon", about: "two-tone icons", href: "/", current: true },
  { name: "firavatar", about: "avatars", href: FIRAVATAR_URL },
];

/** The arrow beside the logo: opens the list of products, like an organisation switcher. */
export function ProductSwitcher() {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  function place(el: HTMLElement) {
    const at = trigger.current!.getBoundingClientRect();
    el.style.left = `${Math.max(Math.min(at.right - WIDTH, innerWidth - WIDTH - 8), 8)}px`;
    el.style.top = `${at.bottom + 8}px`;
  }

  const row = "flex items-center justify-between gap-3 rounded-lg px-3 py-2";
  return (
    <>
      <button ref={trigger} type="button" popoverTarget={id} aria-label="Switch product" aria-haspopup="dialog"
        className="grid size-8 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-tile hover:text-ink">
        <Icon name="chevron-down" size={16} />
      </button>
      <div ref={panel} id={id} popover="auto" role="dialog" aria-label="Products"
        className="menu rounded-xl border border-line bg-card p-1 text-ink"
        style={{ width: WIDTH }}
        onBeforeToggle={(e) => { if (e.newState === "open") place(e.currentTarget); }}>
        <ul>
          {PRODUCTS.map((p) => {
            const label = (
              <span>
                <span className="block text-[15px] leading-5">{p.name}</span>
                <span className="block text-[12px] leading-4 text-muted">{p.about}</span>
              </span>
            );
            return (
              <li key={p.name}>
                {p.href ? (
                  <a href={p.href} aria-current={p.current ? "page" : undefined} className={`${row} hover:bg-tile`}
                    onClick={(e) => { if (p.current) { e.preventDefault(); panel.current?.hidePopover(); } }}>
                    {label}
                    {p.current && <Icon name="check" size={14} />}
                  </a>
                ) : (
                  <span aria-disabled="true" className={row}>
                    <span className="opacity-60">{label}</span>
                    <span className="font-mono text-[11px] text-muted">soon</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
