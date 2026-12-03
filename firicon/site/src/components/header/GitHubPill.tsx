"use client";

import { Icon } from "@/components/Icon";
import { useEffect, useState } from "react";

/** The project's GitHub repository as "owner/name". Empty until there is one: the pill then shows no count and no link. */
const REPO: string = "FirasLatrech/firakit";

const smooth = "transition-[transform,opacity] duration-500 ease-out-soft";

function useStars() {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    if (!REPO) return;
    const stop = new AbortController();
    fetch(`https://api.github.com/repos/${REPO}`, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((repo) => { if (typeof repo?.stargazers_count === "number") setStars(repo.stargazers_count); })
      .catch(() => {}); // offline or rate limited: the pill stays without a count
    return () => stop.abort();
  }, []);
  return stars;
}

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** GitHub and its star count, at the end of the search bar. */
export function GitHubPill() {
  const stars = useStars();
  const count = stars === null ? "–" : compact.format(stars);
  return (
    <a
      href={REPO ? `https://github.com/${REPO}` : undefined}
      target="_blank" rel="noreferrer"
      aria-label={stars === null ? "GitHub repository" : `GitHub repository, ${stars} stars`}
      title={REPO ? "star on GitHub" : "repository not set yet"}
      className={`group/pill relative z-10 flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-tile px-5 text-[15px] leading-none text-ink hover:bg-tile-hover ${smooth} max-md:hidden`}
    >
      {/* the one mark that is not from our set: GitHub's own logo, so the link is recognised */}
      <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="transition-transform duration-500 ease-spring group-hover/pill:-rotate-12 group-hover/pill:scale-110">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
      </svg>
      github
      <span aria-hidden="true" className="h-4 w-px bg-line" />
      <span className="flex items-center gap-1.5 text-muted transition-colors duration-300 group-hover/pill:text-ink">
        <Icon name="star" size={17} className="transition-[color,transform] duration-500 ease-spring group-hover/pill:rotate-[72deg] group-hover/pill:scale-115 group-hover/pill:text-[#f59e0b]" />
        <span className="font-mono text-[12px] tabular-nums">{count}</span>
      </span>
    </a>
  );
}
