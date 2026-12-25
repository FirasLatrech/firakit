/* Funnel, treemap, waterfall, candlestick, histogram, and a bar chart with a goal. */
import { BLUE, CYAN, MIST, PALE, SOFT } from "./colours.js";
import { DAYS, change, money, rows, shaker, signed, sum, whole } from "./data.js";

export const signup = {
  id: "signup", title: "Signup Funnel", icon: "filter",
  view(_, seed) {
    const vary = shaker(seed, 31);
    const visit = vary(12400, 0.2);
    const account = Math.round(visit * vary(0.38, 0.2));
    const setup = Math.round(account * vary(0.62, 0.2));
    const paid = Math.round(setup * vary(0.31, 0.2));
    return {
      label: "Visit to paid", value: `${((paid / visit) * 100).toFixed(1)}%`,
      charts: [{ type: "funnel", options: { data: { Visited: visit, "Made an account": account, "Finished setup": setup, Paid: paid }, height: 208, thickness: 26 } }],
    };
  },
};

export const storage = {
  id: "storage", title: "Storage Use", icon: "grid",
  view(_, seed) {
    const vary = shaker(seed, 32);
    const data = { Video: vary(420), Images: vary(260), Backups: vary(180), Documents: vary(96), Audio: vary(64), Logs: vary(38), Other: vary(22) };
    return {
      label: "Used of 2 TB", value: `${whole(sum(Object.values(data)))} GB`,
      charts: [{ type: "treemap", options: { data, height: 190, suffix: " GB", colors: [BLUE, CYAN, SOFT, PALE, "var(--light)", MIST, MIST], onColors: ["var(--on1)", "var(--on2)", "var(--on1)", "var(--on3)", "#0e1a3a", "var(--ink)", "var(--ink)"] } }],
    };
  },
};

export const profit = {
  id: "profit", title: "Profit Bridge", icon: "bar-chart",
  view(_, seed) {
    const vary = shaker(seed, 33);
    const data = { Sales: vary(96), Work: vary(34), Cost: -vary(48), Team: -vary(37), Tax: -vary(9) };
    return {
      label: "Net profit, this quarter", value: `$${whole(sum(Object.values(data)))}K`,
      charts: [{ type: "waterfall", options: { data, height: 200, labels: true, negative: CYAN, colors: [BLUE, CYAN, SOFT] } }],
    };
  },
};

export const price = {
  id: "price", wide: true, title: "Share Price", icon: "trending-up", menu: ["14 days", "7 days"],
  view(menu, seed) {
    const vary = shaker(seed, 34);
    let last = 142;
    const all = [3.2, -1.4, 2.1, 4.5, -3.8, -2.2, 1.6, 5.1, 0.8, -2.9, 3.4, 2.6, -1.1, 4.2].map((move, i) => {
      const [open, close] = [last, Math.round((last + vary(move, 0.6)) * 100) / 100];
      last = close;
      return { date: `2026-03-${String(i + 2).padStart(2, "0")}`, open, high: Math.max(open, close) + 1 + (i % 3), low: Math.min(open, close) - 1 - (i % 2), close };
    });
    const data = all.slice(menu === "14 days" ? 0 : -7);
    const [from, to] = [data[0].open, data.at(-1).close];
    return {
      label: "Last close", value: money(to, 2), delta: signed(change(to, from)), good: to >= from,
      charts: [{ type: "candlestick", options: { data, x: "date", height: 170, prefix: "$", negative: CYAN, thickness: 10 } }],
    };
  },
};

export const speed = {
  id: "speed", title: "Response Times", icon: "clock",
  view(_, seed) {
    const vary = shaker(seed, 35);
    // 400 requests in milliseconds: most are quick, a few are slow
    const data = Array.from({ length: 400 }, (_, i) => {
      const u = ((i * 137) % 400 + 0.5) / 400;
      return Math.round(vary(60 - 90 * Math.log(1 - u * 0.985), 0.1));
    });
    const sorted = [...data].sort((a, b) => a - b);
    return {
      label: "95% answer within", value: `${sorted[Math.ceil(sorted.length * 0.95) - 1]} ms`,
      charts: [{ type: "histogram", options: { data, bins: 16, height: 160, suffix: "ms" } }],
    };
  },
};

export const orders = {
  id: "orders", title: "Daily Orders", icon: "target",
  view(_, seed) {
    const vary = shaker(seed, 36);
    const data = rows(DAYS, "day", { orders: [182, 236, 214, 268, 301, 194, 158].map((v) => vary(v, 0.25)) });
    const met = data.filter((d) => d.orders >= 200).length;
    return {
      label: "Days on target", value: `${met} of 7`,
      charts: [{ type: "bar", options: { data, goal: { value: 200, label: "Goal 200" }, highlight: data.filter((d) => d.orders >= 200).map((d) => d.day), height: 170, radius: 6 } }],
    };
  },
};
