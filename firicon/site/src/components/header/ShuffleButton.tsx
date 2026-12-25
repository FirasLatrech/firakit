import { Icon } from "@/components/Icon";

/** Deals the icons in another order, to come across ones you would not search for. */
export function ShuffleButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Shuffle the icons"
      className="group relative z-10 flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-tile px-5 text-[15px] hover:bg-tile-hover max-md:ml-1.5 max-md:size-10 max-md:justify-center max-md:p-0">
      <Icon name="shuffle" size={18} className="transition-[rotate,scale] duration-500 ease-spring group-hover:-rotate-12 group-hover:scale-110" />
      <span className="max-md:hidden">shuffle</span>
    </button>
  );
}
