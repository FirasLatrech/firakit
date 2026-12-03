import { ProductSwitcher } from "@/components/header/ProductSwitcher";

// The Firicon mark: two friendly balls melting into one shape, in the set's two-tone style.
// Back ball (r 6) at 45%, front ball (r 6.2) solid, joined by tangent fillets (r 2.6).
// Faces: the front ball laughs with closed eyes, the back ball smiles calmly.
export const MARK_BLOB =
  "M11.072 6.637 A6.2 6.2 0 1 1 15.027 16.523 A2.6 2.6 0 0 0 12.618 17.431 A6 6 0 1 1 8.702 7.641 A2.6 2.6 0 0 0 11.072 6.637 Z";
export const MARK_BALL = "M9.8 10.4 a6.2 6.2 0 1 0 12.4 0 a6.2 6.2 0 1 0 -12.4 0 Z";
export const FACE_LINES = [
  "M13.4 9.5 q1 -1.3 2 0", // front: happy closed eyes
  "M16.6 9.5 q1 -1.3 2 0",
  "M4.9 14 h1.4", // back: calm eyes
  "M8.3 14 h1.4",
  "M6.1 16.2 q1.1 0.8 2.2 0", // back: small smile
];
export const FACE_FILL = "M14.3 11.8 h3.4 a1.7 1.7 0 0 1 -3.4 0 Z"; // front: open laugh

export function Mark({ className = "", face = "var(--color-accent)" }: { className?: string; face?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={MARK_BLOB} opacity="0.45" />
      <path d={MARK_BALL} />
      <g fill="none" stroke={face} strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        {FACE_LINES.map((d) => <path key={d} d={d} />)}
      </g>
      <path d={FACE_FILL} fill={face} />
    </svg>
  );
}

export function Logo() {
  return (
    <div className="flex shrink-0 items-center gap-1.5 lg:w-[264px]">
      <a href="#" className="group flex items-center gap-2.5" aria-label="Firicon, home">
        <Mark
          className="size-10 text-accent transition-transform duration-500 ease-spring group-hover:-rotate-[8deg] group-active:scale-95"
          face="var(--color-page)"
        />
        <span className="hidden font-display text-[20px] tracking-tight sm:inline">firicon</span>
      </a>
      <ProductSwitcher />
    </div>
  );
}
