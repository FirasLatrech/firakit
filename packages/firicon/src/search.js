import { aliases, bodies, categories } from "./data.js";

export const iconNames = Object.keys(bodies);
export const categoryNames = [...new Set(Object.values(categories))];
export const categoryOf = (name) => (Object.hasOwn(categories, name) ? categories[name] : "Interface");
export const componentName = (name) => name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase()) + "Icon";

function matches(name, term) {
  const words = term.replace(/-/g, " ");
  return (
    name.includes(term) ||
    name.replace(/-/g, " ").includes(words) ||
    (Object.hasOwn(aliases, name) && ` ${aliases[name]}`.includes(` ${words}`)) ||
    categoryOf(name).toLowerCase().startsWith(words)
  );
}

/** Icon names matching what was asked: name matches first, then other words and the category. */
export function searchIcons(query = "", { category, limit = Infinity } = {}) {
  const term = String(query).trim().toLowerCase().replace(/\s+/g, "-");
  const inside = category ? iconNames.filter((n) => categoryOf(n).toLowerCase() === category.toLowerCase()) : iconNames;
  const found = term ? inside.filter((n) => matches(n, term)) : inside;
  const score = (n) => (n === term ? 0 : n.startsWith(term) ? 1 : n.includes(term) ? 2 : 3);
  return (term ? [...found].sort((a, b) => score(a) - score(b)) : found).slice(0, limit);
}
