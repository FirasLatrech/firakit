import { useCallback, useState } from "react";

/** Copying with feedback: a short message at the bottom, and which icon was just copied. */
export function useCopy() {
  const [toast, setToast] = useState<{ text: string; id: number } | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  const say = useCallback((text: string) => {
    const id = Date.now();
    setToast({ text, id });
    setTimeout(() => setToast((now) => (now?.id === id ? null : now)), 1600);
  }, []);

  const copy = useCallback(async (name: string, text: string, as = "SVG") => {
    try {
      await navigator.clipboard.writeText(text);
      say(`${name} copied as ${as}`);
      setFlash(name);
      setTimeout(() => setFlash((now) => (now === name ? null : now)), 1200);
    } catch {
      say("Your browser blocked the clipboard");
    }
  }, [say]);

  return { toast, flash, say, copy };
}
