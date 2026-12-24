// Names and left-to-right order shared by every chart and picker.
// Charts face the patient: 18–11 then 21–28, 48–41 then 31–38. The order in which
// values are read aloud is separate, and only the moving highlight shows it.
export const positions = ["近心", "正中", "遠心"];
// SOP v3.0 calls the two sides 外側 and 內側, so the screen does too. words.js
// understands 頰側, 顎側, 舌側 and others.
// j is 0 for the outer side and 1 for the inner side, p the reading order there.
export const sideName = (j) => (j ? "內側" : "外側");
export const siteName = (j, p) => positions[j ? 2 - p : p];
// Points at depths that may have been a tooth. When the numbers do not fit, one of
// them is the likely reason.
export const maybeText = (list = []) =>
  list
    .map(
      (a) =>
        "先看 " +
        a.n +
        " " +
        sideName(a.j) +
        siteName(a.j, a.p) +
        "，那一點可能是 " +
        a.tooth +
        " 號牙。",
    )
    .join("");
const patientRight = (q) => q === 1 || q === 4;
export const teethAcross = (s) =>
  patientRight(s.q) ? [...s.teeth].reverse() : s.teeth;
// Reading-order indexes of one side's three sites, from left to right on screen.
export const sitesAcross = (q, j) =>
  patientRight(q) !== Boolean(j) ? [2, 1, 0] : [0, 1, 2];
// Which way the highlight moves on screen while this side is read.
// order is the sites in the order they are read, when that is not the SOP's.
export const movesLeft = (q, j, order = [0, 1, 2]) =>
  sitesAcross(q, j)[0] !== order[0];
