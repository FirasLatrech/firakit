/* The project's stars on GitHub, beside the link. Asked for once an hour at most; without an answer there is a dash. */
const KEY = "firakit-stars";
const HOUR = 3600e3;
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function saved() {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; }
}

export async function stars(link) {
  const show = (count) => {
    if (!Number.isInteger(count)) return;
    link.querySelector(".stars b").textContent = compact.format(count);
    link.setAttribute("aria-label", `GitHub repository, ${count} ${count === 1 ? "star" : "stars"}`);
  };
  const last = saved();
  show(last.count);
  if (Date.now() - last.at < HOUR) return;
  try {
    const answer = await fetch(`https://api.github.com/repos/${new URL(link.href).pathname.slice(1)}`);
    if (!answer.ok) return;
    const { stargazers_count: count } = await answer.json();
    show(count);
    localStorage.setItem(KEY, JSON.stringify({ count, at: Date.now() }));
  } catch {} // offline, or no storage: the link works all the same
}
