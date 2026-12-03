import { CategoryNav } from "@/components/sidebar/CategoryNav";
import { ColourPanel } from "@/components/sidebar/ColourPanel";
import { SideScroll } from "@/components/sidebar/SideScroll";
import { SizePanel } from "@/components/sidebar/SizePanel";
import { ToneSlider } from "@/components/sidebar/ToneSlider";
import type { Category } from "@/data/icons";
import { paintFor } from "@/lib/palette";

type Props = {
  sizeIndex: number; onSize: (index: number) => void;
  picked: string | null; onPick: (value: string | null) => void; onPreview: (hex: string) => void;
  tone: number; onTone: (tone: number) => void;
  category: Category; onCategory: (category: Category) => void;
};

export function Sidebar(p: Props) {
  return (
    <aside className="lg:sticky lg:top-[84px] lg:self-start">
      <SideScroll>
        <div className="flex flex-col gap-3 lg:pb-2">
          <SizePanel index={p.sizeIndex} onChange={p.onSize} colour={paintFor(p.picked, "home")} tone={p.tone} />
          <ColourPanel picked={p.picked} onPick={p.onPick} onPreview={p.onPreview} />
          <ToneSlider tone={p.tone} onChange={p.onTone} />
          <CategoryNav cat={p.category} onChange={p.onCategory} />
        </div>
      </SideScroll>
    </aside>
  );
}
