import { useState } from "react";
import { Icon } from "@/components/Icon";
import { INSTALL, type Source } from "@/lib/code";

const SOURCES: { id: Source; label: string }[] = [
  { id: "package", label: "use the package" },
  { id: "file", label: "copy the component" },
];

type Props = { component: string; source: Source; onSource: (source: Source) => void; onDone: (message: string) => void };

/** Above the React code: the component's name, where it comes from, and the install command. */
export function PackageBar({ component, source, onSource, onDone }: Props) {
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
    <div className="flex flex-col gap-2 px-4 pt-1 pb-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-full bg-page p-1" role="group" aria-label="React code">
          {SOURCES.map((s) => (
            <button key={s.id} type="button" aria-pressed={source === s.id} onClick={() => onSource(s.id)}
              className={`h-8 whitespace-nowrap rounded-full px-3 text-[13px] transition-colors ${source === s.id ? "bg-card text-ink shadow-[0_1px_2px_rgb(17_18_20/0.12)]" : "text-muted hover:text-ink"}`}>
              {s.label}
            </button>
          ))}
        </div>
        <code className="px-2 font-mono text-[13px] text-ink">{`<${component} />`}</code>
      </div>
      {source === "package" && (
        <button type="button" onClick={copyInstall} aria-label={`Copy ${INSTALL}`}
          className="flex h-10 items-center gap-3 rounded-2xl border border-line px-4 text-left hover:bg-page">
          <span className="font-mono text-[13px] text-muted" aria-hidden="true">$</span>
          <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-ink">{INSTALL}</code>
          <Icon name={copied ? "check" : "copy"} size={16} className="text-muted" />
        </button>
      )}
    </div>
  );
}
