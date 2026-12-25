/* Users, signups, trials and sessions. */
import { BLUE, CYAN, NAVY, PALE } from "./colours.js";
import { DAYS, change, quantile, rows, shaker, short, signed, sum, whole } from "./data.js";

export const users = {
  id: "users", title: "Active Users", icon: "users",
  view(_, seed) {
    const vary = shaker(seed, 11);
    const now = vary(3482, 0.12);
    const desktop = Math.round(now * vary(0.642, 0.08));
    const bump = (i, at, high) => high * Math.exp(-(((i - at) / 3) ** 2));
    const minutes = Array.from({ length: 56 }, (_, i) => vary(Math.round(8 + (i % 3) + bump(i, 13, 46) + bump(i, 41, 24)), 0.2));
    return {
      label: "Online right now", value: whole(now), delta: signed(change(now, 3297)), good: now >= 3297,
      charts: [
        { type: "bar", options: { data: minutes, axes: false, height: 56, radius: 2 } },
        { type: "split", options: { data: { Desktop: desktop, Mobile: now - desktop }, height: 40, thickness: 6 } },
      ],
      footer: ["Peak today", whole(Math.max(4210, now))],
    };
  },
};

export const signups = {
  id: "signups", title: "Signups vs Last Year", icon: "users",
  view(_, seed) {
    const vary = shaker(seed, 12);
    const year = (list) => list.map((v) => vary(v, 0.2));
    const data = rows(DAYS, "day", { 2026: year([5200, 6400, 4800, 7100, 6200, 3400, 2900]), 2025: year([4100, 5000, 4400, 5600, 5900, 3100, 2200]) });
    return {
      charts: [{ type: "bar", options: { data, x: "day", y: ["2026", "2025"], legend: true, height: 170, radius: 9, thickness: 7 } }],
    };
  },
};

export const trials = {
  id: "trials", title: "Trial Conversion", icon: "repeat", tabs: ["Week", "Month", "Year"],
  view(tab, seed) {
    const vary = shaker(seed, 13 + tab.length);
    const [converted, active, expired] = { Week: [74, 188, 58], Month: [316, 702, 266], Year: [3940, 7310, 3610] }[tab].map((v) => vary(v, 0.2));
    const total = converted + active + expired;
    const share = (v) => Math.round((v / total) * 1000) / 10;
    return {
      side: true, label: "Total trials", value: whole(total),
      charts: [{ type: "ring", options: { data: { Converted: share(converted), "Active trial": share(active), Expired: share(expired) }, max: 100, suffix: "%", legend: false, height: 128, thickness: 6, colors: [BLUE, NAVY, CYAN], center: `${share(converted)}%`, centerLabel: "converted" } }],
      key: [["Converted", BLUE], ["Active trial", NAVY], ["Expired", CYAN]],
    };
  },
};

export const sessions = {
  id: "sessions", title: "Weekly Sessions", icon: "clock", menu: ["This week", "Last week"],
  view(menu, seed) {
    const vary = shaker(seed, 14);
    const weeks = [[3350, 4210, 2900, 4900, 3980, 2860, 2660], [3100, 3900, 2700, 4300, 3700, 2600, 2445], [2900, 3600, 2800, 4000, 3300, 2500, 2300]].map((w) => w.map((v) => vary(v, 0.15)));
    const at = menu === "This week" ? 0 : 1;
    const [now, before] = [weeks[at], weeks[at + 1]];
    const best = DAYS[now.indexOf(Math.max(...now))];
    return {
      label: "Total sessions", value: whole(sum(now)), delta: signed(change(sum(now), sum(before))), good: sum(now) >= sum(before),
      charts: [{ type: "bar", options: { data: rows(DAYS, "day", { sessions: now }), highlight: best, track: true, labels: true, height: 150, radius: 8, thickness: 28, format: (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${v}`) } }],
    };
  },
};

export const duration = {
  id: "duration", title: "Session Duration", icon: "clock", menu: ["30 days", "7 days"],
  view(menu, seed) {
    const vary = shaker(seed, 15);
    const peak = menu === "30 days" ? 2.72 : 2.66;
    // sessions per half minute: most are a few minutes long, with a long tail
    const counts = Array.from({ length: 40 }, (_, i) => vary(Math.round(900 * Math.exp(-((Math.log((i + 0.5) / 2) - peak + 0.85) ** 2) / 0.55)) + 8, 0.12));
    const [low, median, high] = [0.25, 0.5, 0.75].map((q) => quantile(counts, 30, q));
    const name = (i) => (i === 39 ? "19.5m+" : `${i / 2}m`);
    const bins = counts.map((c, i) => ({ length: name(i), share: Math.round((c / sum(counts)) * 1000) / 10 }));
    const clock = (s) => `${Math.floor(Math.round(s) / 60)}m ${Math.round(s) % 60}s`;
    const before = menu === "30 days" ? 458 : 452;
    return {
      label: "Median session", value: clock(median), delta: `${median >= before ? "+" : "−"}${Math.round(Math.abs(median - before))}s`, good: median >= before,
      charts: [{ type: "bar", options: { data: bins, highlight: bins.slice(Math.floor(low / 30), Math.floor(high / 30) + 1).map((b) => b.length), marker: { at: name(Math.floor(median / 30)), text: "Median" }, height: 170, radius: 2, suffix: "%" } }],
    };
  },
};

export const traffic = {
  id: "traffic", wide: true, title: "Website Traffic", icon: "globe", tabs: ["Week", "Month", "Year"],
  view(tab, seed) {
    const vary = shaker(seed, 16 + tab.length);
    const sets = {
      Week: [DAYS, [14200, 16100, 17400, 19800, 24100, 20300, 16500], [12900, 13800, 15600, 17100, 19700, 18200, 15300]],
      Month: [["W1", "W2", "W3", "W4"], [112400, 131800, 126900, 148200], [104300, 117600, 121500, 129900]],
      Year: [["Q1", "Q2", "Q3", "Q4"], [1284000, 1452000, 1398000, 1710000], [1012000, 1180000, 1215000, 1340000]],
    };
    const [names, a, b] = sets[tab];
    const now = a.map((v) => vary(v, 0.15));
    const before = b.map((v) => vary(v, 0.15));
    const top = Math.max(...now);
    return {
      label: "Unique visitors", value: short(sum(now)), delta: signed(change(sum(now), sum(before))), good: sum(now) >= sum(before),
      charts: [{ type: "line", options: { data: rows(names, "when", { "this period": now, before }), legend: false, height: 180, colors: [BLUE, PALE], marker: { at: names[now.indexOf(top)], text: short(top) } } }],
    };
  },
};
