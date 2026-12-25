import { CategoryNav } from "@/components/sidebar/CategoryNav";
import { ColourPanel } from "@/components/sidebar/ColourPanel";
import { Panel, Value } from "@/components/sidebar/Panel";
import { SizePicker } from "@/components/sidebar/SizePicker";
import type { Category } from "@/data/icons";

type Props = {
  size: number; onSize: (size: number) => void;
  picked: string | null; onPick: (value: string | null) => void; onPreview: (hex: string) => void;
  tone: number; onTone: (tone: number) => void;
  category: Category; everything: boolean; onCategory: (category: Category) => void;
};

/** Colours and size on top, then every category. The list scrolls by itself; the panels above it never shrink. */
export function Sidebar(p: Props) {
  return (
    <aside className="no-scrollbar flex min-w-0 flex-col gap-3 lg:sticky lg:top-[84px] lg:h-[calc(100dvh-96px)] lg:self-start lg:overflow-y-auto">
      <ColourPanel picked={p.picked} onPick={p.onPick} onPreview={p.onPreview} tone={p.tone} onTone={p.onTone} />
      <Panel title="size" icon="maximize" value={<Value>{p.size} × {p.size}</Value>} className="max-lg:hidden">
        <SizePicker size={p.size} onChange={p.onSize} />
      </Panel>
      <CategoryNav cat={p.everything ? p.category : null} onChange={p.onCategory} />
    </aside>
  );
}
