// What changed, when and by which route. Changes are found by comparing the chart
// before and after, so no route can forget to report one. The app has no accounts
// and does not know who made a change.
import { positions, sideName } from "./names.js";
import { kinds, labels, scaleOf, scales } from "./scales.js";
import { sides, sites } from "./chart.js";
export const ways = {
  web: "瀏覽器語音",
  local: "離線語音",
  typed: "打字",
  tap: "點選",
  import: "匯入",
  undo: "復原",
  example: "範例",
};
// How many changed places a record keeps. A full mouth measured once is about 170.
export const LIMIT = 5000;
const siteFields = ["pd", "al", "margin_mm", "cej", "bop", "pus"],
  toothFields = [
    "is_missing",
    "is_implant",
    ...kinds,
    "furcation_sites",
    "skipped",
  ],
  chartFields = [...kinds.map((k) => k + "_scale"), "report"],
  examFields = ["exam_date", "exam_stage"];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// The fields that differ, as { from, to }, or null.
function differ(before, after, fields) {
  const from = {},
    to = {};
  for (const k of fields) {
    const [a, b] = [before[k] ?? null, after[k] ?? null];
    if (same(a, b)) continue;
    from[k] = a;
    to[k] = b;
  }
  return Object.keys(to).length ? { from, to } : null;
}
export function diff(before, after) {
  const list = [],
    old = new Map(before.flatMap((s) => s.teeth).map((t) => [t.tooth, t])),
    teeth = after.flatMap((s) => s.teeth);
  const chart = differ(old.get(teeth[0].tooth), teeth[0], chartFields);
  if (chart) list.push(chart);
  for (const t of teeth) {
    const was = old.get(t.tooth);
    if (was === t) continue;
    const tooth = differ(was, t, toothFields);
    if (tooth) list.push({ tooth: t.tooth, ...tooth });
    for (const side of sides)
      t.measurements[side].forEach((a, p) => {
        const change = differ(was.measurements[side][p], a, siteFields);
        if (change)
          list.push({ tooth: t.tooth, side, site: a.site, ...change });
      });
  }
  return list;
}
// Drop the oldest entries beyond the limit. Returns how many places were dropped.
export function trim(history, limit = LIMIT) {
  let size = history.reduce((n, e) => n + e.changes.length, 0),
    dropped = 0;
  while (size - dropped > limit && history.length > 1)
    dropped += history.shift().changes.length;
  return dropped;
}
const isEmpty = (v) => v === null || v === false;
// Whether something recorded was replaced, not only something new added.
export const isCorrection = (c) =>
  Object.values(c.from).some((v) => !isEmpty(v));

const blank = "空白",
  edge = (v) => (v > 0 ? "退縮 " + v : v < 0 ? "蓋過 " + -v : "齊平"),
  grades = (v) => (v === null ? "未記" : String(v)),
  entrance = {
    buccal: "外側",
    lingual: "內側",
    mesial: "近心",
    distal: "遠心",
  },
  scaleText = (kind) => (v) => (v === null ? "未註明" : scaleOf(kind, v).name);
const texts = {
  pd: ["PD", (v) => v ?? blank],
  al: ["AL", (v) => v ?? blank],
  margin_mm: ["牙齦邊緣", (v) => (v === null ? blank : edge(v))],
  cej: ["CEJ", (v) => (v ? "看不到" : blank)],
  bop: ["出血", (v) => (v === null ? "未記" : v ? "有" : "無")],
  pus: ["溢膿", (v) => (v === null ? "未記" : v ? "有" : "無")],
  is_missing: ["缺牙", (v) => (v ? "是" : "否")],
  is_implant: ["植體", (v) => (v ? "是" : "否")],
  mobility: [labels.mobility, grades],
  furcation: [labels.furcation, grades],
  furcation_sites: [
    "根叉入口",
    (v) =>
      v
        ? Object.entries(v)
            .map(([k, n]) => entrance[k] + " " + n)
            .join("、")
        : "未記",
  ],
  skipped: ["留白", (v) => (v ? v.map((k) => entrance[k]).join("、") : "無")],
  mobility_scale: ["動搖度標準", scaleText("mobility")],
  furcation_scale: ["根叉標準", scaleText("furcation")],
  report: ["報法", (v) => (v === "pd" ? "只報 PD" : "報 PD、AL")],
  exam_date: ["檢查日期", (v) => v ?? "未記"],
  exam_stage: [
    "術前或術後",
    (v) => ({ before: "術前", after: "術後" })[v] ?? "未選",
  ],
};
export function where({ tooth, side, site }) {
  if (!tooth) return "整份";
  if (!side) return tooth + " 號牙";
  return (
    tooth + " " + sideName(sides.indexOf(side)) + positions[sites.indexOf(site)]
  );
}
export const describe = (c) =>
  where(c) +
  "　" +
  Object.keys(c.to)
    .map((k) => {
      const [name, text] = texts[k];
      return name + " " + text(c.from[k]) + " → " + text(c.to[k]);
    })
    .join("，");
