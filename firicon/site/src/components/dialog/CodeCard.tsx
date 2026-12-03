import { useEffect, useRef, useState } from "react";
import { CopyButton } from "@/components/dialog/CopyButton";
import { Highlight } from "@/components/dialog/Highlight";
import { PackageBar } from "@/components/dialog/PackageBar";
import { Icon } from "@/components/Icon";
import { EXT, LANGS, type Lang, type Source, pascal } from "@/lib/code";

type Props = {
  name: string; code: string; lang: Lang; onLang: (lang: Lang) => void; onDone: (message: string) => void;
  source: Source; onSource: (source: Source) => void;
};

/** The code in the chosen format, with copy (also ⌘C) and download. */
export function CodeCard({ name, code, lang, onLang, onDone, source, onSource }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
      onDone(`${name} copied as ${lang}`);
    } catch {
      onDone("Your browser blocked the clipboard");
    }
  }

  // ⌘C or Ctrl+C copies the code, unless some text is selected
  const copyNow = useRef(copy);
  useEffect(() => { copyNow.current = copy; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "c" || e.shiftKey) return;
      if (window.getSelection()?.toString() || (e.target as HTMLElement)?.closest?.("input:not([type=radio]), textarea")) return;
      e.preventDefault();
      copyNow.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([code], { type: lang === "svg" ? "image/svg+xml" : "text/plain" }));
    const file = lang !== "react" ? name : source === "package" ? `${pascal(name)}Example` : pascal(name);
    a.download = `${file}.${EXT[lang]}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    onDone(`${a.download} saved`);
  }

  return (
    <section className="overflow-hidden rounded-[28px] bg-card">
      <div className="flex items-center gap-1 p-2">
        <div className="no-scrollbar flex min-w-0 flex-1 gap-0.5 overflow-x-auto" role="tablist" aria-label="Code format">
          {LANGS.map((l) => (
            <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => onLang(l)}
              className={`h-10 shrink-0 rounded-[14px] px-3 text-[15px] sm:px-4 transition-[background-color,color] duration-200 ${lang === l ? "bg-page text-ink" : "text-muted hover:text-ink"}`}>
              {l}
            </button>
          ))}
        </div>
        <button type="button" onClick={download} aria-label={`Download as .${EXT[lang]}`} title={`download .${EXT[lang]}`}
          className="grid size-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-page hover:text-ink">
          <Icon name="download" size={20} />
        </button>
        <CopyButton copied={copied} label={lang} onClick={copy} />
      </div>
      {lang === "react" && <PackageBar component={pascal(name)} source={source} onSource={onSource} onDone={onDone} />}
      <pre className="max-h-[220px] overflow-auto px-6 pt-2 pb-6 font-mono text-[13px] leading-[1.9] whitespace-pre-wrap [overflow-wrap:anywhere] text-ink/70 [scrollbar-width:thin]">
        <code><Highlight code={code} /></code>
      </pre>
    </section>
  );
}
