import { Icon } from "@/components/Icon";
import { ON_SCREEN_INK } from "@/lib/theme";

const drawn = (svg: string) => ({ __html: svg }); // only ever what readIcon built, or one of our own

/** The new icon, large, and then among five from the set, to see whether it fits. */
export function MadeIcon({ svg }: { svg: string }) {
  return (
    <div className="made" style={{ color: ON_SCREEN_INK }}>
      <span className="made-large" dangerouslySetInnerHTML={drawn(svg)} />
      <div className="made-row" role="img" aria-label="The new icon among icons from the set">
        {["home", "bell", "coffee"].map((name) => <span key={name}><Icon name={name} size={24} /></span>)}
        <span className="new" dangerouslySetInnerHTML={drawn(svg)} />
        {["leaf", "camera", "star"].map((name) => <span key={name}><Icon name={name} size={24} /></span>)}
      </div>
    </div>
  );
}
