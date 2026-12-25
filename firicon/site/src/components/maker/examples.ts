/** Four icons that are not in the set, drawn by its rules: what an answer looks like. */
const icon = (inside: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">${inside}</svg>`;
const lines = (...paths: string[]) =>
  `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths.map((d) => `<path d="${d}"/>`).join("")}</g>`;

export const EXAMPLES = {
  ghost: icon('<path d="M5.5 18.8 V11 a6.5 6.5 0 0 1 13 0 V18.8 l-2.4 -1.9 L14 18.8 L12 16.9 L10 18.8 L7.9 16.9 Z" fill="currentColor" opacity="0.4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9.6" cy="11" r="1.4" fill="currentColor"/><circle cx="14.4" cy="11" r="1.4" fill="currentColor"/>'),
  donut: icon(`<path d="M12 3 a9 9 0 1 0 0 18 a9 9 0 1 0 0 -18 Z M12 9 a3 3 0 1 1 0 6 a3 3 0 1 1 0 -6 Z" fill="currentColor" fill-rule="evenodd" opacity="0.4"/>${lines("M8 6.6 l0.7 1", "M15 6 l-0.4 1.1", "M18.2 11.6 l-1.1 0.4", "M15.8 17 l-0.8 -0.9", "M9.2 17.4 l0.4 -1.1", "M5.8 12.6 l1.1 -0.2")}`),
  kite: icon(`<path d="M12.5 4 L18.5 9.5 L12.5 16.5 L6.5 9.5 Z" fill="currentColor" opacity="0.4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>${lines("M12.5 4 V16.5", "M6.5 9.5 H18.5", "M12.5 17 c0 2.6 -3 1 -4 3.4")}`),
  balloon: icon(`<path d="M12 3 a6.8 6.8 0 0 1 6.8 6.8 c0 4 -3.6 7 -6.8 7 s-6.8 -3 -6.8 -7 A6.8 6.8 0 0 1 12 3 Z" fill="currentColor" opacity="0.4"/>${lines("M8.6 9.6 a3.4 3.4 0 0 1 3 -3.2", "M12 17 c0 1.8 -1.6 1.6 -1.6 3.6")}`),
};
