"use client";

import { useId, useRef } from "react";
import { Icon } from "@/components/Icon";
import { type MARKS, Mark } from "@/components/header/marks";

const WIDTH = 228;

/** Where firavatar is served; NEXT_PUBLIC_FIRAVATAR_URL points a fork or a local run elsewhere. */
const FIRAVATAR_URL = process.env.NEXT_PUBLIC_FIRAVATAR_URL ?? "https://firavatar.vercel.app/";

const PRODUCTS: { name: keyof typeof MARKS; about: string; href: string; current?: boolean }[] = [
  { name: "firicon", about: "icons", href: "/", current: true },
  { name: "firavatar", about: "avatars", href: FIRAVATAR_URL },
  { name: "firchart", about: "charts", href: "https://firchart.vercel.app/" },
];

/** The arrow beside the logo: opens the list of products. The up and down keys walk through it. */
export function ProductSwitcher() {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  function place(el: HTMLElement) {
    const at = trigger.current!.getBoundingClientRect();
    el.style.left = `${Math.max(Math.min(at.right - 190, innerWidth - WIDTH - 8), 8)}px`;
    el.style.top = `${at.bottom + 8}px`;
  }

  function onKey(e: React.KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step || !panel.current?.matches(":popover-open")) return;
    e.preventDefault();
    const links = [...panel.current.querySelectorAll("a")];
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    links[at < 0 ? (step > 0 ? 0 : links.length - 1) : (at + step + links.length) % links.length].focus();
  }

  return (
    <div onKeyDown={onKey}>
      <button ref={trigger} type="button" popoverTarget={id} aria-label="Switch product"
        className="arrow grid h-8 w-6 shrink-0 place-items-center rounded-lg text-muted hover:bg-tile hover:text-ink sm:w-8">
        <Icon name="chevron-down" size={18} />
      </button>
      <nav ref={panel} id={id} popover="auto" aria-label="Products" className="products"
        onBeforeToggle={(e) => { if (e.newState === "open") place(e.currentTarget); }}>
        {PRODUCTS.map((p) => (
          <a key={p.name} href={p.href} aria-current={p.current ? "page" : undefined}
            onClick={(e) => { if (p.current) { e.preventDefault(); panel.current?.hidePopover(); } }}>
            <Mark of={p.name} face="var(--face)" className="text-accent" />
            <span>{p.name}<small>{p.about}</small></span>
            {p.current && <Icon name="check" size={15} className="tick" />}
          </a>
        ))}
      </nav>
    </div>
  );
}
