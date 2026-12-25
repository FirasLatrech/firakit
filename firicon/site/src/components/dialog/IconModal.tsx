"use client";

import { useId, useRef, useState } from "react";
import { CodeCard } from "@/components/dialog/CodeCard";
import { Preview, StepButtons } from "@/components/dialog/Preview";
import { Icon } from "@/components/Icon";
import { ColourGrid } from "@/components/sidebar/ColourGrid";
import { SizePicker } from "@/components/sidebar/SizePicker";
import { ToneSlider } from "@/components/sidebar/ToneSlider";
import { categoryOf } from "@/data/icons";
import { type Lang, type Source, codeOf } from "@/lib/code";
import { hexFor } from "@/lib/palette";
import { ON_SCREEN_INK } from "@/lib/theme";
import { useDialog } from "@/lib/useDialog";

type Props = {
  name: string; size: number; tone: number; colour: string | null; format: Lang; pos: [number, number];
  onClose: () => void; onDone: (message: string) => void; onPrev: () => void; onNext: () => void;
};

/** One icon: the picture on the left; its size, tone, colour and code on the right. */
export function IconModal({ name, size: size0, tone: tone0, colour: colour0, format, pos, onClose, onDone, onPrev, onNext }: Props) {
  const [size, setSize] = useState(size0);
  const [tone, setTone] = useState(tone0);
  const [chosen, setColour] = useState(colour0);
  const [lang, setLang] = useState<Lang>(format);
  const [source, setSource] = useState<Source>("package");
  const group = useId();
  const picked = hexFor(chosen, name); // in the mix, each icon keeps its own colour
  const code = codeOf(name, lang, { size, tone, colour: picked ?? "currentColor" }, source); // ink follows the text around it
  const close = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  useDialog(dialog, close);

  return (
    <div className="modal-scroll fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4" role="presentation">
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="fade-in fixed inset-0 bg-black/55 backdrop-blur-[6px]" />

      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="modal-name" className="editor modal-in relative">
        <div className="ed-main">
          <div className="ed-head">
            <div>
              <h2 id="modal-name">{name}</h2>
              <p>two-tone · {categoryOf(name).toLowerCase()} · <span className="font-mono text-[12px]">{pos[0]}/{pos[1]}</span></p>
            </div>
            <button ref={close} type="button" onClick={onClose} aria-label="Close" className="close"><Icon name="x" size={18} /></button>
          </div>
          <div className="ed-stage"><Preview name={name} tone={tone} colour={picked ?? ON_SCREEN_INK} /></div>
          <StepButtons onPrev={onPrev} onNext={onNext} />
        </div>
        <div className="ed-side">
          <section className="ed-group"><h3>size</h3><SizePicker size={size} onChange={setSize} /></section>
          <section className="ed-group">
            <h3>colour</h3>
            <fieldset><legend className="sr-only">Icon colour</legend><ColourGrid group={group} picked={picked} onPick={setColour} className="grid grid-cols-6 gap-0.5" /></fieldset>
            <ToneSlider tone={tone} onChange={setTone} className="rounded-xl bg-card" />
          </section>
          <CodeCard name={name} code={code} lang={lang} onLang={setLang} onDone={onDone} source={source} onSource={setSource} />
        </div>
      </div>
    </div>
  );
}
