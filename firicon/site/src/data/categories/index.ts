import { MEMBERS_A } from "./members-a";

export const CATEGORIES = [
  "All", "Interface", "Arrows", "Files", "Users", "Finance", "Media", "Devices", "Commerce",
  "Time", "Travel", "Health", "Editor", "Security", "Dev", "Chat", "Charts", "Nature",
] as const;

export type Category = (typeof CATEGORIES)[number];

const BY_NAME = new Map<string, Exclude<Category, "All">>(
  Object.entries({ ...MEMBERS_A }).flatMap(([category, words]) =>
    words.trim().split(/\s+/).map((name) => [name, category as Exclude<Category, "All">] as const),
  ),
);

/** An icon that is in no list counts as Interface; scripts/check.py reports it. */
export const categoryOf = (name: string) => BY_NAME.get(name) ?? "Interface";
