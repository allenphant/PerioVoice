import test from "node:test";
import assert from "node:assert/strict";
import { init, parse, answer, cursor, face, replaceFace } from "./engine.js";
import { limits, odd } from "./limits.js";
import {
  movesLeft,
  sideName,
  siteName,
  sitesAcross,
  teethAcross,
} from "./names.js";
import { overview } from "./record.js";
const run = (s, raw) => parse(s, raw).s;
const bleeding = (s) =>
  s.teeth.flatMap((t) =>
    [0, 1].flatMap((j) =>
      face(t, j)
        .filter((a) => a.bop != null)
        .map((a) => [t.tooth, j, a.site, a.bop].join(" ")),
    ),
  );
const asks = (s, raw) => {
  try {
    parse(s, raw);
  } catch (e) {
    return e.prefix;
  }
  assert.fail(raw + " should ask");
};

test("dentists' names for the sides and sites mean the same place", () => {
  for (const [raw, want] of [
    ["16頰側近心出血", "16 0 mesial true"],
    ["一六唇側近心出血", "16 0 mesial true"],
    ["16 buccal mesial BOP", "16 0 mesial true"],
    ["16 Mesio-Buccal bleeding", "16 0 mesial true"],
    ["16近心頰側出血", "16 0 mesial true"],
    ["16號牙 頰側中央 有出血", "16 0 mid true"],
    ["16號遠中顎側出血", "16 1 distal true"],
    ["16顎側遠心BOP陽性", "16 1 distal true"],
    ["16 腭側遠心出血", "16 1 distal true"],
    ["16 distopalatal bop", "16 1 distal true"],
    ["16 midlingual no bleeding", "16 1 mid false"],
    ["16舌側正中沒有出血", "16 1 mid false"],
    ["16內側正中BOP陰性", "16 1 mid false"],
    ["16外側遠心未出血", "16 0 distal false"],
  ])
    assert.deepEqual(bleeding(run(init(1), raw)), [want], raw);
  assert.deepEqual(bleeding(run(init(1), "34 bop 34 no bop 56 沒出血 34")), [
    "11 0 mesial true",
    "11 0 mid false",
    "11 0 distal false",
  ]);
});
test("grades and missing teeth accept 號 and a spoken grade word", () => {
  const s = run(
    init(1),
    "14、18號缺牙 16號動搖度二度 17號 根叉一級 13動搖正常",
  );
  assert.deepEqual(
    s.teeth.filter((t) => t.is_missing).map((t) => t.tooth),
    [14, 18],
  );
  assert.deepEqual(
    [s.teeth[5].mobility, s.teeth[6].furcation, s.teeth[2].mobility],
    [2, 1, 0],
  );
});
test("16號出血 is a tooth, so only its sites are asked", () => {
  const s = run(init(1), "34 34 34");
  let r = asks(s, "16號出血 45");
  assert.deepEqual(
    r.asks[0].items.map((a) => [a.n, a.depth]),
    [[16, null]],
  );
  const text = answer(r, r.asks, [["顎側遠心"]]);
  assert.match(text, /16顎側遠心出血/);
  assert.deepEqual(bleeding(run(s, text)), ["16 1 distal true"]);
  r = asks(s, "一六、一七號牙沒出血");
  assert.equal(r.asks[0].no, true);
  assert.deepEqual(
    bleeding(run(s, answer(r, r.asks, [["頰側近心"], ["頰側正中"]]))),
    ["16 0 mesial false", "17 0 mid false"],
  );
  assert.throws(() => parse(s, "26號出血"), /目前象限/);
});
test("bleeding said first in a batch belongs to the last stored site", () => {
  const s = run(init(1), "34 34 56");
  for (const raw of ["出血", "BOP 34", "有出血 34 34 34"]) {
    const r = parse(s, raw);
    assert.deepEqual(bleeding(r.s), ["11 0 distal true"], raw);
    assert.match(r.log[0], /前一批最後一點 11 頰側遠心 出血/);
  }
  assert.deepEqual(bleeding(run(s, "未出血")), ["11 0 distal false"]);
  // Later in the batch it keeps meaning the value just before it.
  assert.deepEqual(bleeding(run(s, "34 出血")), ["12 0 mesial true"]);
  const inner = run(init(3), "34".repeat(24) + "繞回 45");
  assert.match(parse(inner, "出血").log[0], /38 舌側遠心/);
  // With nothing to point at, or something else said in between, it still stops.
  for (const [state, raw] of [
    [init(1), "出血"],
    [s, "16動搖度二 出血"],
    [s, "重來 出血"],
  ])
    assert.throws(() => parse(state, raw), /請指定出血位點/, raw);
});
test("stepping back to an empty chart lets missing teeth be declared", () => {
  let s = run(run(init(1), "34 34"), "重來");
  assert.deepEqual(s, init(1));
  s = run(s, "14缺牙 34");
  assert.equal(s.teeth[3].is_missing, true);
  assert.equal(run(init(1), "34 34 56 重來 14缺牙").phase, 0);
  // One face left is not empty, so the lock stays.
  s = run(run(init(1), "34 34 56 34"), "重來");
  assert.equal(s.phase, 1);
  assert.throws(() => run(s, "14缺牙"), /開始測量後/);
});
test("corrected text uses the names shown on screen", () => {
  const a = parse(init(3), "34 34 56 36內側近心出血");
  const text = replaceFace(a, 31, 0, "11 22 33", 6);
  assert.match(text, /36舌側近心出血/);
  assert.deepEqual(bleeding(run(init(3), text)), ["36 1 mesial true"]);
});
test("every chart shows the patient's right on the left", () => {
  const across = [1, 2, 3, 4].map((q) =>
    teethAcross(init(q)).map((t) => t.tooth),
  );
  assert.deepEqual(across[0], [18, 17, 16, 15, 14, 13, 12, 11]);
  assert.deepEqual(across[1], [21, 22, 23, 24, 25, 26, 27, 28]);
  assert.deepEqual(across[2], [31, 32, 33, 34, 35, 36, 37, 38]);
  assert.deepEqual(across[3], [48, 47, 46, 45, 44, 43, 42, 41]);
  for (const q of [1, 2, 3, 4])
    for (const j of [0, 1]) {
      const names = sitesAcross(q, j).map((p) => siteName(j, p));
      // Distal faces away from the midline, on both sides of the tooth.
      assert.deepEqual(
        names,
        q === 1 || q === 4
          ? ["遠心", "正中", "近心"]
          : ["近心", "正中", "遠心"],
      );
      // siteName agrees with the site the engine stores there.
      assert.deepEqual(
        face(init(q).teeth[0], j).map((a) => a.site),
        [0, 1, 2].map(
          (p) =>
            ({ 近心: "mesial", 正中: "mid", 遠心: "distal" })[siteName(j, p)],
        ),
      );
    }
  assert.deepEqual(
    [1, 2, 3, 4].map((q) => sideName(q, 1)),
    ["顎側", "顎側", "舌側", "舌側"],
  );
});
test("the highlight moves the way movesLeft says", () => {
  for (const q of [1, 2, 3, 4])
    for (const j of [0, 1]) {
      let s = init(q);
      if (j) s = run(s, "34".repeat(24) + "繞回");
      const column = () => {
        const c = cursor(s);
        return (
          teethAcross(s).findIndex((t) => t.tooth === c.t.tooth) * 3 +
          sitesAcross(q, c.j).indexOf(c.p)
        );
      };
      for (let k = 0, before = column(); k < 23; k++) {
        s = run(s, "3/4");
        const now = column();
        assert.equal(now - before, movesLeft(q, j) ? -1 : 1);
        before = now;
      }
    }
});
test("uncommon values are pointed out and still stored", () => {
  for (const [pd, al, doubt] of [
    [3, 4, false],
    [3, 0, false],
    [6, 9, false],
    [10, 11, false],
    [null, null, false],
    [19, 0, true],
    [0, 9, true],
    [0, 0, true],
    [4, 0, true],
    [limits.pdMax, limits.pdMax, false],
    [limits.pdMax + 1, limits.pdMax + 1, true],
    [2, 2 + limits.recession, false],
    [2, 3 + limits.recession, true],
  ])
    assert.equal(!!odd({ pd, al }), doubt, pd + "/" + al);
  assert.equal(odd({ pd: 0, al: 9 }), "PD 是 0、AL 比 PD 多 9");
  const s = run(init(1), "19/0 0/9 3/4");
  assert.equal(s.h.length, 3);
  assert.equal(overview([s, init(2), init(3), init(4)]).odd, 2);
});
