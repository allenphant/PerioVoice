import test from "node:test";
import assert from "node:assert/strict";
import { init, parse, cursor, face, phase } from "./engine.js";
const run = (s, r) => parse(s, r).s;
test("skip and wrap", () => {
  let a = parse(init(1), "一四、一八缺牙" + "三四恩三四五六".repeat(6));
  assert.match(a.warn[0], /14.*15/);
  assert.equal(cursor(a.s).wait, true);
  assert.throws(() => run(a.s, "三四"));
  let b = run(a.s, "繞回 四五 三四 三三");
  assert.equal(face(b.teeth[6], 1)[0].pd, 4);
  assert.equal(cursor(b).t.tooth, 16);
  let c = run(b, "三四".repeat(15) + "一七動搖度二一六根叉一");
  assert.equal(phase(c), 3);
  assert.equal(c.teeth[6].mobility, 2);
  assert.equal(c.teeth[5].furcation, 1);
  assert.equal(run(c, "上一顆").h.length, 33);
});
test("double digits and BOP", () => {
  let a = run(init(1), "十、十一出血 12/13 三四 一六外側近心出血");
  assert.deepEqual(
    face(a.teeth[0], 0).map((x) => [x.pd, x.al, x.bop]),
    [
      [10, 11, true],
      [12, 13, null],
      [3, 4, null],
    ],
  );
  assert.equal(face(a.teeth[5], 0)[0].bop, true);
});
test("correction and validation", () => {
  let a = run(init(1), "三四三四五六 重來 四五");
  assert.equal(a.h.length, 1);
  for (let cmd of ["三", "繞回", "一一FI二", "一六搖四", "二六分叉一"])
    assert.throws(() => run(a, cmd));
  assert.equal(run(a, "一七Mobility三").teeth[6].mobility, 3);
});
test("all quadrants", () => {
  for (let q = 1; q <= 4; q++) {
    let a = run(init(q), "34".repeat(24) + "繞回" + "45".repeat(24));
    assert.equal(cursor(a), null);
    assert.equal(a.h[24].n, q * 10 + 8);
    assert.equal(a.h[47].n, q * 10 + 1);
  }
});

import { answer, replaceFace } from "./engine.js";
test("partial keeps preceding sites without touching the chart", () => {
  const s = init(1);
  assert.throws(
    () => parse(s, "三四三四五六三"),
    (e) => e.prefix.s.h.length === 3 && e.prefix.tail === "3",
  );
  assert.equal(s.h.length, 0);
});
test("single-face re-record preserves BOP, following values and commands", () => {
  const a = parse(init(1), "14缺牙 34出血 34 56 45 67 89 16根叉二");
  const b = run(init(1), replaceFace(a, 11, 0, "10/11 44 55", 6));
  assert.equal(b.teeth[3].is_missing, true);
  assert.equal(b.teeth[5].furcation, 2);
  assert.equal(face(b.teeth[0], 0)[0].al, 11);
  assert.equal(face(b.teeth[0], 0)[0].bop, true);
  assert.deepEqual(b.teeth[1], a.s.teeth[1]);
});
test("repair two missing digits without shifting the next tooth", () => {
  const a = parse(init(1), "3434455667");
  const b = run(init(1), replaceFace(a, 11, 0, "34 34 56", 4));
  assert.equal(face(b.teeth[1], 0)[0].pd, 4);
  assert.equal(face(b.teeth[1], 0)[2].al, 7);
});
import { rows, overview, readRecord } from "./record.js";
test("explicit slash pairs require valid separated values", () => {
  for (const value of [
    "20/21",
    "99/99",
    "3456/8",
    "3/444",
    "1/2/3",
    "14缺牙 14動搖度一",
    "16根叉一 16缺牙",
  ])
    assert.throws(() => run(init(1), value));
  assert.equal(
    run(init(1), "１０／１１").teeth[0].measurements.buccal[0].al,
    11,
  );
});
test("round trip all cursor boundaries with gaps from missing teeth", () => {
  for (let q = 1; q <= 4; q++) {
    const states = [1, 2, 3, 4].map(init);
    for (const cmd of [
      q + "4、" + q + "8缺牙",
      ...Array(18).fill("34出血"),
      "繞回",
      ...Array(18).fill("10/11"),
      q + "6根叉二",
    ]) {
      const s = (states[q - 1] = run(states[q - 1], cmd));
      const loaded = readRecord(
        rows(states),
        states.map((a) => phase(a) === 2),
      );
      // Which faces were checked is kept in the tab, not in files.
      const { loose, straddled, ...kept } = s;
      assert.deepEqual(loaded[q - 1], kept);
    }
    assert.equal(overview(states).positive, 18);
    assert.equal(overview(states).checked, 18);
  }
});
test("import rejects duplicate, incompatible, partial or missing data conflicts", () => {
  for (const f of [
    (a) => a.pop(),
    (a) => (a[2] = a[1]),
    (a) => (a[0].furcation = 1),
    (a) => (a[1].is_missing = true),
    (a) => (a[2].measurements.buccal[0].pd = null),
    (a) => (a[0].measurements.buccal[0].pd = 44),
    (a) => (a[0].measurements.buccal[0].bop = "true"),
    (a) => (a[0].measurements.buccal[0].margin_mm = 1),
    (a) => (a[0].measurements.buccal[0].pus = "yes"),
    (a) => (a[0].is_implant = a[0].is_missing = true),
    (a) => (a[0].skipped = ["outer"]),
    (a) => (a[0].report = "pd"),
    (a) => (a[5].furcation_sites = { buccal: 2 }),
  ]) {
    const a = rows([run(init(1), "34".repeat(9)), init(2), init(3), init(4)]);
    f(a);
    assert.throws(() => readRecord(a));
  }
});

