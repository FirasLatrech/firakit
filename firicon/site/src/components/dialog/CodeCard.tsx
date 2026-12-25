import { useEffect, useRef, useState } from "react";
import { Highlight } from "@/components/dialog/Highlight";
import { PackageBar } from "@/components/dialog/PackageBar";
import { Icon } from "@/components/Icon";
import { Segmented } from "@/components/Segmented";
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
    <>
      <section className="ed-group code">
        <h3>code</h3>
        <Segmented label="Code format" choices={LANGS} value={lang} onChange={onLang} />
        {lang === "react" && <PackageBar source={source} onSource={onSource} onDone={onDone} />}
        <pre className="source" tabIndex={0} aria-label="Code"><code><Highlight code={code} /></code></pre>
      </section>
      <div className="actions">
        <button type="button" onClick={copy} className="dark" aria-keyshortcuts="Meta+C Control+C" title="⌘C">
          <Icon name={copied ? "check" : "copy"} size={18} />{copied ? "copied" : `copy ${lang}`}
        </button>
        <button type="button" onClick={download} title={`download .${EXT[lang]}`}><Icon name="download" size={18} />.{EXT[lang]}</button>
      </div>
    </>
  );
}
