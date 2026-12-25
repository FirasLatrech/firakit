/* Revenue, targets, cost and cash. */
import { BLUE, CYAN, MIST, NAVY, PALE } from "./colours.js";
import { MONTHS, change, money, rows, shaker, signed, sum, whole } from "./data.js";

export const revenue = {
  id: "revenue", title: "Monthly Revenue", icon: "dollar",
  view(_, seed) {
    const vary = shaker(seed, 1);
    const mrr = [48200, 52900, 50100, 58400, 55600, 63900, 61200, 69800, 66700, 74960, 84250].map((v) => vary(v, 0.08));
    const [before, now] = mrr.slice(-2);
    return {
      label: "Total MRR", value: money(now), delta: signed(change(now, before)), good: now >= before,
      charts: [{ type: "area", options: { data: mrr, axes: false, height: 84, prefix: "$" } }],
      footer: ["vs. last month", money(before)],
    };
  },
};

export const target = {
  id: "target", title: "Quarterly Target", icon: "calendar",
  view(_, seed) {
    const closed = shaker(seed, 2)(412000, 0.15);
    const goal = 500000;
    return {
      label: "Closed revenue, Q3 2026", value: money(closed), after: `/ $${goal / 1000}K`,
      charts: [{ type: "progress", options: { data: { "Progress to goal": (closed / goal) * 100 }, max: 100, height: 40, format: (v) => `${Math.round(v)}%` } }],
    };
  },
};

export const cost = {
  id: "cost", title: "Acquisition Cost", icon: "target", menu: ["Monthly", "Quarterly"],
  view(menu, seed) {
    const vary = shaker(seed, 3);
    const [now, before, industry] = (menu === "Monthly" ? [42.1, 45.2, 50.0] : [43.6, 46.9, 50.0]).map((v) => vary(v, 0.1));
    return {
      label: "Blended CAC", value: money(now, 2), delta: signed(change(now, before)), good: now <= before, // a lower cost is the good news
      charts: [{ type: "progress", options: { data: { "This period": now, "Last period": before, "Industry avg.": industry }, height: 112, thickness: 8, colors: [BLUE, PALE, NAVY], format: (v) => `$${v.toFixed(2)}` } }],
    };
  },
};

export const cash = {
  id: "cash", wide: true, title: "Net Cash Flow", icon: "trending-up",
  view(_, seed) {
    const vary = shaker(seed, 4);
    const flow = [12, 18, -9, 22, 15, -12, 26, -5, 30, 31].map((v) => vary(v, 0.35));
    const before = 105;
    const net = sum(flow);
    return {
      label: "Last 10 months", value: `${net < 0 ? "−" : "+"}$${whole(Math.abs(net))}K`, delta: signed(change(net, before), 0), good: net >= before,
      charts: [{ type: "bar", options: { data: rows(MONTHS.slice(2), "month", { "net flow": flow }), height: 160, radius: 3, thickness: 12, negative: CYAN, format: (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}K` } }],
      key: [["Inflow", BLUE], ["Outflow", CYAN]],
    };
  },
};

export const channels = {
  id: "channels", wide: true, title: "Traffic by Channel", icon: "layers", menu: ["6 months", "3 months"],
  view(menu, seed) {
    const vary = shaker(seed, 5);
    const n = menu === "6 months" ? 6 : 3;
    const series = (list) => list.map((v) => vary(v, 0.2)).slice(-n);
    const data = rows(MONTHS.slice(0, 6).slice(-n), "month", {
      Organic: series([18000, 19500, 21000, 23500, 26000, 29000]),
      Paid: series([9000, 10500, 9800, 12500, 12000, 14500]),
      Referral: series([5000, 6500, 7200, 8000, 9500, 10500]),
    });
    return {
      charts: [{ type: "bar", options: { data, stacked: true, legend: false, height: 190, radius: 6, thickness: 22 } }],
      key: [["Organic", BLUE], ["Paid", CYAN], ["Referral", PALE]],
    };
  },
};

export const mix = {
  id: "mix", title: "Revenue Mix", icon: "pie-chart",
  view(_, seed) {
    const vary = shaker(seed, 6);
    const data = { Pro: vary(46200), Team: vary(27900), Starter: vary(10150) };
    return {
      charts: [{ type: "donut", options: { data, height: 250, prefix: "$", colors: [BLUE, CYAN, PALE, MIST], center: `$${(sum(Object.values(data)) / 1000).toFixed(1)}K`, centerLabel: "total" } }],
    };
  },
};
