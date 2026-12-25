import { GitHubPill } from "@/components/header/GitHubPill";
import { Logo } from "@/components/header/Logo";
import { Neck } from "@/components/header/Neck";
import { ShuffleButton } from "@/components/header/ShuffleButton";
import { ThemeSwitch } from "@/components/header/ThemeSwitch";

/** The top bar, the same on all three sites: logo, the search (passed in) joined to shuffle, the theme switch and GitHub. */
export function Header({ onShuffle, children }: { onShuffle: () => void; children: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 bg-page/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1760px] items-center gap-2 px-2.5 sm:gap-4 sm:px-6 lg:gap-6">
        <Logo />
        <div className="relative flex max-w-[920px] min-w-0 flex-1 items-center">
          {children}
          <Neck />
          <ShuffleButton onClick={onShuffle} />
        </div>
        <ThemeSwitch />
        <GitHubPill />
      </div>
    </header>
  );
}
