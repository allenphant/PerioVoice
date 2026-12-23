import test from "node:test";
import assert from "node:assert/strict";
import { init, parse, cursor, face } from "./engine.js";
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
  assert.equal(c.phase, 3);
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
  for (let cmd of [
    "三",
    "繞回",
    "一四缺牙",
    "一一FI二",
    "一六搖四",
    "二六分叉一",
  ])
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

import { replaceFace } from "./engine.js";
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
  const a = parse(init(1), "3434 455667");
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
        states.map((a) => a.phase === 2),
      );
      assert.deepEqual(loaded[q - 1], s);
    }
    assert.equal(overview(states).positive, 18);
    assert.equal(overview(states).checked, 18);
  }
});
test("import rejects duplicate, incompatible, partial, discontinuous or missing data conflicts", () => {
  for (const f of [
    (a) => a.pop(),
    (a) => (a[2] = a[1]),
    (a) => (a[0].furcation = 1),
    (a) => (a[1].is_missing = true),
    (a) => (a[2].measurements.buccal[0].pd = null),
    (a) => (a[0].measurements.buccal[0].pd = 44),
    (a) => (a[0].measurements.buccal[0].bop = "true"),
    (a) => Object.assign(a[4].measurements.lingual[2], { pd: 3, al: 4 }),
  ]) {
    const a = rows([run(init(1), "34".repeat(9)), init(2), init(3), init(4)]);
    f(a);
    assert.throws(() => readRecord(a));
  }
});
