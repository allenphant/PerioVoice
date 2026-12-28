import test from "node:test";
import assert from "node:assert/strict";
import { init, parse, setGrade, toothOf } from "./engine.js";
import { arrange, clearTooth, face, setReport } from "./chart.js";
import { recordStore, KEEP } from "./store.js";
import {
  describe,
  diff,
  isCorrection,
  isDate,
  readHistory,
  trim,
} from "./history.js";
import { fullFile, noExam, openFile, today } from "./casefile.js";
import { compare, compareHtml, firstOf } from "./compare.js";
import { deepTeeth, readRecord, rows, standard } from "./record.js";
import { pack, readFile, unpack } from "./shelf.js";

const HOUR = 3600000;
// A Storage in memory.
function memory() {
  const map = new Map();
  return {
    get length() {
      return map.size;
    },
    key: (i) => [...map.keys()][i] ?? null,
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, String(v)),
    removeItem: (k) => void map.delete(k),
  };
}
const mouth = () => [1, 2, 3, 4].map((q) => init(q));
// Q1 with 11 to 18 measured on the outer side at the given PD/AL.
function measured(text = "33 ".repeat(24)) {
  const all = mouth();
  all[0] = parse(all[0], text).s;
  return all;
}
const set = (all, n, j, p, value) => {
  Object.assign(face(toothOf(all[Math.floor(n / 10) - 1], n), j)[p], value);
  return all;
};

test("a record stays until it was not used for the chosen time", () => {
  let now = 1e12;
  const area = memory(),
    store = recordStore(area, () => now);
  area.setItem("other.app", "x");
  store.put("a", { q: 2 });
  now += (KEEP - 1) * HOUR;
  store.put("b", { q: 3 });
  assert.deepEqual(
    store.list().map((a) => a.id),
    ["b", "a"],
  );
  now += 2 * HOUR;
  assert.equal(store.get("a"), null);
  assert.equal(area.getItem("perio.record.a"), null, "removed, not hidden");
  assert.equal(store.get("b").q, 3);
  store.setHours(1);
  assert.deepEqual(store.list(), []);
  assert.equal(area.getItem("other.app"), "x");
});
test("odd times and unreadable records never stay for ever", () => {
  let now = 1e12;
  const area = memory(),
    store = recordStore(area, () => now);
  area.setItem("perio.record.x", "{broken");
  area.setItem("perio.record.y", '{"q":1}');
  area.setItem("perio.keep", "99999");
  assert.equal(store.hours(), KEEP);
  assert.deepEqual(store.list(), []);
  assert.equal(area.length, 1);
  store.put("late", {});
  now -= 48 * HOUR;
  assert.equal(
    store.get("late").at,
    now,
    "a clock set back does not extend it",
  );
});
test("what a shorter time would remove is known before it is chosen", () => {
  let now = 1e12;
  const area = memory(),
    store = recordStore(area, () => now);
  store.put("a", {});
  now += 2 * HOUR;
  store.put("b", {});
  assert.deepEqual(
    store.expiredBy(1).map((a) => a.id),
    ["a"],
  );
  assert.equal(store.hours(), KEEP);
  assert.equal(store.list().length, 2);
});
test("clearing takes every record and leaves the settings", () => {
  const area = memory(),
    store = recordStore(area);
  store.setHours(4);
  store.put("a", {});
  store.put("b", {});
  store.clear();
  assert.equal(area.length, 1);
  assert.equal(store.hours(), 4);
});

test("a stored chart comes back with the place and the order it was said in", () => {
  const all = mouth();
  all[0] = parse(all[0], "14缺牙 33 44 55 下一顆 跳到16 34 34 34").s;
  all[1] = parse(all[1], "33 33").s;
  all[1].unchecked = true;
  const back = unpack(JSON.parse(JSON.stringify(pack(all))));
  assert.deepEqual(back, all);
  // 重來 steps back through the order, so it must clear the same face.
  assert.deepEqual(parse(back[0], "重來").s, parse(all[0], "重來").s);
});
test("faces that stay in doubt are still in doubt after a restart", () => {
  const all = mouth();
  all[0] = parse(all[0], "343434 ".repeat(7) + "一八缺牙").s;
  const [back] = unpack(JSON.parse(JSON.stringify(pack(all))));
  assert.deepEqual(back, all[0]);
  assert.equal(parse(back, "繞回 333333 下一顆").s.loose.length, 7);
});
test("a whole-mouth route comes back too", () => {
  const all = arrange(setReport(mouth(), "pd"), "arch");
  all[0] = parse(all[0], "323 退縮121 下一顆 434").s;
  assert.deepEqual(unpack(JSON.parse(JSON.stringify(pack(all)))), all);
});
test("a stored order that does not fit the values is not used", () => {
  const all = measured("33 33 33 44 44 44"),
    kept = pack(all);
  kept.sections[0].h = kept.sections[0].h.map(() => ({ n: 11, j: 0, p: 0 }));
  assert.equal(new Set(unpack(kept)[0].h.map((a) => a.n)).size, 2);
});