export const wayText = (e) =>
  e.by.map((k) => ways[k]).join("加") +
  (e.written === "key" ? "，按鍵寫入" : "");

// Read the history in a file. Anything unknown makes it unusable as a whole, for
// a history with holes would look complete.
const value = {
  pd: (v) => Number.isInteger(v) && v >= 0 && v <= 19,
  margin_mm: (v) => Number.isInteger(v) && Math.abs(v) <= 38,
  cej: (v) => v === "hidden",
  mobility: (v) => [0, 1, 2, 3, "D"].includes(v),
  furcation: (v) => [0, 1, 2, 3, 4].includes(v),
  furcation_sites: (v) =>
    typeof v === "object" &&
    Object.entries(v).every(
      ([k, n]) => Object.hasOwn(entrance, k) && value.furcation(n),
    ),
  skipped: (v) => Array.isArray(v) && v.every((k) => sides.includes(k)),
  mobility_scale: (v) => Object.hasOwn(scales.mobility, v),
  furcation_scale: (v) => Object.hasOwn(scales.furcation, v),
  report: (v) => ["pair", "pd"].includes(v),
  exam_date: isDate,
  exam_stage: (v) => ["before", "after"].includes(v),
};
value.al = value.pd;
for (const k of ["bop", "pus", "is_missing", "is_implant"])
  value[k] = (v) => typeof v === "boolean";
export function isDate(v) {
  if (typeof v !== "string" || !/^\d{4}-\d\d-\d\d$/.test(v)) return false;
  const d = new Date(v + "T00:00:00Z");
  return !isNaN(d) && d.toISOString().startsWith(v);
}
function readChange(c) {
  const fields = c.side
      ? siteFields
      : c.tooth
        ? toothFields
        : [...chartFields, ...examFields],
    keys = Object.keys(c.to);
  const ok =
    (c.tooth === undefined ||
      (Number.isInteger(c.tooth) && /^[1-4][1-8]$/.test(c.tooth))) &&
    (c.side === undefined
      ? c.site === undefined
      : c.tooth && sides.includes(c.side) && sites.includes(c.site)) &&
    keys.length &&
    same([...keys].sort(), Object.keys(c.from).sort()) &&
    keys.every(
      (k) =>
        fields.includes(k) &&
        [c.from[k], c.to[k]].every((v) => v === null || value[k](v)),
    );
  if (!ok) throw Error();
  const { tooth, side, site, from, to } = c;
  return JSON.parse(JSON.stringify({ tooth, side, site, from, to }));
}
export function readHistory(raw) {
  try {
    return raw.map((e) => {
      const at = new Date(e.at),
        ok =
          !isNaN(at) &&
          e.by.length &&
          e.by.every((k) => Object.hasOwn(ways, k)) &&
          [undefined, "key"].includes(e.written);
      if (!ok) throw Error();
      return {
        at: at.toISOString(),
        by: [...e.by],
        ...(e.written && { written: e.written }),
        ...(Number.isInteger(e.sites) && { sites: e.sites }),
        changes: e.changes.map(readChange),
      };
    });
  } catch {
    return null;
  }
}
