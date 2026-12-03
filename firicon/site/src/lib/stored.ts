import { useMemo, useSyncExternalStore } from "react";

/** A short list of strings kept in localStorage, newest first, shared by everything that reads it. */
export function storedList(key: string, limit: number) {
  const event = `${key}-change`;
  const read = () => { try { return localStorage.getItem(key) ?? "[]"; } catch { return "[]"; } };
  const parse = (raw: string): string[] => {
    try {
      const value: unknown = JSON.parse(raw);
      return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
    } catch { return []; }
  };
  function write(items: string[]) {
    try { localStorage.setItem(key, JSON.stringify(items.slice(0, limit))); } catch {}
    window.dispatchEvent(new Event(event));
  }
  function watch(onChange: () => void) {
    window.addEventListener(event, onChange);
    window.addEventListener("storage", onChange);
    return () => { window.removeEventListener(event, onChange); window.removeEventListener("storage", onChange); };
  }
  return {
    clear: () => write([]),
    add: (item: string) => write([item, ...parse(read()).filter((i) => i !== item)]),
    useItems() {
      const raw = useSyncExternalStore(watch, read, () => "[]");
      return useMemo(() => parse(raw), [raw]);
    },
  };
}

export const recentIcons = storedList("firicon-recent", 8);
export const madeColours = storedList("firicon-made-colours", 6);