test("changes name the tooth, the site, and both values", () => {
  const before = measured("33 33 33"),
    after = structuredClone(before);
  set(after, 11, 0, 2, { pd: 4, al: 5, bop: true });
  setGrade(toothOf(after[0], 17), "mobility", 2);
  const list = diff(before, after);
  assert.equal(list.length, 2);
  assert.equal(
    describe(list[0]),
    "11 外側遠心　PD 3 → 4，AL 3 → 5，出血 未記 → 有",
  );
  assert.equal(describe(list[1]), "17 號牙　動搖度 未記 → 2");
  assert.deepEqual(list.map(isCorrection), [true, false]);
  // The inner side is stored the other way round.
  const inner = set(structuredClone(after), 11, 1, 0, { pd: 2, al: 2 });
  assert.match(describe(diff(after, inner)[0]), /^11 內側遠心　/);
});
test("a tooth marked missing lists what was cleared", () => {
  const before = measured("33 33 33"),
    after = structuredClone(before);
  clearTooth(after[0], 11, true);
  const list = diff(before, after);
  assert.equal(describe(list[0]), "11 號牙　缺牙 否 → 是");
  assert.equal(list.length, 4);
  assert.ok(list.slice(1).every(isCorrection));
});
test("another route is no change, another scale is one", () => {
  const before = measured("33 33 33"),
    route = arrange(structuredClone(before), "arch");
  assert.deepEqual(diff(before, route), []);
  const scale = structuredClone(before);
  for (const t of scale.flatMap((s) => s.teeth)) t.mobility_scale = "miller";
  assert.deepEqual(diff(before, scale).map(describe), [
    "整份　動搖度標準 健保紀錄表 → Miller",
  ]);
});
test("a history is trimmed from its start, and a bad one is refused", () => {
  const change = diff(mouth(), measured("33 33 33")),
    entry = { at: new Date(0).toISOString(), by: ["web"], changes: change },
    list = [entry, { ...entry, by: ["typed"], written: "key" }, entry];
  assert.equal(trim(list, 7), 3);
  assert.equal(list.length, 2);
  assert.deepEqual(readHistory(JSON.parse(JSON.stringify(list))), list);
  for (const bad of [
    "x",
    [{ ...entry, by: ["<img>"] }],
    [{ ...entry, at: "soon" }],
    [{ ...entry, changes: [{ ...change[0], tooth: 99 }] }],
    [{ ...entry, changes: [{ ...change[0], site: "<b>" }] }],
    [{ ...entry, changes: [{ ...change[0], to: { pd: "<b>", al: 3 } }] }],
    [{ ...entry, changes: [{ from: { x: 1 }, to: { x: 2 } }] }],
  ])
    assert.equal(readHistory(bad), null);
});

test("the full file says what it is and comes back the same", async () => {
  const all = set(measured(), 16, 0, 1, { bop: false, pus: true }),
    exam = { date: "2026-12-25", stage: "before" },
    history = [
      {
        at: new Date(0).toISOString(),
        by: ["local"],
        changes: diff(mouth(), all),
      },
    ],
    file = fullFile(all, { exam, history });
  assert.equal(file.format, "PerioVoice");
  assert.equal(file.version, 2);
  assert.deepEqual(file.exam, exam);
  assert.equal(file.scales.mobility.id, "nhi");
  assert.equal(file.scales.mobility.grades.D, "垂直方向可下壓");
  const back = await readFile(new Blob([JSON.stringify(file)]));
  assert.deepEqual(rows(back.all), rows(all));
  assert.deepEqual(back.exam, exam);
  assert.deepEqual(back.history, history);
});
test("files from before still open, without an invented date", async () => {
  const all = measured();
  for (const old of [rows(all), standard(all)]) {
    const back = await readFile(new Blob([JSON.stringify(old)]));
    assert.deepEqual(standard(back.all), standard(all));
    assert.deepEqual(back.exam, { date: null, stage: null });
    assert.deepEqual(back.history, []);
  }
});
test("a file that does not fit is refused, and says why", () => {
  const file = fullFile(measured());
  assert.throws(() => openFile({ teeth: [] }), /不是 PerioVoice/);
  assert.throws(() => openFile({ ...file, version: 3 }), /較新的版本/);
  assert.throws(
    () => openFile({ ...file, exam: { date: "2026-02-30" } }),
    /檢查日期/,
  );
  assert.throws(() => openFile({ ...file, exam: { stage: "x" } }), /術前術後/);
  const other = structuredClone(file);
  other.scales.mobility.id = "miller";
  assert.throws(() => openFile(other), /前後不一致/);
  assert.equal(openFile({ ...file, history: [{}] }).history, null);
});
test("the standard file has none of the new fields", () => {
  const all = measured(),
    text = JSON.stringify(standard(all));
  assert.ok(Array.isArray(standard(all)));
  assert.doesNotMatch(text, /exam|version|history|format/);
});
test("dates are real days, counted where the user is", () => {
  assert.equal(today(new Date(2026, 11, 5, 0, 10)), "2026-12-05");
  assert.ok(isDate("2028-02-29"));
  assert.ok(!isDate("2026-02-29"));
  assert.ok(!isDate("2026-2-9"));
});

