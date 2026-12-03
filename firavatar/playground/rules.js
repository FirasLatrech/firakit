/** What has to come off so a part can be seen: [trait, the values that cover it]. */
const EYEWEAR = ["specs", "shades", "darks"];
const HEADWEAR = [["hat", null], ["gear", null], ["wear", ["bow", "cap", "bucket"]]];
const COVERS = {
  hair: HEADWEAR, tone: HEADWEAR,
  eyes: [["glasses", null], ["wear", EYEWEAR]], brows: [["glasses", null], ["wear", EYEWEAR]], mouth: [["wear", ["beard"]]],
};
/** The traits after choosing `value`, taking off whatever would hide it. */
export function chosen(traits, key, value) {
  const next = { ...traits, [key]: value };
  for (const [cover, values] of COVERS[key] ?? []) {
    if (next[cover] && next[cover] !== "none" && (!values || values.includes(next[cover]))) next[cover] = "none";
  }
  return next;
}

