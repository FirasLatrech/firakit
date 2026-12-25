/* Channels, plans, and the chart types the money and people cards do not use. */
import { BLUE, CYAN, MIST, NAVY, PALE, SOFT } from "./colours.js";
import { DAYS, MONTHS, rows, shaker } from "./data.js";

export const top = {
  id: "top", title: "Top Channels", icon: "filter", tabs: ["Visits", "Signups", "Revenue"],
  view(tab, seed) {
    const vary = shaker(seed, 20 + tab.length);
    const names = ["Organic search", "Direct", "Referral", "Paid social", "Email", "Partners"];
    const values = { Visits: [4820, 3960, 2710, 2140, 1580, 920], Signups: [640, 590, 310, 420, 260, 90], Revenue: [38200, 29400, 17800, 14100, 11900, 6300] }[tab].map((v) => vary(v, 0.25));
    const data = names.map((name, i) => ({ name, value: values[i] })).sort((a, b) => b.value - a.value);
    return {
      charts: [{ type: "rank", options: { data, height: 210, thickness: 28, prefix: tab === "Revenue" ? "$" : "", colors: [BLUE, SOFT, PALE, CYAN, "var(--light)", MIST], onColors: ["var(--on1)", "var(--on1)", "var(--on3)", "#0e1a3a", "var(--ink)", "var(--ink)"] } }],
    };
  },
};

export const upgrades = {
  id: "upgrades", title: "Plan Upgrades", icon: "layers", menu: ["Q3", "Q2"],
  view(menu, seed) {
    const vary = shaker(seed, 21);
    const list = (v) => v.map((n) => vary(n, 0.25));
    const [first, a, b] = menu === "Q3" ? [6, [42, 55, 61], [18, 24, 31]] : [3, [30, 34, 39], [11, 12, 17]];
    return {
      charts: [{ type: "area", options: { data: rows(MONTHS.slice(first, first + 3), "month", { "To Pro": list(a), "To Team": list(b) }), stacked: true, legend: false, height: 160 } }],
      key: [["To Pro", BLUE], ["To Team", CYAN]],
    };
  },
};

export const goals = {
  id: "goals", title: "Team Goals", icon: "gauge",
  view(_, seed) {
    const vary = shaker(seed, 22);
    return { charts: [{ type: "ring", options: { data: { Shipping: vary(82), Support: vary(64), Hiring: vary(45) }, suffix: "%", height: 230, thickness: 14, colors: [BLUE, CYAN, NAVY] } }] };
  },
};

export const score = {
  id: "score", title: "Product Score", icon: "activity",
  view(_, seed) {
    const vary = shaker(seed, 23);
    const scores = (v) => v.map((n) => Math.min(100, vary(n, 0.2)));
    const data = rows(["Speed", "Design", "Support", "Price", "Docs", "Safety"], "area", { Us: scores([86, 78, 72, 55, 68, 80]), Average: scores([62, 60, 58, 70, 50, 66]) });
    return { charts: [{ type: "radar", options: { data, max: 100, height: 250, colors: [BLUE, CYAN] } }] };
  },
};

export const customers = {
  id: "customers", title: "Customers", icon: "scatter",
  view(_, seed) {
    const vary = shaker(seed, 24);
    const data = Array.from({ length: 28 }, (_, i) => {
      const seats = 4 + ((i * 37) % 60);
      return { name: `Account ${i + 1}`, seats: vary(seats, 0.15), spend: vary(120 + seats * 14 + ((i * 53) % 190), 0.2), tickets: 1 + ((i * 29) % 17), plan: i % 3 ? "Pro" : "Team" };
    });
    return { charts: [{ type: "scatter", options: { data, x: "seats", y: "spend", size: "tickets", group: "plan", height: 240, prefix: "$" } }] };
  },
};

export const busy = {
  id: "busy", title: "Busy Hours", icon: "heatmap",
  view(_, seed) {
    const vary = shaker(seed, 25);
    const hours = ["9h", "11h", "13h", "15h", "17h", "19h"];
    const shape = [42, 78, 55, 88, 64, 30];
    const data = DAYS.slice(0, 5).map((day, d) => ({ day, ...Object.fromEntries(hours.map((h, i) => [h, vary(shape[i] + ((d * 17 + i * 7) % 23) - d * 2, 0.25)])) }));
    return { charts: [{ type: "heat", options: { data, height: 220, colors: BLUE } }] };
  },
};
