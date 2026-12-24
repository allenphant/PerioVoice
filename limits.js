// When to ask for a second look at a measured side, in mm. Reaching a limit only
// turns the site orange. It never stops anyone from saving.
// Starting values proposed by an AI in the role of a dentist, not by a dentist.
export const limits = {
  // A pocket of 0 is more often a misheard digit than a reading.
  pdMin: 1,
  pdDeep: 10,
  // Common probes are marked up to 15.
  probe: 15,
  // AL − PD: how far the gum has receded below the crown's edge (CEJ).
  recession: 5,
  // PD − AL: how far the gum covers the crown.
  overlap: 4,
  // How far the gum lies from the CEJ, when that is what was measured.
  margin: 7,
  // Between two neighbouring sites on one side of a tooth.
  step: 5,
};
// Why site p of a side deserves a second look, or "" when it does not. al is the
// loss as shown, which is null while the gum margin is unknown.
export function odd(values, p) {
  const { pd, al = null, margin_mm = null } = values[p];
  if (pd == null) return "";
  const said = al !== null && margin_mm === null,
    gap = said ? al - pd : 0,
    step = Math.max(
      ...[values[p - 1], values[p + 1]].map((a) =>
        a?.pd == null ? 0 : Math.abs(a.pd - pd),
      ),
    );
  return [
    pd < limits.pdMin && "PD 是 " + pd,
    pd >= limits.pdDeep && "PD 有 " + pd,
    al > limits.probe && "AL 超過 " + limits.probe,
    gap >= limits.recession && "AL 比 PD 多 " + gap,
    -gap >= limits.overlap && "PD 比 AL 多 " + -gap,
    margin_mm >= limits.margin && "退縮有 " + margin_mm,
    -margin_mm >= limits.margin && "牙齦蓋過 " + -margin_mm,
    step >= limits.step && "和旁邊的點差 " + step,
  ]
    .filter(Boolean)
    .join("、");
}
