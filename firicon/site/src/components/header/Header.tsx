import { GitHubPill } from "@/components/header/GitHubPill";
import { Logo } from "@/components/header/Logo";
import { Neck } from "@/components/header/Neck";
import { ThemeSwitch } from "@/components/header/ThemeSwitch";

/** The top bar: logo, the search (passed in) joined to the GitHub link, and the theme switch. */
export function Header({ children }: { children: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 bg-page/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-4 px-4 sm:px-6">
        <Logo />
        <div className="relative flex min-w-0 flex-1 items-center lg:max-w-[920px]">
          {children}
          <Neck />
          <GitHubPill />
        </div>
        <ThemeSwitch />
      </div>
    </header>
  );
}
