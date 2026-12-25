/* Builds the cards and keeps their charts alive: a new tab, menu choice or shuffle moves them to the new numbers. */
import { mountChart } from "../../dist/index.js";
import * as money from "./cards-money.js";
import * as extra from "./cards-new.js";
import * as flow from "./cards-flow.js";
import * as kpi from "./cards-kpi.js";
import * as more from "./cards-more.js";
import * as people from "./cards-people.js";
import { COMMON } from "./colours.js";
import { paintIcons } from "./icons.js";
import { masonry } from "./masonry.js";
import { live as keepLive, roll } from "./motion.js";
import { menu } from "./ui.js";

const ORDER = [
  money.revenue, people.traffic, money.target, people.signups, kpi.churn, people.trials,
  flow.journey, money.cash, kpi.devices, kpi.requests, extra.signup, flow.margin, extra.price, flow.quota, kpi.countries,
  people.sessions, extra.storage, flow.shipping, people.users, flow.nps, more.top, money.channels, more.upgrades, kpi.basket,
  more.busy, extra.profit, money.cost, money.mix, people.duration, kpi.tickets, flow.season, extra.orders, more.customers,
  kpi.uptime, flow.teams, extra.speed, more.goals, flow.delivery, kpi.rating, more.score,
];

const make = (tag, className, text) => {
  const el = Object.assign(document.createElement(tag), { className: className ?? "" });
  if (text !== undefined) el.textContent = text;
  return el;
};
const key = (list, className) => {
  const ul = make("ul", `key ${className ?? ""}`);
  ul.append(...list.map(([name, colour]) => {
    const li = make("li");
    const dot = make("i");
    dot.style.background = colour;
    li.append(dot, name);
    return li;
  }));
  return ul;
};
export const optionsOf = (chart) => ({ ...COMMON, ...chart.options });

function card(spec, onOpen) {
  const state = { choice: (spec.tabs ?? spec.menu)?.[spec.tabs ? (spec.id === "trials" ? 1 : 0) : 0], seed: 0 };
  const el = make("article", "card");
  const body = make("div", "body");
  const head = make("header");
  head.innerHTML = `<span data-icon="${spec.icon}"></span><h2></h2>`;
  head.lastChild.textContent = spec.title;
  if (spec.menu) {
    head.append(menu(`${spec.title} period`, spec.menu, state.choice, (choice) => { state.choice = choice; draw(); }));
  }
  const open = make("button", "open");
  open.type = "button";
  open.setAttribute("aria-label", `Open ${spec.title}`);
  open.innerHTML = '<span data-icon="arrow-up-right"></span>';
  head.append(open);
  body.append(head);
  if (spec.tabs) {
    const tabs = make("div", "tabs");
    tabs.append(...spec.tabs.map((name) => {
      const tab = make("button", "", name);
      tab.type = "button";
      tab.setAttribute("aria-pressed", name === state.choice);
      tab.onclick = () => {
        state.choice = name;
        for (const other of tabs.children) other.setAttribute("aria-pressed", other === tab);
        draw();
      };
      return tab;
    }));
    body.append(tabs);
  }

  const first = spec.view(state.choice, 0);
  const text = make("div");
  const label = make("p", "label");
  const value = make("p", "value");
  text.append(...(first.label ? [label, value] : []));
  const boxes = first.charts.map(() => make("div", "chart"));
  if (first.keyTop) body.append(key(first.keyTop, "top"));
  if (first.side) {
    const side = make("div", "side");
    text.append(key(first.key));
    side.append(text, ...boxes);
    body.append(side);
  } else body.append(text, ...boxes, ...(first.key ? [key(first.key)] : []));
  el.append(body);
  const footer = first.footer && make("footer");
  if (footer) el.append(footer);
  paintIcons(el);

  let view = first;
  let charts = [];
  const number = make("span");
  function write() {
    label.textContent = view.label ?? "";
    if (!number.isConnected) value.replaceChildren(number);
    roll(number, view.value ?? "");
    value.replaceChildren(number, ...(view.after ? [make("small", "", view.after)] : []), ...(view.delta ? [make("span", view.good ? "badge" : "badge bad", view.delta)] : []));
    if (footer) footer.replaceChildren(make("span", "", view.footer[0]), make("b", "", view.footer[1]));
  }
  function draw(advance) {
    view = spec.view(state.choice, state.seed, advance);
    write();
    view.charts.forEach((chart, i) => charts[i].update(optionsOf(chart), chart.type));
  }
  if (spec.live) head.insertBefore(keepLive(spec.title, el, () => draw(true)), open);
  write();
  open.onclick = () => onOpen(spec, view);
  return {
    el,
    wide: spec.wide === true,
    words: `${spec.title} ${first.charts.map((c) => c.type).join(" ")}`.toLowerCase(),
    types: first.charts.map((c) => c.type),
    // called once the card is on the page, so the chart knows how wide it is
    start() {
      charts = view.charts.map((chart, i) => {
        boxes[i].setAttribute("aria-label", `${spec.title} chart`);
        return mountChart(boxes[i], chart.type, optionsOf(chart));
      });
    },
    shuffle(seed) { state.seed = seed; draw(); },
  };
}

export function board(box, onOpen) {
  const cards = ORDER.map((spec) => card(spec, onOpen));
  box.append(...cards.map((c) => c.el));
  const wall = masonry(box, cards);
  wall.arrange(); // first the widths, so each chart draws once at its real size
  for (const c of cards) c.start();
  wall.arrange();
  requestAnimationFrame(() => box.classList.add("placed")); // from now on cards glide
  return { cards, wall };
}