const unsure = (s, raw) => {
  try {
    parse(s, raw);
  } catch (e) {
    if (e.prefix?.asks.length) return e.prefix;
    throw e;
  }
  assert.fail(raw + " should ask");
};
test("a pair that names a tooth in this quadrant asks before bleeding is stored", () => {
  for (const [q, raw, no] of [
    [1, "34 34 一六出血", false],
    [1, "34 34 16出血", false],
    [1, "343416出血", false],
    [1, "34 34 一、六、出血 34 56", false],
    [1, "34 34 一六未出血", true],
  ]) {
    const s = init(q),
      { asks } = unsure(s, raw);
    assert.equal(asks.length, 1);
    assert.equal(asks[0].no, no);
    assert.deepEqual(
      asks[0].items.map((a) => [a.n, a.depth]),
      [[q * 10 + 6, { n: q * 10 + 1, j: 0, p: 2 }]],
    );
    assert.deepEqual(s, init(q));
  }
});
test("answering depth keeps the pair in place, also after later edits", () => {
  const r = unsure(init(1), "10/11 34 一六出血 34 56 10/11");
  const text = answer(r, r.asks);
  const a = parse(init(1), text);
  const t = face(a.s.teeth[0], 0)[2];
  assert.deepEqual([t.pd, t.al, t.bop], [1, 6, true]);
  assert.equal(face(a.s.teeth[0], 0)[0].al, 11);
  assert.equal(face(a.s.teeth[1], 0)[2].al, 11);
  // A corrected face must not bring the settled question back.
  const b = parse(init(1), replaceFace(a, 12, 0, "44 55 66", 6));
  assert.equal(face(b.s.teeth[0], 0)[2].bop, true);
  assert.equal(face(b.s.teeth[1], 0)[0].pd, 4);
  const c = parse(init(1), replaceFace(a, 11, 0, "33 44 17", 6));
  assert.deepEqual(
    [face(c.s.teeth[0], 0)[2].al, face(c.s.teeth[0], 0)[2].bop],
    [7, true],
  );
});
test("answering tooth marks only the chosen sites and shifts nothing", () => {
  let r = unsure(init(1), "34 34 一六出血 56 45");
  const a = run(init(1), answer(r, r.asks, [["外側遠心", "內側近心"]]));
  assert.deepEqual(
    a,
    run(init(1), "34 34 56 45 16外側遠心出血 16內側近心出血"),
  );
  assert.equal(a.teeth[5].measurements.buccal[2].bop, true);
  assert.equal(a.teeth[5].measurements.lingual[2].bop, true);
  assert.equal(a.h.length, 4);
  r = unsure(init(1), "一六未出血");
  assert.equal(
    run(init(1), answer(r, r.asks, [["外側正中"]])).teeth[5].measurements
      .buccal[1].bop,
    false,
  );
});
test("with no open site the question can only be about the tooth", () => {
  const outer = run(init(1), "34".repeat(24)),
    full = run(outer, "繞回" + "45".repeat(24));
  for (const s of [outer, full]) {
    const r = unsure(s, "一六出血");
    assert.equal(r.asks[0].items[0].depth, null);
    assert.deepEqual(r.s, s);
    assert.equal(
      run(s, answer(r, r.asks, [["外側近心"]])).teeth[5].measurements.buccal[0]
        .bop,
      true,
    );
  }
});
test("several unclear pairs are asked in order or settled together as depths", () => {
  const r = unsure(init(1), "16出血 56 45出血 17未出血 36");
  assert.deepEqual(
    r.asks.map((a) => a.label),
    ["16出血", "17未出血"],
  );
  assert.deepEqual(
    run(init(1), answer(r, r.asks)),
    run(init(1), "1/6出血 56 45出血 1/7未出血 36"),
  );
  const next = unsure(init(1), answer(r, [r.asks[0]], [["外側近心"]]));
  assert.equal(next.asks.length, 1);
  assert.deepEqual(next.asks[0].items[0].depth, { n: 11, j: 0, p: 2 });
});
test("clear phrases go straight through", () => {
  for (const [q, raw, n, bop] of [
    [1, "34 34 1/6出血", 3, true],
    [1, "34 34 １／６未出血", 3, false],
    [1, "34 34 56出血", 3, true],
    [1, "34 34 三四出血", 3, true],
    [1, "34 34 19出血", 3, true],
    [1, "16缺牙 34 34 16出血", 3, true],
    [2, "34 34 16出血", 3, true],
    [1, "34 34 16 34", 4, null],
    [1, "34 34 10/11出血", 3, true],
    // How the SOP reports a depth that bled, also where 36 is a tooth.
    [3, "34 45 三六出血", 3, true],
    [4, "34 34 四七未出血", 3, false],
  ]) {
    const a = run(init(q), raw);
    assert.equal(a.h.length, n, raw);
    assert.equal(face(a.teeth[0], 0)[2].bop, bop, raw);
  }
  const a = run(init(1), "34 34 一六外側遠心出血 16動搖度二 16根叉一 56");
  assert.equal(a.h.length, 3);
  assert.equal(face(a.teeth[5], 0)[2].bop, true);
  assert.equal(a.teeth[5].mobility, 2);
});
test("the tryout sheet still gives its documented chart", () => {
  let s = init(1);
  for (const raw of [
    "12、14、15、17、18缺牙",
    "34 34 56出血 23 33 45 45 69 56",
    "繞回",
    "67 45 34 34 23 34 45 33 23",
    "16動搖度二 16根叉一",
  ])
    s = run(s, raw);
  assert.equal(phase(s), 3);
  assert.equal(s.h.length, 18);
  assert.equal(face(s.teeth[0], 0)[2].bop, true);
  assert.deepEqual(
    face(s.teeth[5], 1).map((x) => [x.pd, x.al]),
    [
      [6, 7],
      [4, 5],
      [3, 4],
    ],
  );
  assert.deepEqual([s.teeth[5].mobility, s.teeth[5].furcation], [2, 1]);
});

