"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { EXAMPLES } from "@/components/maker/examples";
import { MadeIcon } from "@/components/maker/MadeIcon";
import { IconTiles } from "@/components/search/parts";
import { named } from "@/data/icons";
import { codeFrom } from "@/lib/code";
import { guide, nameFrom, readIcon } from "@/lib/drawn";
import { paintFor } from "@/lib/palette";
import { savePng } from "@/lib/png";
import { INK, useTheme } from "@/lib/theme";

const START = "Works with any assistant. No key needed.";

/** What is in the box: an answer that is ready, one to correct, or a wish in words. */
function read(text: string): { svg?: string; error?: string } {
  if (!/[<`]/.test(text)) return {};
  try { return { svg: readIcon(text) }; } catch (failed) { return { error: (failed as Error).message }; }
}

/** Create with AI, with one box: describe an icon to copy a prompt for any assistant, or paste its answer to see it. */
export function Maker({ onClose, onOpen, picked, tone }: { onClose: () => void; onOpen: (name: string) => void; picked: string | null; tone: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [asked, setAsked] = useState("");
  const [said, setSaid] = useState("");
  const { theme } = useTheme();
  const { svg, error } = read(text);
  const name = nameFrom(asked);
  const have = svg || error || !text.trim() ? [] : named(text).slice(0, 8); // icons the set already has for it

  useEffect(() => { dialog.current?.showModal(); box.current?.focus(); }, []);

  function type(next: string) {
    setText(next);
    setSaid("");
  }
  async function give(content: string, done: string) {
    try {
      await navigator.clipboard.writeText(content);
      setSaid(done);
      return true;
    } catch {
      setSaid("The browser blocked the clipboard");
      return false;
    }
  }
  async function ask() {
    if (error) return void give(`That icon was refused: ${error}\nPlease send the corrected SVG.`, "Error copied. Send it to your AI.");
    if (!(await give(guide(text.trim()), "Prompt copied. Paste it into your AI."))) return;
    setAsked(text);
    setText("");
  }
  const note = said || error || (svg ? "Ready, in the style of the set" : have.length ? "The set already has these. For another, copy the prompt." : START);

  return (
    <dialog ref={dialog} className="maker" aria-labelledby="maker-title" onClose={onClose} onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="mk-head">
        <h2 id="maker-title">Create with AI</h2>
        {svg && (
          <div className="mk-actions" role="group" aria-label="Copy or save">
            <button type="button" onClick={() => give(codeFrom(svg, name, "react"), "React code copied")}>copy code</button>
            <button type="button" onClick={() => give(svg, "SVG copied")}>SVG</button>
            <button type="button" onClick={() => savePng(svg, INK[theme], 512, `${name}.png`).catch(() => setSaid("The file could not be made"))}>PNG</button>
          </div>
        )}
        <button type="button" onClick={() => dialog.current?.close()} className="close" aria-label="Close"><Icon name="x" size={18} /></button>
      </div>
      {svg ? <MadeIcon svg={svg} /> : have.length ? (
        <IconTiles names={have} paint={(n) => paintFor(picked, n)} tone={tone} onPick={(n) => { dialog.current?.close(); onOpen(n); }} />
      ) : (
        <div className="mk-examples" role="group" aria-label="Examples">
          {Object.entries(EXAMPLES).map(([example, drawing]) => (
            <button key={example} type="button" onClick={() => { type(drawing); setAsked(example); box.current?.focus(); }}>
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawing }} />
              {example}
            </button>
          ))}
        </div>
      )}
      <div className="composer">
        <textarea ref={box} rows={2} spellCheck={false} value={text} onChange={(e) => type(e.target.value)}
          aria-label="Describe an icon, or paste your AI's answer" placeholder={asked ? "Now paste the answer here" : "Describe an icon, or paste your AI's answer"} />
        <div className="composer-foot">
          <p className={`mk-note ${error && !said ? "bad" : ""}`} role="status">{note}</p>
          {!svg && <button type="button" className="mk-prompt" disabled={!text.trim()} onClick={ask}>{error ? "copy error for AI" : "copy prompt"}</button>}
        </div>
      </div>
    </dialog>
  );
}
