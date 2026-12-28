// The chart itself. Every value belongs to an address: tooth, side and site.
// Where the next number goes is worked out from the route and from what is still
// empty, never from how many numbers were said. A lost number therefore leaves
// a gap at its own tooth.
//
// A site       pd, al, margin_mm, cej, bop, pus. null means not measured.
// A tooth      is_missing, is_implant, grades with their scales, report, and
//              skipped, the sides someone chose to leave empty.
// A section    the teeth one walk covers: a quadrant, or the whole mouth. loose
//              names the faces read since the count was last known to fit. When it
//              stops fitting, any of them can be wrong. Kept with the values. late
//              names those of them that nothing will confirm any more.
import { defaults } from "./scales.js";
import { legsOf } from "./routes.js";
export const sides = ["buccal", "lingual"],
  sites = ["mesial", "mid", "distal"];
const blankTooth = (n) => ({
  quadrant: Math.floor(n / 10),
  tooth: n,
  is_missing: false,
  is_implant: false,
  mobility: null,
  mobility_scale: defaults.mobility,
  furcation: null,
  furcation_scale: defaults.furcation,
  // pair: PD and AL are both said, as in SOP v3.0.
  // pd:   only PD is said. AL follows from the gum margin when that was said too.
  report: "pair",
  measurements: Object.fromEntries(
    sides.map((k, j) => [
      k,
      (j ? [...sites].reverse() : sites).map((site) => ({
        site,
        pd: null,
        al: null,
        // How far the gum has receded below the crown's edge (CEJ). Negative
        // when it covers the crown. Only used with report "pd".
        margin_mm: null,
        // "hidden" when someone looked and the CEJ could not be seen.
        cej: null,
        bop: null,
        pus: null,
      })),
    ]),
  ),
});
export function init(q) {
  return {
    q,
    route: "sop",
    // The part of the route being read, and a tooth to go on from after a jump.
    leg: 0,
    at: null,
    // Sites in the order they were said. Only used to step back.
    h: [],
    teeth: Array.from({ length: 8 }, (_, i) => blankTooth(10 * q + i + 1)),
  };
}
export const route = (s) => s.teeth.filter((t) => !t.is_missing);
export const toothOf = (s, n) => s.teeth.find((t) => t.tooth === +n);
export const face = (t, j) => t.measurements[sides[j]];
export const faces = (t) => [...face(t, 0), ...face(t, 1)];
export const fi = (t) => t.tooth % 10 >= 6 || [14, 24].includes(t.tooth);
export const reportOf = (s) => s.teeth[0].report;
// How many numbers belong to one site.
export const unitOf = (s) => (reportOf(s) === "pd" ? 1 : 2);
// The attachment loss to show, or null when it is not known. PD never stands in
// for it. On an implant the second number is kept, but it is not an AL.
export const loss = (t, a) =>
  t.is_implant || a.pd === null
    ? null
    : t.report === "pd"
      ? a.margin_mm === null
        ? null
        : a.pd + a.margin_mm
      : a.al;
// One side as shown on a chart, with the AL that loss() gives.
export const shownFace = (t, j) =>
  face(t, j).map((a) => ({ ...a, al: loss(t, a) }));
export const isSkipped = (t, j) => !!t.skipped?.includes(sides[j]);

export function legs(s) {
  return legsOf(s.route, s.q).map(({ list, ...leg }) => ({
    ...leg,
    faces: list
      .map(({ n, order }) => ({ t: toothOf(s, n), j: leg.j, order }))
      .filter(({ t }) => !t.is_missing),
  }));
}
// The sites of a side in the order this route reads them.
export const orderOf = (s, n, j) =>
  legsOf(s.route, s.q)
    .find((leg) => leg.j === j && leg.list.some((a) => a.n === +n))
    .list.find((a) => a.n === +n).order;
