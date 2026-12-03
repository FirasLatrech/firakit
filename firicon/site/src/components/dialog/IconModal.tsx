"use client";

import { useRef, useState } from "react";
import { CodeCard } from "@/components/dialog/CodeCard";
import { Preview, StepButtons } from "@/components/dialog/Preview";
import { Toolbar } from "@/components/dialog/Toolbar";
import { Icon } from "@/components/Icon";
import { categoryOf } from "@/data/icons";
import { type Lang, type Source, codeOf } from "@/lib/code";
import { hexFor } from "@/lib/palette";
import { INK, ON_SCREEN_INK, useTheme } from "@/lib/theme";
import { useDialog } from "@/lib/useDialog";

type Props = {
  name: string; size: number; tone: number; colour: string | null; pos: [number, number];
  onClose: () => void; onDone: (message: string) => void; onPrev: () => void; onNext: () => void;
};

export function IconModal({ name, size: size0, tone: tone0, colour: colour0, pos, onClose, onDone, onPrev, onNext }: Props) {
  const [size, setSize] = useState(size0);
  const [tone, setTone] = useState(tone0);
  const [chosen, setColour] = useState(colour0);
  const [lang, setLang] = useState<Lang>("svg");
  const [source, setSource] = useState<Source>("package");
  const { theme } = useTheme();
  const picked = hexFor(chosen, name); // in the mix, each icon keeps its own colour
  const colour = picked ?? ON_SCREEN_INK; // on screen
  const code = codeOf(name, lang, { size, tone, colour: picked ?? "currentColor" }, source); // ink follows the text around it
  const close = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  useDialog(dialog, close);

  return (
    <div className="modal-scroll fixed inset-0 z-50 flex justify-center overflow-y-auto overscroll-contain p-3 sm:p-6" role="presentation">
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="fade-in fixed inset-0 bg-black/30 backdrop-blur-[3px]" />

      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="modal-name"
        className="modal-in relative my-auto flex h-fit w-full min-w-0 max-w-[680px] flex-col gap-2 rounded-[34px] bg-panel p-2 shadow-[0_40px_100px_-30px_rgb(17_18_20/0.45)]">
        <section className="relative overflow-hidden rounded-[28px] bg-card px-6 pt-6 pb-24 sm:pb-28">
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <h2 id="modal-name" className="font-display text-[22px] leading-tight tracking-tight">{name}</h2>
              <p className="mt-1 text-[15px] text-muted lowercase">two-tone · {categoryOf(name)} · <span className="font-mono text-[13px]">{pos[0]}/{pos[1]}</span></p>
            </div>
            <button ref={close} type="button" onClick={onClose} aria-label="Close"
              className="-mt-1 -mr-1 grid size-10 place-items-center rounded-full text-muted transition-[background-color,color,transform] duration-200 hover:bg-page hover:text-ink active:scale-95">
              <Icon name="x" size={18} />
            </button>
          </div>
          <Preview name={name} tone={tone} colour={colour} />
          <StepButtons onPrev={onPrev} onNext={onNext} />
          <Toolbar name={name} tone={tone} colour={colour} hex={picked ?? INK[theme]} size={size}
            onTone={setTone} onColour={setColour} onSize={setSize} />
        </section>
        <CodeCard name={name} code={code} lang={lang} onLang={setLang} onDone={onDone} source={source} onSource={setSource} />
      </div>
    </div>
  );
}
