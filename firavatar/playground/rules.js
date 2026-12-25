/** What has to come off so a part can be seen: [trait, the values that cover it]. */
const EYEWEAR = ["specs", "shades", "darks"];
const HEADWEAR = [["hat", null], ["gear", null], ["wear", ["bow", "cap", "bucket"]]];
const COVERS = {
  hair: HEADWEAR, tone: HEADWEAR,
  eyes: [["glasses", null], ["wear", EYEWEAR]], brows: [["glasses", null], ["wear", EYEWEAR]], mouth: [["wear", ["beard"]]],
};
const covered = (traits, [cover, values]) => traits[cover] && traits[cover] !== "none" && (!values || values.includes(traits[cover]));

/** Is this part out of sight, under a hat for example? */
export const hides = (traits, key) => (COVERS[key] ?? []).some((by) => covered(traits, by));

/** The traits after choosing `value`, taking off whatever would hide it. */
export function chosen(traits, key, value) {
  const next = { ...traits, [key]: value };
  for (const by of COVERS[key] ?? []) if (covered(next, by)) next[by[0]] = "none";
  return next;
}