test("teeth listed together before bleeding are one question that shows them all", () => {
  const r = unsure(init(1), "34 34 34 一六、一七出血 45");
  assert.equal(r.asks.length, 1);
  assert.equal(r.asks[0].label, "16、17出血");
  const rest = "34 34 34 45 ";
  for (const [places, same] of [
    [[], "34 34 34 1/6 1/7出血 45"],
    [[undefined, ["外側近心"]], "34 34 34 1/6 45 17外側近心出血"],
    [
      [["內側遠心"], ["外側近心", "外側遠心"]],
      rest + "16內側遠心出血 17外側近心出血 17外側遠心出血",
    ],
  ]) {
    const a = parse(init(1), answer(r, r.asks, places));
    assert.deepEqual(a.s, run(init(1), same));
    assert.deepEqual(a.warn, []);
  }
  // Nothing before the last depth-like pair is dragged into the question.
  assert.equal(unsure(init(1), "34 56 1/6 一七出血").asks[0].label, "17出血");
});
test("a list of teeth is also asked about when few or no sites are open", () => {
  const done = run(init(1), "34".repeat(24) + "繞回" + "45".repeat(24));
  let r = unsure(done, "一六、一七未出血");
  assert.deepEqual(
    r.asks[0].items.map((a) => a.depth),
    [null, null],
  );
  assert.deepEqual(r.s, done);
  const s = run(done, answer(r, r.asks, [["外側近心"], ["內側近心"]]));
  assert.equal(s.teeth[5].measurements.buccal[0].bop, false);
  assert.equal(s.teeth[6].measurements.lingual[2].bop, false);
  r = unsure(run(init(1), "34".repeat(23)), "一六、一七出血");
  assert.deepEqual(r.asks[0].items[0].depth, { n: 18, j: 0, p: 2 });
  assert.equal(r.asks[0].items[1].depth, null);
});
test("teeth named together before a site are teeth, and unclear ones are asked", () => {
  const two = "34 34 16外側近心出血 17外側近心出血";
  assert.deepEqual(
    run(init(1), "34 34 一六、一七外側近心出血"),
    run(init(1), two),
  );
  const r = unsure(init(1), "34 34 一六一七外側近心出血 56");
  assert.deepEqual(
    r.asks[0].choices.map((a) => a.label),
    ["16、17 號外側近心出血", "深度 1/6，17 號外側近心出血"],
  );
  assert.deepEqual(
    r.asks[0].choices.map((a) => run(init(1), a.text)),
    [run(init(1), two + " 56"), run(init(1), "34 34 1/6 17外側近心出血 56")],
  );
  for (const raw of ["34 34 56 一七外側近心出血", "34 34 1/6 一七外側近心出血"])
    assert.deepEqual(parse(init(1), raw).warn, []);
});

