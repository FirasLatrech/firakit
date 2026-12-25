/* The newer chart types: combo, gauge, calendar, sankey, dumbbell, box plot, bullet and rose. */
import { BLUE, CYAN, MIST, PALE, SOFT } from "./colours.js";
import { MONTHS, change, money, rows, shaker, signed, sum, whole } from "./data.js";

export const margin = {
  id: "margin", wide: true, title: "Revenue and Profit", icon: "bar-chart",
  view(_, seed) {
    const vary = shaker(seed, 41);
    const revenue = [42, 48, 45, 61, 66, 74].map((v) => vary(v, 0.15));
    const profit = revenue.map((v, i) => Math.round(v * [0.29, 0.31, 0.24, 0.36, 0.39, 0.42][i]));
    return {
      label: "Profit margin, 6 months", value: `${((sum(profit) / sum(revenue)) * 100).toFixed(1)}%`,
      charts: [{ type: "combo", options: { data: rows(MONTHS.slice(0, 6), "month", { Revenue: revenue, Profit: profit }), height: 190, prefix: "$", suffix: "K", colors: [PALE, BLUE] } }],
    };
  },
};

export const nps = {
  id: "nps", title: "Promoter Score", icon: "heart",
  view(_, seed) {
    const score = Math.min(100, shaker(seed, 42)(58, 0.35));
    return { charts: [{ type: "gauge", options: { data: { "out of 100": score }, min: -100, max: 100, height: 190, thickness: 18 } }] };
  },
};

export const shipping = {
  id: "shipping", title: "Releases", icon: "git-branch",
  view(_, seed) {
    const vary = shaker(seed, 43);
    const data = Array.from({ length: 154 }, (_, i) => {
      const date = new Date(Date.UTC(2026, 6, 6 + i));
      const busy = date.getUTCDay() % 6 === 0 ? 0 : (i * 37 + (i >> 3)) % 9;
      return { date: date.toISOString().slice(0, 10), releases: Math.max(0, Math.round(vary(busy, 0.6))) };
    });
    return {
      label: "Shipped since July", value: whole(sum(data.map((d) => d.releases))),
      charts: [{ type: "calendar", options: { data, height: 124 } }],
    };
  },
};

export const journey = {
  id: "journey", wide: true, title: "Visitor Journey", icon: "git-branch",
  view(_, seed) {
    const vary = shaker(seed, 44);
    const [search, social, email] = [vary(4200), vary(2100), vary(1300)];
    const site = search + social + email;
    const pricing = Math.round(site * 0.45);
    const docs = Math.round(site * 0.29);
    const [fromPricing, fromDocs] = [Math.round(pricing * vary(0.41, 0.2)), Math.round(docs * vary(0.32, 0.2))];
    const data = [
      ["Search", "Site", search], ["Social", "Site", social], ["Email", "Site", email],
      ["Site", "Pricing", pricing], ["Site", "Docs", docs], ["Site", "Left", site - pricing - docs],
      ["Pricing", "Signup", fromPricing], ["Pricing", "Left", pricing - fromPricing],
      ["Docs", "Signup", fromDocs], ["Docs", "Left", docs - fromDocs],
    ].map(([from, to, value]) => ({ from, to, value }));
    return {
      label: "Visitors who sign up", value: `${(((fromPricing + fromDocs) / site) * 100).toFixed(1)}%`,
      charts: [{ type: "sankey", options: { data, height: 250, colors: [BLUE, CYAN, SOFT, BLUE, SOFT, CYAN, CYAN, PALE] } }],
    };
  },
};

export const teams = {
  id: "teams", title: "Team Growth", icon: "users",
  view(_, seed) {
    const vary = shaker(seed, 45);
    const before = [8, 14, 9, 31, 6].map((v) => vary(v, 0.2));
    const now = [12, 19, 11, 44, 9].map((v) => vary(v, 0.2));
    return {
      label: "People today", value: whole(sum(now)), delta: signed(change(sum(now), sum(before))), good: sum(now) >= sum(before),
      charts: [{ type: "dumbbell", options: { data: rows(["Design", "Sales", "Support", "Engineering", "Marketing"], "team", { 2025: before, 2026: now }), x: "team", y: ["2025", "2026"], height: 200 } }],
    };
  },
};

export const delivery = {
  id: "delivery", title: "Delivery Time", icon: "truck",
  view(_, seed) {
    const vary = shaker(seed, 46);
    const data = ["Tunis", "Sfax", "Sousse", "Bizerte"].flatMap((city, k) =>
      Array.from({ length: 40 }, (_, i) => ({ city, days: vary(Math.round((12 + k * 3 + ((i * 29 + k * 7) % 17) + (i === 3 ? 30 : 0)) / 0.5) / 10, 0.1) })));
    return { charts: [{ type: "boxplot", options: { data, x: "city", y: "days", height: 210, suffix: "d" } }] };
  },
};

export const quota = {
  id: "quota", title: "Sales Quota", icon: "award",
  view(_, seed) {
    const vary = shaker(seed, 47);
    const data = [["Amira", 82, 90], ["Youssef", 56, 80], ["Lina", 104, 95], ["Mehdi", 73, 70]].map(([name, sold, target]) => ({ name, sold: vary(sold, 0.2), target }));
    const met = data.filter((d) => d.sold >= d.target).length;
    return {
      label: "At or above quota", value: `${met} of ${data.length}`,
      charts: [{ type: "bullet", options: { data, height: 200, prefix: "$", suffix: "K", thickness: 14 } }],
    };
  },
};

export const season = {
  id: "season", title: "Orders by Month", icon: "calendar",
  view(_, seed) {
    const vary = shaker(seed, 48);
    const list = [310, 420, 540, 690, 880, 960, 810, 620, 700, 760, 910, 1040].map((v) => vary(v, 0.2));
    const best = MONTHS[list.indexOf(Math.max(...list))];
    return {
      label: "Best month", value: best,
      charts: [{ type: "rose", options: { data: Object.fromEntries(MONTHS.map((m, i) => [m, list[i]])), height: 240, colors: [BLUE, SOFT, PALE, CYAN, "var(--light)", MIST] } }],
    };
  },
};
