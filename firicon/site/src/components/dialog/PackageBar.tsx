import { useState } from "react";
import { Icon } from "@/components/Icon";
import { INSTALL, type Source } from "@/lib/code";

const SOURCES: { id: Source; label: string }[] = [
  { id: "package", label: "use the package" },
  { id: "file", label: "copy the component" },
];

type Props = { source: Source; onSource: (source: Source) => void; onDone: (message: string) => void };

/** Above the React code: where the component comes from, and the install command. */
export function PackageBar({ source, onSource, onDone }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(INSTALL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
      onDone("install command copied");
    } catch {
      onDone("Your browser blocked the clipboard");
    }
  }

  return (
    <>
      <div className="tabs" role="group" aria-label="React code">
        {SOURCES.map((s) => (
          <button key={s.id} type="button" aria-pressed={source === s.id} onClick={() => onSource(s.id)}>{s.label}</button>
        ))}
      </div>
      {source === "package" && (
        <button type="button" onClick={copyInstall} aria-label={`Copy ${INSTALL}`}
          className="flex h-9 shrink-0 items-center gap-2.5 rounded-xl bg-card px-3.5 text-left font-mono text-[12px] hover:bg-tile-hover">
          <span className="text-muted" aria-hidden="true">$</span>
          <code className="min-w-0 flex-1 truncate">{INSTALL}</code>
          <Icon name={copied ? "check" : "copy"} size={15} className="text-muted" />
        </button>
      )}
    </>
  );
}
