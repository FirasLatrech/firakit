/** The soft neck that joins the search pill to the GitHub pill (same grey, concave sides). It stays put while you search, so the bar keeps its width. */
export function Neck() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 44"
      className="relative z-0 -mx-5 h-11 w-10 shrink-0 fill-tile max-md:hidden"
    >
      <path d="M0 0 H6 C15 0 16 12 20 12 C24 12 25 0 34 0 H40 V44 H34 C25 44 24 32 20 32 C16 32 15 44 6 44 H0 Z" />
    </svg>
  );
}
