// Names and left-to-right order shared by every chart and picker.
// Charts face the patient: 18–11 then 21–28, 48–41 then 31–38. The order in which
// values are read aloud is separate, and only the moving highlight shows it.
export const positions = ["近心", "正中", "遠心"];
// j is 0 for the cheek side and 1 for the inner side, p the reading order there.
export const sideName = (q, j) => (j ? (q < 3 ? "顎側" : "舌側") : "頰側");
export const siteName = (j, p) => positions[j ? 2 - p : p];
const patientRight = (q) => q === 1 || q === 4;
export const teethAcross = (s) =>
  patientRight(s.q) ? [...s.teeth].reverse() : s.teeth;
// Reading-order indexes of one side's three sites, from left to right on screen.
export const sitesAcross = (q, j) =>
  patientRight(q) !== Boolean(j) ? [2, 1, 0] : [0, 1, 2];
// Which way the highlight moves on screen while this side is read.
export const movesLeft = (q, j) => sitesAcross(q, j)[0] === 2;