const left = ({ t, j }) => face(t, j).filter((a) => a.pd === null).length;
const isOpen = (f) => left(f) > 0 && !isSkipped(f.t, f.j);
// Where the next number goes.
//   t, j, p   tooth, side and site. left is how many sites this face still needs
//   wait      this part of the route is read to its end. Say 繞回 to go on
//   gaps      faces that were passed and are still empty
// null means that nothing is left to measure.
export function cursor(s) {
  const all = legs(s),
    { faces } = all[s.leg];
  const from = s.at ? faces.findIndex((f) => f.t.tooth === s.at) : 0;
  const next = faces.slice(Math.max(0, from)).find(isOpen);
  if (next) {
    const p = next.order.find((p) => face(next.t, next.j)[p].pd === null);
    return {
      t: next.t,
      j: next.j,
      p,
      left: left(next),
      order: next.order,
      leg: s.leg,
      wait: false,
      gaps: [],
    };
  }
  const gaps = all
      .slice(0, s.leg + 1)
      .flatMap((leg) => leg.faces.filter(isOpen)),
    more = all.slice(s.leg + 1).some((leg) => leg.faces.some(isOpen));
  if (!gaps.length && !more) return null;
  const end = faces.at(-1) ?? gaps[0];
  return {
    t: end.t,
    j: end.j,
    p: end.order[0],
    left: 0,
    order: end.order,
    leg: s.leg,
    wait: true,
    gaps,
  };
}
// Whether this part of the route is read without a gap.
export const sideFull = (s) => {
  const c = cursor(s);
  return !c || (c.wait && !c.gaps.length);
};
// 0 nothing measured, 1 first part, 2 a later part, 3 complete.
export const phase = (s) =>
  route(s).length && !cursor(s) ? 3 : s.leg ? 2 : s.h.length ? 1 : 0;

// A jump is only remembered while it changes where the next number goes.
export function goTo(s, leg, n) {
  s.leg = leg;
  s.at = null;
  const c = cursor(s);
  if (n && (c?.wait || c?.t.tooth !== n)) s.at = n;
  return s;
}
const blankSite = {
  pd: null,
  al: null,
  margin_mm: null,
  cej: null,
  bop: null,
  pus: null,
};
export function clearFace(s, t, j) {
  for (const a of face(t, j)) Object.assign(a, blankSite);
  setSkipped(t, j, false);
  s.h = s.h.filter((a) => a.n !== t.tooth || a.j !== j);
  setLoose(
    s,
    looseOf(s).filter((k) => k !== faceKey(t.tooth, j)),
  );
}
export const faceKey = (n, j) => n + "-" + j;
export const looseOf = (s) => s.loose ?? [];
export function setLoose(s, list) {
  if (list.length) s.loose = [...new Set(list)];
  else delete s.loose;
  setLate(s, lateOf(s));
}
// The loose faces that no later count can confirm: the last tooth of their side was
// settled by hand, so a lost face would not show any more. Reading them again does.
export const lateOf = (s) => s.late ?? [];
export function setLate(s, list) {
  const loose = looseOf(s),
    kept = [...new Set(list)].filter((k) => loose.includes(k));
  if (kept.length) s.late = kept;
  else delete s.late;
}
export function setSkipped(t, j, on) {
  const list = sides.filter((k, i) => (i === j ? on : isSkipped(t, i)));
  if (list.length) t.skipped = list;
  else delete t.skipped;
}
// Store one site at its address. al is ignored when only PD is reported.
export function setSite(s, t, j, p, { pd, al = null }) {
  const a = face(t, j)[p];
  if (a.pd === null) s.h.push({ n: t.tooth, j, p });
  Object.assign(a, { pd, al: t.report === "pd" ? null : al });
  setSkipped(t, j, false);
}
export const examined = (t) =>
  t.mobility !== null ||
  t.furcation !== null ||
  faces(t).some((a) => a.pd !== null || a.bop !== null || a.pus !== null);
export function setGrade(t, kind, value) {
  t[kind] = value;
  // One number for the whole tooth replaces what was said for each entrance.
  if (kind === "furcation") delete t.furcation_sites;
  // An old file's 0 stops being in doubt once someone records a grade.
  const left = t.unsure?.filter((k) => k !== kind);
  if (left?.length) t.unsure = left;
  else delete t.unsure;
}
// Where a furcation can be entered. The tooth's grade is the highest of them.
export const entrances = (t) =>
  !fi(t)
    ? []
    : t.tooth % 10 < 6
      ? ["mesial", "distal"]
      : t.tooth < 30
        ? ["buccal", "mesial", "distal"]
        : ["buccal", "lingual"];
