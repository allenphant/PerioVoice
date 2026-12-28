import test from "node:test";
import assert from "node:assert/strict";
import {
  init,
  parse,
  setGrade,
  ungraded,
  restNormal,
  clearTooth,
} from "./engine.js";
import { rows, audit, readRecord, standard, standardLoss } from "./record.js";
import { allows, defaults, kinds, marks, scales } from "./scales.js";
const run = (s, raw) => parse(s, raw).s;
const mouth = (first = init(1)) => [first, init(2), init(3), init(4)];
const file = (states) => JSON.parse(JSON.stringify(rows(states)));
// What the site exported before grades could be blank.
const oldFile = (states) =>
  file(states).map(({ mobility_scale, furcation_scale, unsure, ...t }) => ({
    ...t,
    mobility: t.mobility ?? 0,
    furcation: t.furcation ?? 0,
  }));

test("a new tooth has no grade, and examined-normal is a separate 0", () => {
  const s = init(1);
  assert.ok(s.teeth.every((t) => kinds.every((k) => t[k] === null)));
  const a = run(s, "16動搖度零 16根叉零");
  assert.deepEqual([a.teeth[5].mobility, a.teeth[5].furcation], [0, 0]);
  assert.equal(a.teeth[6].mobility, null);
  assert.deepEqual(marks(a.teeth[5]), []);
  // Examined teeth are not missing teeth, even when they were normal.
  assert.throws(() => run(a, "16缺牙"), /已有檢查資料/);
});
test("rest normal fills only blanks on present teeth where the grade applies", () => {
  const s = run(init(1), "18缺牙 17動搖度二 16根叉一");
  assert.deepEqual(
    ungraded(s, "furcation").map((t) => t.tooth),
    [14, 17],
  );
  restNormal(restNormal(s, "mobility"), "furcation");
  assert.deepEqual(
    s.teeth.map((t) => t.mobility),
    [0, 0, 0, 0, 0, 0, 2, null],
  );
  assert.deepEqual(
    s.teeth.map((t) => t.furcation),
    [null, null, null, 0, null, 1, 0, null],
  );
  assert.deepEqual(readRecord(file(mouth(s)))[0], s);
});
test("grades must exist on the tooth's own scale", () => {
  const s = init(1);
  assert.equal(run(s, "16動搖度D").teeth[5].mobility, "D");
  assert.deepEqual(marks(run(s, "16動搖度D 16根叉二").teeth[5]), ["MD", "FI2"]);
  assert.throws(() => run(s, "16動搖度四"), /健保紀錄表.*0 到 D/);
  for (const t of s.teeth)
    Object.assign(t, { mobility_scale: "miller", furcation_scale: "glickman" });
  assert.throws(() => run(s, "16動搖度D"), /Miller.*0 到 3/);
  assert.equal(run(s, "16根叉四").teeth[5].furcation, 4);
  assert.throws(() => run(s, "16根叉五"), /Glickman.*0 到 4/);
  assert.equal(
    run(run(s, "16動搖度2"), "16動搖度未檢查").teeth[5].mobility,
    null,
  );
});
test("every scale has a 0 for normal and one meaning per grade", () => {
  for (const kind of kinds) {
    assert.ok(scales[kind][defaults[kind]]);
    for (const [key, { name, note, grades }] of Object.entries(scales[kind])) {
      assert.ok(name && note);
      assert.ok(allows(kind, key, 0));
      assert.equal(new Set(grades.map(([v]) => v)).size, grades.length);
      assert.equal(new Set(grades.map(([, text]) => text)).size, grades.length);
    }
  }
});
test("the export names the scale and reads back unchanged", () => {
  const states = mouth(run(init(1), "16動搖度D 16根叉零 34 34"));
  for (const t of states.flatMap((s) => s.teeth))
    t.furcation_scale = "glickman";
  const data = file(states);
  assert.ok(
    data.every(
      (t) => t.mobility_scale === "nhi" && t.furcation_scale === "glickman",
    ),
  );
  assert.deepEqual(
    readRecord(data),
    states.map(({ loose, ...s }) => s),
  );
  for (const spoil of [
    (a) => (a[3].mobility_scale = "miller"),
    (a) => a.forEach((t) => (t.mobility_scale = "toString")),
    (a) => (a[3].mobility = "4"),
    (a) => (a[3].mobility = undefined),
    (a) => (a[0].furcation = 0),
    (a) => Object.assign(a[4], { is_missing: true, mobility: 0 }),
  ]) {
    const bad = structuredClone(data);
    spoil(bad);
    assert.throws(() => readRecord(bad), Error, String(spoil));
  }
});
test("zeros in an old file are doubtful, not normal and not lost", () => {
  const old = oldFile(mouth(run(init(1), "18缺牙 34 34 56")));
  const states = readRecord(old, [], {
    mobility: "miller",
    furcation: "glickman",
  });
  const [t11, , , t14] = states[0].teeth,
    t18 = states[0].teeth[7];
  assert.deepEqual([t11.mobility, t11.unsure], [null, ["mobility"]]);
  assert.deepEqual(t14.unsure, ["mobility", "furcation"]);
  assert.deepEqual([t18.mobility, t18.unsure], [null, undefined]);
  // Nothing was graded, so the chart can go on with this device's scales.
  assert.deepEqual(
    [t11.mobility_scale, t11.furcation_scale],
    ["miller", "glickman"],
  );
  // The doubt survives a save and ends once a grade is recorded.
  assert.deepEqual(readRecord(file(states)), states);
  setGrade(t14, "mobility", 0);
  assert.deepEqual(t14.unsure, ["furcation"]);
  restNormal(states[0], "furcation");
  assert.equal("unsure" in t14, false);
});
test("an old file's real grades keep their number but not a guessed scale", () => {
  const old = oldFile(mouth(run(init(1), "16動搖度三")));
  const states = readRecord(old, [], defaults);
  assert.deepEqual(
    [states[0].teeth[5].mobility, states[0].teeth[5].mobility_scale],
    [3, null],
  );
  assert.equal(states[3].teeth[0].mobility_scale, null);
  assert.equal(states[0].teeth[5].furcation_scale, defaults.furcation);
  assert.deepEqual(readRecord(file(states)), states);
});
test("clearing a tooth keeps the chart's scales", () => {
  const s = run(init(1), "16動搖度二");
  for (const t of s.teeth) t.mobility_scale = "miller";
  clearTooth(s, 16, true);
  assert.deepEqual(
    [s.teeth[5].is_missing, s.teeth[5].mobility, s.teeth[5].mobility_scale],
    [true, null, "miller"],
  );
});
test("the review counts what is still unrecorded", () => {
  assert.match(audit(mouth()), /動搖度還有 32 顆未記.*根叉還有 14 顆未記/);
  const done = mouth().map((s) => kinds.reduce(restNormal, s));
  assert.doesNotMatch(audit(done), /顆未記，/);
});
test("the SOP v3.0 standard file keeps its old fields, order and values", () => {
  const states = mouth(run(init(1), "18缺牙 34 34出血 16動搖度二 16根叉零"));
  // Written out by hand from what v0.1.0-beta exported.
  const [t11] = standard(states),
    empty = (site) => ({ site, pd: null, al: null });
  assert.equal(
    JSON.stringify(t11),
    JSON.stringify({
      quadrant: 1,
      tooth: 11,
      is_missing: false,
      mobility: 0,
      furcation: 0,
      measurements: {
        buccal: [
          { site: "mesial", pd: 3, al: 4 },
          { site: "mid", pd: 3, al: 4 },
          empty("distal"),
        ],
        lingual: [empty("distal"), empty("mid"), empty("mesial")],
      },
    }),
  );
  assert.equal(standard(states)[5].mobility, 2);
  assert.equal(standard(states)[7].is_missing, true);
  // Reading it back and writing it again changes nothing.
  const file = JSON.stringify(standard(states));
  assert.equal(JSON.stringify(standard(readRecord(JSON.parse(file)))), file);
});
test("what the standard file cannot hold is said before exporting", () => {
  const states = mouth(run(init(1), "18缺牙 16動搖度D 17動搖度零"));
  assert.equal(standard(states)[5].mobility, 3);
  assert.deepEqual(standardLoss(states), [
    "動搖度還有 29 顆未記，標準版會照舊寫成 0。",
    "16 的動搖度是 D，標準版只有 0 到 3，會寫成 3。",
    "根叉還有 13 顆未記，標準版會照舊寫成 0。",
  ]);
  assert.deepEqual(
    standardLoss(mouth().map((s) => kinds.reduce(restNormal, s))),
    [],
  );
});
