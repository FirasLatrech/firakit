import { MEMBERS_A } from "./members-a";

export const CATEGORIES = [
  "All", "Interface", "Arrows", "Files", "Users", "Finance", "Media", "Devices", "Commerce",
  "Time", "Travel", "Health", "Editor", "Security", "Dev", "Chat", "Charts", "Nature",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** The categories in four families: the tabs above the board, and the headings in the sidebar. */
export const FAMILIES = {
  basics: ["Interface", "Arrows", "Editor", "Time"],
  work: ["Files", "Users", "Finance", "Commerce", "Charts"],
  tech: ["Devices", "Media", "Dev", "Security", "Chat"],
  world: ["Travel", "Nature", "Health"],
} satisfies Record<string, Category[]> as Record<"basics" | "work" | "tech" | "world", Category[]>;
export type Family = "all" | keyof typeof FAMILIES;

const BY_NAME = new Map<string, Exclude<Category, "All">>(
  Object.entries({ ...MEMBERS_A }).flatMap(([category, words]) =>
    words.trim().split(/\s+/).map((name) => [name, category as Exclude<Category, "All">] as const),
  ),
);

/** An icon that is in no list counts as Interface; scripts/check.py reports it. */
export const categoryOf = (name: string) => BY_NAME.get(name) ?? "Interface";
