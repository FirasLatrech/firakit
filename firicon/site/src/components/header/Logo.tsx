import { ProductSwitcher } from "@/components/header/ProductSwitcher";
import { Mark } from "@/components/header/marks";

export function Logo() {
  return (
    <div className="brand flex shrink-0 items-center sm:gap-1.5 lg:w-[232px] xl:w-[264px]">
      <a href="#" className="group flex items-center gap-2.5" aria-label="Firicon, home">
        <Mark of="firicon" face="var(--color-page)"
          className="size-[34px] text-accent transition-transform duration-500 ease-spring group-hover:-rotate-[8deg] group-active:scale-95 sm:size-10" />
        <span className="hidden text-[20px] leading-7 font-medium tracking-[-0.02em] sm:inline">firicon</span>
      </a>
      <ProductSwitcher />
    </div>
  );
}
