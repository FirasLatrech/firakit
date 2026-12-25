"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

type Choice = { value: string; label: string };

/** A dropdown: a button, and a list that opens under it. The arrow keys walk through it. */
export function Menu({ label, choices, value, onChange }: { label: string; choices: Choice[]; value: string; onChange: (value: string) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const shown = choices.find((c) => c.value === value)?.label ?? label;

  function place(el: HTMLElement) {
    const at = trigger.current!.getBoundingClientRect();
    const below = at.bottom + 6 + el.offsetHeight < innerHeight;
    el.style.top = `${below ? at.bottom + 6 : at.top - 6 - el.offsetHeight}px`;
    el.style.left = `${Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, at.left))}px`;
    el.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  }

  // a list left behind by a scrolling page would float over the wrong place
  useEffect(() => {
    if (!open) return;
    const hide = () => list.current?.hidePopover();
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, [open]);

  function onKey(e: React.KeyboardEvent<HTMLDivElement>) {
    const items = [...e.currentTarget.children] as HTMLElement[];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
    if (e.key === "Tab") list.current?.hidePopover();
    if (to === undefined) return;
    e.preventDefault();
    items[(to + items.length) % items.length].focus();
  }

  return (
    <>
      <button ref={trigger} type="button" popoverTarget={id} className="menu-button" aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${shown}`}>
        <span>{shown}</span>
        <Icon name="chevron-down" size={13} />
      </button>
      <div ref={list} id={id} popover="auto" role="listbox" aria-label={label} className="menu-list" onKeyDown={onKey}
        onToggle={(e) => { setOpen(e.newState === "open"); if (e.newState === "open") place(e.currentTarget); }}>
        {choices.map((c) => (
          <button key={c.value} type="button" role="option" aria-selected={c.value === value}
            onClick={() => { list.current?.hidePopover(); trigger.current?.focus(); onChange(c.value); }}>
            <span>{c.label}</span>
            <Icon name="check" size={14} />
          </button>
        ))}
      </div>
    </>
  );
}
