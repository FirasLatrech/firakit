import { Icon } from "@/components/Icon";
import { Menu } from "@/components/Menu";
import { Segmented } from "@/components/Segmented";
import { CATEGORIES, type Category, FAMILIES, type Family, countIn } from "@/data/icons";
import { LANGS, type Lang } from "@/lib/code";

const TABS: Family[] = ["all", ...(Object.keys(FAMILIES) as (keyof typeof FAMILIES)[])];
const CHOICES = CATEGORIES.map((c) => ({ value: c, label: c === "All" ? "all icons" : `${c.toLowerCase()} · ${countIn(c)}` }));

type Props = {
  family: Family; onFamily: (family: Family) => void; category: Category; onCategory: (category: Category) => void;
  count: number; onMake: () => void; format: Lang; onFormat: (format: Lang) => void;
};

/** Above the board: families, how many icons there are, "create with AI", and what copying a tile gives. */
export function Toolbar({ family, onFamily, category, onCategory, count, onMake, format, onFormat }: Props) {
  return (
    <div className="toolbar">
      <Segmented label="Icon family" className="families" choices={TABS} value={category === "All" ? family : null} onChange={onFamily} />
      <div className="narrow"><Menu label="Category" choices={CHOICES} value={category} onChange={(c) => onCategory(c as Category)} /></div>
      <output className="count" aria-live="polite">{count} {count === 1 ? "icon" : "icons"}</output>
      <button type="button" className="make" onClick={onMake}><Icon name="sparkles" size={16} />create with AI</button>
      <Segmented label="Copy a tile as" className="formats" choices={LANGS} value={format} onChange={onFormat}><span aria-hidden="true">copy as</span></Segmented>
    </div>
  );
}
