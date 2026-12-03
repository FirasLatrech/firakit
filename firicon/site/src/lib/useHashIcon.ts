import { useCallback, useSyncExternalStore } from "react";
import { hasIcon } from "@/data/icons";

const EVENT = "firicon-hash";

function watch(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(EVENT, onChange);
  return () => { window.removeEventListener("hashchange", onChange); window.removeEventListener(EVENT, onChange); };
}

/** The icon named in the address (#name), if the set has it. Anything else in the hash is ignored. */
function read() {
  try {
    const name = decodeURIComponent(location.hash.slice(1));
    return hasIcon(name) ? name : null;
  } catch {
    return null; // a malformed address such as "#%"
  }
}

/** Which icon is open. It lives in the address, so a link or a reload opens it again. */
export function useHashIcon() {
  const open = useSyncExternalStore(watch, read, () => null);
  const show = useCallback((name: string | null) => {
    history.replaceState(null, "", name ? `#${name}` : location.pathname + location.search);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [open, show] as const;
}