test("其餘未出血 fills measured sites only and later bleeding replaces it", () => {
  const { s } = parse(init(1), "34 34 56出血 其餘未出血 23");
  assert.deepEqual(
    face(s.teeth[0], 0).map((a) => a.bop),
    [false, false, true],
  );
  assert.equal(face(s.teeth[1], 0)[0].bop, null);
  const late = parse(s, "11外側近心出血").s;
  assert.equal(face(late.teeth[0], 0)[0].bop, true);
  assert.throws(() => parse(init(1), "其餘未出血"), /沒有已量測/);
});

test("a site named after a full outer side is recorded there unless it may be a leftover depth", () => {
  const side = "34".repeat(24);
  const at = (a) => a.s.teeth.flatMap((t) => face(t, 0).filter((x) => x.bop));
  // A gap as wide as PD 1 and AL 6, the word 號, or the start of a new batch.
  assert.equal(at(parse(init(1), side + "一六近心出血")).length, 1);
  assert.equal(at(parse(init(3), side + "34號近心出血")).length, 1);
  assert.equal(
    at(parse(run(init(3), side), "三四近心出血、三五遠心出血")).length,
    2,
  );
  // One pair too many: the last depths land behind a side that is already full.
  const r = unsure(init(3), side + "三四遠心出血");
  assert.equal(at(r).length, 0);
  const pick = (word) =>
    run(init(3), r.asks[0].choices.find((c) => c.label.includes(word)).text);
  assert.equal(face(pick("34 號 外側").teeth[3], 0)[2].bop, true);
  // Any face on this side can hold the extra pair.
  assert.equal(r.asks[0].choices[0].label, "前面多報了一組，從 31 外側 重報");
  assert.equal(r.asks[0].choices[0].text.trim(), "");
});
test("depths said in a row before bleeding are not a list of teeth", () => {
  assert.deepEqual(
    run(init(3), "三四三五三四出血"),
    run(init(3), "3/4 3/5 3/4出血"),
  );
  // Only the last of these can be a tooth, and as a depth it would be rare.
  assert.deepEqual(
    unsure(init(1), "一四一五一六出血 一四一三一六出血").asks.map(
      (a) => a.label,
    ),
    ["14、15、16出血", "16出血"],
  );
  // Teeth listed with 、 that were all measured may well be teeth.
  const outer = run(init(3), "45".repeat(24) + "繞回");
  assert.equal(unsure(outer, "三四、三五出血").asks[0].label, "34、35出血");
});
test("a depth that could look back at a measured tooth is stored and marked", () => {
  const outer = "45".repeat(24) + "繞回 " + "45 ".repeat(9),
    marks = (s, raw) =>
      parse(s, raw).maybeTooth.map((a) => [a.n, a.j, a.p, a.tooth]);
  assert.deepEqual(marks(init(3), outer + "三六出血"), [[35, 1, 0, 36]]);
  assert.deepEqual(marks(init(3), outer + "三六未出血"), [[35, 1, 0, 36]]);
  // Not in the middle of a face, not when it was read again, not when it was
  // typed as a depth, and not for a tooth that has no numbers yet.
  for (const raw of [
    outer + "45 三六出血",
    outer + "三六出血 重來 45",
    outer + "3/6出血",
    "三六出血",
  ])
    assert.deepEqual(marks(init(3), raw), [], raw);
  // The first words of a batch may look back from the middle of a face.
  const s = run(init(3), outer + "45");
  assert.deepEqual(marks(s, "三六出血"), [[35, 1, 1, 36]]);
  assert.equal(unsure(s, "三六正中出血").asks[0].choices.length, 3);

  // Switching frees the site, moves the numbers up and asks where 36 bled.
  const a = parse(init(3), outer + "三六出血 56 67"),
    r = unsure(init(3), a.maybeTooth[0].text);
  assert.equal(r.asks[0].items[0].depth, null);
  assert.deepEqual(
    run(init(3), answer(r, r.asks, [["外側遠心"]])),
    run(init(3), outer + "56 67 36外側遠心出血"),
  );
  // When it was a tooth, the side ends with one pair too many.
  assert.throws(
    () => parse(init(3), outer + "三六出血" + "45".repeat(15)),
    /先看 35 內側遠心，那一點可能是 36 號牙/,
  );
});
