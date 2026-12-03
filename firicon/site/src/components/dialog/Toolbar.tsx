import { ColorPicker } from "@/components/colour/ColorPicker";
import { SizeMenu } from "@/components/dialog/SizeMenu";
import { Icon } from "@/components/Icon";

const TONES = [0.2, 0.4, 0.65];

type Props = {
  name: string; tone: number; colour: string; hex: string; size: number;
  onTone: (tone: number) => void; onColour: (hex: string) => void; onSize: (size: number) => void;
};

/** Body tone, colour and size, floating over the preview. */
export function Toolbar({ name, tone, colour, hex, size, onTone, onColour, onSize }: Props) {
  return (
    <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center px-4">
      <div className="flex items-center gap-1 rounded-full border border-line bg-card p-1.5">
        <div className="flex items-center gap-0.5" role="radiogroup" aria-label="Body tone">
          {TONES.map((t) => (
            <button key={t} type="button" role="radio" aria-checked={tone === t} aria-label={`Body at ${Math.round(t * 100)}%`} onClick={() => onTone(t)}
              className={`grid size-11 place-items-center rounded-full transition-[background-color,transform] duration-200 active:scale-95 ${tone === t ? "bg-page" : "hover:bg-page/60"}`}
              style={{ color: colour }}>
              <Icon name={name} size={20} opacity={t} />
            </button>
          ))}
        </div>
        <span className="mx-0.5 h-6 w-px bg-line sm:mx-1" aria-hidden="true" />
        <ColorPicker value={hex} label="Change colour" onChange={onColour}
          className="relative grid size-11 place-items-center rounded-full transition-colors hover:bg-page">
          <span className="size-6 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]" style={{ background: colour }} />
        </ColorPicker>
        <SizeMenu size={size} onChange={onSize} />
        <span className="hidden h-11 items-center px-3 font-mono text-[15px] text-muted sm:flex" aria-live="polite">{Math.round(tone * 100)}%</span>
      </div>
    </div>
  );
}