export function setEntrance(t, where, value) {
  const list = { ...t.furcation_sites };
  if (value === null) delete list[where];
  else list[where] = value;
  const known = Object.values(list);
  setGrade(t, "furcation", known.length ? Math.max(...known) : null);
  if (known.length) t.furcation_sites = list;
}
// Present teeth that still have no grade. Furcation only counts where it applies.
export const ungraded = (s, kind) =>
  route(s).filter(
    (t) =>
      t[kind] === null && (kind === "mobility" || (fi(t) && !t.is_implant)),
  );
export function restNormal(s, kind) {
  for (const t of ungraded(s, kind)) setGrade(t, kind, 0);
  return s;
}
// Empty the tooth but keep what the rest of the chart uses.
export function clearTooth(s, n, missing) {
  const i = s.teeth.findIndex((t) => t.tooth === +n),
    { mobility_scale, furcation_scale, report } = s.teeth[i];
  s.teeth[i] = Object.assign(blankTooth(+n), {
    mobility_scale,
    furcation_scale,
    report,
    is_missing: missing,
  });
  s.h = s.h.filter((a) => a.n !== +n);
  setLoose(
    s,
    looseOf(s).filter((k) => !k.startsWith(n + "-")),
  );
  if (s.at === +n) s.at = null;
}
export function setReport(states, report) {
  for (const t of states.flatMap((s) => s.teeth)) t.report = report;
  return states;
}

// Work out where to go on from the values alone, for a file or a new route.
export function resume(s, place) {
  s.h = [];
  s.at = null;
  s.leg = 0;
  const all = legs(s),
    has = (leg) => leg.faces.some((f) => left(f) < 3);
  for (const leg of all)
    for (const { t, j, order } of leg.faces)
      for (const p of order)
        if (face(t, j)[p].pd !== null) s.h.push({ n: t.tooth, j, p });
  if (place && all[place.leg]) {
    s.leg = place.leg;
    if (toothOf(s, place.at)) s.at = place.at;
    return s;
  }
  const open = all.findIndex((leg) => leg.faces.some(isOpen));
  // An untouched part starts only once someone says 繞回.
  s.leg = open < 0 ? all.length - 1 : open && !has(all[open]) ? open - 1 : open;
  if (!route(s).length) s.leg = 0;
  return s;
}
// The same teeth, divided the way a route walks through them.
export function arrange(states, key, places = []) {
  const teeth = states.flatMap((s) => s.teeth),
    whole = key !== "sop",
    unchecked = (list) =>
      states.some((s) => s.unchecked && s.teeth.some((t) => list.includes(t)));
  return (
    whole ? [teeth] : [1, 2, 3, 4].map((q) => teeth.slice(8 * q - 8, 8 * q))
  ).map((list, i) => {
    const s = {
      q: whole ? 0 : i + 1,
      route: key,
      leg: 0,
      at: null,
      h: [],
      teeth: list,
    };
    if (unchecked(list)) s.unchecked = true;
    setLoose(
      s,
      states
        .flatMap(looseOf)
        .filter((k) => list.some((t) => k.startsWith(t.tooth + "-"))),
    );
    setLate(s, states.flatMap(lateOf));
    return resume(s, places[i]);
  });
}
// Four quadrants to draw, whatever the route. Not for storing.
export const quadrants = (states) => {
  const teeth = states.flatMap((s) => s.teeth);
  return [1, 2, 3, 4].map((q) => ({
    q,
    h: states.flatMap((s) => s.h).filter((a) => Math.floor(a.n / 10) === q),
    teeth: teeth.slice(8 * q - 8, 8 * q).map((t) => ({
      ...t,
      measurements: Object.fromEntries(
        sides.map((k, j) => [k, shownFace(t, j)]),
      ),
    })),
  }));
};
