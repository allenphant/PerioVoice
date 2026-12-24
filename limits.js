// When to ask for a second look at a measured site, in mm. Going past a limit
// only turns the site orange. It never stops anyone from saving.
// These are starting values and still need a dentist's opinion.
export const limits = {
  // A pocket of 0 is more often a misheard digit than a reading.
  pdMin: 1,
  pdMax: 12,
  alMax: 15,
  // AL − PD: how far the gum has receded below the crown's edge (CEJ).
  recession: 5,
  // PD − AL: how far the gum covers the crown. Healthy gums cover about 1–3 mm.
  overlap: 3,
};
// Why a site deserves a second look, or "" when it does not.
export function odd({ pd, al }) {
  if (pd == null || al == null) return "";
  const gap = al - pd;
  return [
    pd < limits.pdMin && "PD 是 " + pd,
    pd > limits.pdMax && "PD 超過 " + limits.pdMax,
    al > limits.alMax && "AL 超過 " + limits.alMax,
    gap > limits.recession && "AL 比 PD 多 " + gap,
    -gap > limits.overlap && "PD 比 AL 多 " + -gap,
  ]
    .filter(Boolean)
    .join("、");
}