test("teeth with 5 mm or more count once, implants apart", () => {
  const all = measured();
  set(all, 11, 0, 0, { pd: 5 });
  set(all, 11, 0, 1, { pd: 6 });
  set(all, 12, 0, 0, { pd: 4 });
  set(all, 16, 0, 0, { pd: 7 });
  toothOf(all[0], 16).is_implant = true;
  const deep = deepTeeth(all);
  assert.deepEqual(deep.teeth, [11]);
  assert.deepEqual(deep.implants, [16]);
  assert.equal(deep.partial.length, 30);
});

// Two examinations of the same made-up teeth.
const pair = () => [measured("66 ".repeat(24)), measured("33 ".repeat(24))];
test("only a change of 2 mm or more counts", () => {
  const before = measured("44 ".repeat(24)),
    after = measured("44 ".repeat(24));
  set(after, 11, 0, 0, { pd: 5 });
  set(after, 11, 0, 1, { pd: 6 });
  set(after, 12, 0, 0, { pd: 2 });
  const r = compare(before, after);
  assert.deepEqual(
    [r.sites, r.deeper, r.shallower].map((a) => a.length),
    [24, 1, 1],
  );
  assert.deepEqual(r.deep, [0, 1]);
});
test("a tooth that is gone does not look like a healed one", () => {
  const [before, after] = pair();
  // Everything the same as before, only 16 was taken out.
  const later = structuredClone(before);
  clearTooth(later[0], 16, true);
  const r = compare(before, later);
  assert.deepEqual(r.deep, [7, 7]);
  assert.deepEqual(r.gone, [16]);
  assert.match(
    compareHtml(r, [noExam(), noExam()]),
    /後一次缺牙：16（前一次最深 6 mm）/,
  );
  assert.equal(r.shallower.length, 0);
  clearTooth(before[0], 16, true);
  assert.deepEqual(compare(before, after).returned, [16]);
});
test("an implant is never compared with a natural tooth", () => {
  const [before, after] = pair();
  toothOf(after[0], 16).is_implant = true;
  let r = compare(before, after);
  assert.deepEqual(r.implanted, [16]);
  assert.deepEqual(r.deep, [7, 0]);
  assert.ok(!r.shallower.some((s) => s.tooth === 16));
  toothOf(before[0], 16).is_implant = true;
  r = compare(before, after);
  assert.equal(r.implants.length, 3);
  assert.equal(r.implants[0].al, null, "its second number is no AL");
  assert.deepEqual(r.deep, [7, 0]);
  assert.ok(!r.shallower.some((s) => s.tooth === 16));
});
test("sites measured once count for neither side", () => {
  const [before, after] = pair();
  for (const p of [0, 1, 2]) set(after, 16, 0, p, { pd: null, al: null });
  const r = compare(before, after);
  assert.deepEqual(r.deep, [7, 0]);
  assert.equal(r.sites.length, 21);
  // 24 sites were never measured, and the 3 of 16 only once.
  assert.equal(r.unmeasured, 32 * 6 - 21);
});
test("bleeding needs a result both times", () => {
  const [before, after] = pair();
  set(before, 11, 0, 0, { bop: true });
  set(before, 11, 0, 1, { bop: true });
  set(after, 11, 0, 1, { bop: false });
  const r = compare(before, after);
  assert.equal(r.bopCompared, 1);
  assert.deepEqual(r.bop, [1, 0]);
});
test("grades are only compared on one scale", () => {
  const [before, after] = pair();
  setGrade(toothOf(before[0], 17), "mobility", 3);
  setGrade(toothOf(after[0], 17), "mobility", 1);
  assert.deepEqual(compare(before, after).grades[0].grade, [3, 1]);
  for (const t of after.flatMap((s) => s.teeth)) t.mobility_scale = "miller";
  const r = compare(before, after);
  assert.deepEqual([r.grades.length, r.gradeSkips], [0, ["mobility"]]);
});
test("a calculated AL compares with one that was said, and is pointed out", () => {
  const before = measured("55 ".repeat(24)),
    after = setReport(mouth(), "pd");
  after[0] = parse(after[0], "333 退縮222").s;
  const r = compare(before, after);
  assert.equal(r.mixed, true);
  assert.equal(r.alCompared, 3);
  assert.deepEqual(r.sites[0].al, [5, 5]);
});
test("nothing in common is said, not shown as zero", () => {
  const html = compareHtml(compare(mouth(), measured()), [
    { date: null, stage: null },
    { date: "2026-12-25", stage: "after" },
  ]);
  assert.match(html, /沒辦法比較/);
  assert.doesNotMatch(html, /顆 → /);
});
test("the earlier examination goes first", () => {
  const a = { date: "2026-10-01", stage: "after" },
    b = { date: "2026-12-25", stage: "before" },
    none = { date: null, stage: null };
  assert.equal(firstOf(a, b), 0);
  assert.equal(firstOf(b, a), 1);
  assert.equal(firstOf({ ...a, date: null }, b), 1);
  assert.equal(firstOf(none, b), null);
});
test("a restored chart still passes every check of a file", () => {
  assert.doesNotThrow(() => readRecord(pack(measured()).data));
});
