/* Small cards: one number each, a live feed, and a few everyday lists. */
import { BLUE, CYAN, MIST, PALE, SOFT } from "./colours.js";
import { DAYS, change, money, rows, shaker, signed, sum, whole } from "./data.js";

/** A number with its recent history. `down` says that falling is the good news. */
function figure(id, title, icon, label, history, write, { down = false, type = "area", curve } = {}) {
  return {
    id, title, icon,
    view(_, seed) {
      const vary = shaker(seed, id.length * 13 + history[0]);
      const list = history.map((v) => vary(v, 0.1));
      const [before, now] = list.slice(-2);
      return {
        label, value: write(now), delta: signed(change(now, before)), good: down ? now <= before : now >= before,
        charts: [{ type, options: { data: list, axes: false, height: 70, curve } }],
      };
    },
  };
}

export const churn = figure("churn", "Churn Rate", "users", "Customers lost this month", [3.4, 3.1, 3.3, 2.9, 3.0, 2.6, 2.7, 2.4], (v) => `${v.toFixed(1)}%`, { down: true });
export const basket = figure("basket", "Order Value", "cart", "Average order", [64, 66, 63, 71, 71, 74, 79, 82], (v) => money(v, 2), { type: "line", curve: "step" });
export const rating = figure("rating", "App Rating", "star", "Average of all reviews", [4.3, 4.4, 4.3, 4.5, 4.6, 4.5, 4.6, 4.7], (v) => `${Math.min(5, v).toFixed(1)} / 5`, { type: "line" });

let tick = 0;
export const requests = {
  id: "requests", wide: true, title: "Live Requests", icon: "bolt", live: true,
  view(_, seed, advance) {
    if (advance) tick += 1;
    const vary = shaker(seed, 51);
    // every second has its own number, so a bar keeps its height as it moves to the left
    const data = Array.from({ length: 28 }, (_, i) => {
      const at = tick + i;
      return { at: String(at), "requests a second": vary(Math.round(420 + 130 * Math.sin(at / 3.1) + 80 * Math.sin(at / 1.3) + ((at * 53) % 70)), 0.1) };
    });
    return {
      label: "Requests a second", value: whole(data.at(-1)["requests a second"]),
      charts: [{ type: "bar", options: { data, x: "at", axes: false, height: 90, radius: 3, highlight: data.at(-1).at } }],
    };
  },
};

export const countries = {
  id: "countries", title: "Top Countries", icon: "globe",
  view(_, seed) {
    const vary = shaker(seed, 52);
    const names = ["Tunisia", "France", "Germany", "Canada", "Morocco"];
    const values = [8420, 6110, 4380, 3020, 2210].map((v) => vary(v, 0.2));
    const data = names.map((name, i) => ({ name, value: values[i] })).sort((a, b) => b.value - a.value);
    return { charts: [{ type: "rank", options: { data, height: 182, thickness: 28, colors: [BLUE, SOFT, PALE, "var(--light)", MIST], onColors: ["var(--on1)", "var(--on1)", "var(--on3)", "#0e1a3a", "var(--ink)"] } }] };
  },
};

export const devices = {
  id: "devices", title: "Devices", icon: "smartphone",
  view(_, seed) {
    const vary = shaker(seed, 53);
    const data = { Phone: vary(5820), Laptop: vary(3140), Tablet: vary(760) };
    return { charts: [{ type: "donut", options: { data, height: 230, hole: 0.72 } }] };
  },
};

export const tickets = {
  id: "tickets", title: "Support Tickets", icon: "ticket",
  view(_, seed) {
    const vary = shaker(seed, 54);
    const list = (v) => v.map((n) => vary(n, 0.3));
    const data = rows(["Billing", "Login", "Bugs", "How to"], "topic", { Solved: list([42, 58, 31, 66]), Open: list([9, 6, 18, 11]) });
    const [solved, open] = ["Solved", "Open"].map((k) => sum(data.map((d) => d[k])));
    return {
      label: "Solved", value: `${Math.round((solved / (solved + open)) * 100)}%`,
      charts: [{ type: "bar", options: { data, stacked: true, horizontal: true, height: 170, radius: 6, thickness: 18, colors: [BLUE, CYAN] } }],
    };
  },
};

export const uptime = {
  id: "uptime", title: "Uptime", icon: "server",
  view(_, seed) {
    const vary = shaker(seed, 55);
    const data = Array.from({ length: 30 }, (_, i) => ({ day: `day ${i + 1}`, "% up": Math.min(100, [97.1, 98.4][i === 11 ? 0 : i === 22 ? 1 : -1] ?? 100 - vary((i * 7) % 3, 0.5) / 20) }));
    const average = sum(data.map((d) => d["% up"])) / data.length;
    const weak = data.filter((d) => d["% up"] < 99).map((d) => d.day);
    return {
      label: "Last 30 days", value: `${average.toFixed(2)}%`,
      charts: [{ type: "bar", options: { data, x: "day", axes: false, height: 60, radius: 3, min: 95, highlight: weak.length ? weak : undefined, suffix: "%", colors: [BLUE] } }],
    };
  },
};
