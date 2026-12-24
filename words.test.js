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
  const text = answer(r, r.asks, [["內側遠心"]]);
  assert.match(text, /16內側遠心出血/);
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
    assert.match(r.log[0], /前一批最後一點 11 外側遠心 出血/);
  }
  assert.deepEqual(bleeding(run(s, "未出血")), ["11 0 distal false"]);
  // Later in the batch it keeps meaning the value just before it.
  assert.deepEqual(bleeding(run(s, "34 出血")), ["12 0 mesial true"]);
  const inner = run(init(3), "34".repeat(24) + "繞回 45");
  assert.match(parse(inner, "出血").log[0], /38 內側遠心/);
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
  assert.match(text, /36號內側近心出血/);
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
  // The words SOP v3.0 uses.
  assert.deepEqual([0, 1].map(sideName), ["外側", "內側"]);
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
    [null, null, false],
    [19, 0, true],
    [0, 9, true],
    [0, 0, true],
    [4, 0, true],
    [limits.pdDeep - 1, limits.pdDeep, false],
    [limits.pdDeep, limits.pdDeep, true],
    [2, 1 + limits.recession, false],
    [2, 2 + limits.recession, true],
  ])
    assert.equal(!!odd([{ pd, al }], 0), doubt, pd + "/" + al);
  assert.equal(odd([{ pd: 0, al: 9 }], 0), "PD 是 0、AL 比 PD 多 9");
  // Only neighbours are compared, and both of them are pointed out.
  const side = [3, 3, 8].map((pd) => ({ pd, al: pd }));
  assert.deepEqual(
    [0, 1, 2].map((p) => odd(side, p)),
    ["", "和旁邊的點差 5", "和旁邊的點差 5"],
  );
  const s = run(init(1), "19/0 0/9 3/4");
  assert.equal(s.h.length, 3);
  assert.equal(overview([s, init(2), init(3), init(4)]).odd, 2);
});
const texts = (s, raw) => asks(s, raw).asks[0].choices.map((a) => a.text);
test("a grade said for several teeth goes to each of them", () => {
  const s = run(init(1), "34 34 56");
  for (const raw of [
    "一六、一七動搖度二",
    "16和17動搖度2",
    "16號17號動搖度二",
    "十六、十七動搖度二",
  ]) {
    const a = run(s, raw);
    assert.deepEqual([a.teeth[5].mobility, a.teeth[6].mobility], [2, 2], raw);
    assert.equal(a.h.length, 3, raw);
  }
  // Without the pause mark, 16 may have been PD 1 and AL 6.
  const [both, one] = texts(s, "一六一七動搖度二 34").map((t) => run(s, t));
  assert.deepEqual(both, run(s, "16動搖度二 17動搖度二 34"));
  assert.deepEqual(one, run(s, "1/6 17動搖度二 34"));
  // In the lower jaw 33 and 34 are everyday depths, so the pause is not enough.
  assert.equal(asks(init(3), "33、34動搖度一").asks[0].choices.length, 2);
  // With nothing left to measure they can only be teeth.
  const outer = run(init(3), "34".repeat(24));
  assert.equal(run(outer, "33 34動搖度一").teeth[2].mobility, 1);
  // Asked in one batch, settled in the text for the next parse.
  const again = parse(s, "一六、一七動搖度二 34 34 56");
  assert.deepEqual(
    run(s, replaceFace(again, 12, 0, "33 44 55", 6)),
    run(s, "16動搖度二 17動搖度二 33 44 55"),
  );
});
test("talk is put aside and the numbers after it still count", () => {
  const s = run(init(1), "34 34 56");
  for (const raw of [
    "嘴巴再張大一點",
    "會痛嗎",
    "會不會流血？",
    "等一下，漱口三十秒",
  ]) {
    const r = parse(s, raw);
    assert.deepEqual(r.s, s, raw);
    assert.ok(r.aside.length && !r.log.length, raw);
  }
  for (const raw of [
    "等一下 三三二二四四",
    "吸一下口水 三三二二四四",
    "那個三三二二四四",
    "三三 會痛嗎 二二四四",
  ])
    assert.deepEqual(run(s, raw), run(s, "33 22 44"), raw);
  assert.deepEqual(parse(s, "嘴巴再張大一點 34").aside, ["嘴巴再張大一點"]);
});
test("unread words with numbers in them stop, because later sites would shift", () => {
  const s = run(init(1), "34 34 56");
  const [again, skip] = texts(s, "33 無三二二 44");
  // Nothing was read before this face, so nothing is left to say.
  assert.equal(again.trim(), "");
  assert.deepEqual(run(s, skip), run(s, "33 22 44"));
  for (const raw of ["三是 三四", "跳過 34", "三六植體", "34下一顆"])
    assert.ok(asks(s, raw).asks[0].choices.length, raw);
  // The live view stops there, since the rest may belong to another site.
  assert.equal(asks(s, "33 無三二二 44").s.h.length, 4);
});
test("bleeding after a side names its sites without the tooth", () => {
  const s = run(init(1), "34 34 56");
  for (const [raw, want] of [
    ["遠心出血", "11外側遠心出血"],
    ["近心遠心出血", "11外側近心出血 11外側遠心出血"],
    ["近心、遠心出血", "11外側近心出血 11外側遠心出血"],
    ["都出血", "11外側都出血"],
    ["三點都沒有出血", "11外側都未出血"],
    ["外側正中出血", "11外側正中出血"],
    ["33 44 55 遠心出血 66", "33 44 55 12外側遠心出血 66"],
    ["剛剛一六顎側近心也有出血", "16內側近心出血"],
    ["16內側近心出血 遠心出血", "16內側近心出血 16內側遠心出血"],
  ])
    assert.deepEqual(run(s, raw), run(s, want), raw);
  // 34 is the last depth here, not tooth 34.
  const low = run(init(3), "33 33 34遠心出血");
  assert.equal(low.h.length, 3);
  assert.deepEqual(bleeding(low), ["31 0 distal true"]);
  // A site without a number yet means something was missed.
  const r = asks(s, "33 44 遠心出血");
  assert.match(r.asks[0].note, /12 外側遠心還沒有數字/);
  // A tooth without its side is asked, and never guessed.
  assert.deepEqual(
    texts(s, "16遠心出血").map((t) => run(s, t)),
    [run(s, "16外側遠心出血"), run(s, "16內側遠心出血")],
  );
});
test("不對 with new numbers reads the last side again", () => {
  const s = run(init(1), "34 34 56 33 33 44");
  assert.deepEqual(
    run(s, "不對，三三三三五五"),
    run(init(1), "34 34 56 33 33 55"),
  );
  assert.deepEqual(
    run(s, "55 不對 66 66"),
    run(init(1), "34 34 56 33 33 44 66 66"),
  );
  assert.throws(() => parse(s, "不對"), /後面請接/);
  assert.throws(() => parse(init(1), "不對 33"), /沒有可回退/);
});
test("ten is split the one way that fits, and asked about otherwise", () => {
  const same = (raw, want) =>
    assert.deepEqual(run(init(1), raw), run(init(1), want), raw);
  same("七十六六四四", "7/10 6/6 4/4");
  same(
    "五六四六七十六六四四七十六七五五六六",
    "5/6 4/6 7/10 6/6 4/4 7/10 6/7 5/5 6/6",
  );
  same("7 10 6 6 4 4", "7/10 6/6 4/4");
  same("十、十一 十二 十三", "10/11 12/13");
  same("34 56 12", "3/4 5/6 1/2");
  // Seven digits leave 7 waiting, so the ten lines up with it.
  same("三四七 十六六", "3/4 7/10 6/6");
  assert.deepEqual(
    texts(init(1), "十九零三三三三"),
    ["19/0 3/3 3/3"].map((t) => " " + t + " "),
  );
  assert.deepEqual(
    texts(init(1), "10 12").map((t) => run(init(1), t)),
    [run(init(1), "10/12"), run(init(1), "1/0 1/2")],
  );
  assert.equal(
    asks(init(1), "十一十二 十三四").asks[0].choices.length > 1,
    true,
  );
  // The tooth at the end is still a question of its own.
  assert.equal(asks(init(1), "七十六六一六出血").asks[0].items[0].n, 16);
});
test("the rest of a grade can be called normal", () => {
  const s = run(init(1), "17動搖度二 其餘動搖度正常");
  assert.deepEqual(
    s.teeth.map((t) => t.mobility),
    [0, 0, 0, 0, 0, 0, 2, 0],
  );
  assert.ok(s.teeth.every((t) => t.furcation === null));
  assert.equal(run(s, "其他根叉正常").teeth[3].furcation, 0);
});

test("an unread number names its face and offers to read that face again", () => {
  const raw = "三三 二二 三三 五六 無六 四六",
    r = asks(init(1), raw),
    [ask] = r.asks;
  assert.deepEqual(ask.at, { n: 12, j: 0, p: 1 });
  assert.equal(ask.choices[0].label, "從這一面重報");
  assert.equal(ask.choices.at(-1).label, "略過這段");
  const again = run(init(1), ask.choices[0].text);
  assert.equal(again.h.length, 3);
  assert.equal(face(again.teeth[0], 0)[2].pd, 3);
  // At the start of a face there is nothing of it to remove.
  const [start] = asks(init(1), "33 22 33 無六 46").asks;
  assert.equal(start.at.n, 12);
  assert.equal(run(init(1), start.choices[0].text).h.length, 3);
  // The first pair of this face was stored with an earlier recording.
  const s = run(init(1), "33 22 33 56"),
    [later] = asks(s, "46 無六 33").asks;
  assert.equal(run(s, later.choices[0].text).h.length, 3);
});
test("talk in the middle of a face marks that face only", () => {
  assert.deepEqual(parse(init(1), "三三 試試 二二 三三").broken, ["11-0"]);
  assert.deepEqual(parse(init(1), "三 試試 三 二二 三三").broken, ["11-0"]);
  assert.deepEqual(
    parse(init(1), "三三二二三三 會痛嗎 三三二二三三").broken,
    [],
  );
  assert.deepEqual(parse(init(1), "會痛嗎 三三").broken, []);
});

test("text without spaces is cut where it stops making sense", () => {
  for (const raw of [
    "三三二二三三四四五五六六二三無六四六",
    "33223344556623無六46",
    "三三 二二 三三 四四 五五 六六 二三 無六 四六",
  ]) {
    const r = asks(init(1), raw),
      [ask] = r.asks;
    assert.deepEqual(ask.at, { n: 13, j: 0, p: 1 }, raw);
    assert.equal(ask.label, "無六", raw);
    assert.equal(r.s.h.length, 7, raw);
    assert.equal(run(init(1), ask.choices[0].text).h.length, 6, raw);
    assert.equal(run(init(1), ask.choices[1].text).h.length, 8, raw);
  }
  // Half a pair goes with the part that could not be read.
  assert.equal(asks(init(1), "332233五無46").asks[0].label, "五無");
  assert.equal(asks(init(1), "332233五無46").s.h.length, 3);
});
test("talk between whole faces is put aside without spaces too", () => {
  for (const raw of [
    "三三二二三三會痛嗎三三二二四四",
    "332233等一下332244",
    "332233這顆出血好多喔332244",
  ]) {
    const r = parse(init(1), raw);
    assert.equal(r.s.h.length, 6, raw);
    assert.equal(r.aside.length, 1, raw);
    assert.deepEqual(r.broken, [], raw);
    assert.ok(r.s.h.every((a) => a.n < 13));
    assert.deepEqual(bleeding(r.s), [], raw);
  }
  assert.deepEqual(parse(init(1), "三三二二會痛嗎三三").broken, ["11-0"]);
  // Behind half a pair it may have been numbers, so it is asked about.
  assert.equal(asks(init(1), "三三二會痛嗎二三三").asks.length, 1);
});
test("a command that can not be done yet keeps its own tooth", () => {
  assert.equal(asks(init(1), "三三二二三三一六植體").asks[0].label, "一六植體");
  assert.equal(asks(init(1), "三三二二三三下一顆三三").asks[0].label, "下一顆");
  assert.equal(asks(init(1), "三三二二三三下一顆三三").s.h.length, 4);
});
test("a full outer side settles which side bled", () => {
  const full = run(init(1), "343434".repeat(8));
  assert.deepEqual(run(full, "一六近心出血"), run(full, "16外側近心出血"));
});
test("filler that belongs to a short word counts as part of it", () => {
  for (const [raw, word, broken] of [
    ["三三四四三三好痛四四五五六六", "好痛", ["12-0"]],
    ["三三四四好痛三三", "好痛", ["11-0"]],
    ["三三四四痛啊三三", "痛啊", ["11-0"]],
    // Longer talk between two faces leaves nothing in doubt.
    ["三三四四三三會很痛嗎四四五五六六", "會很痛嗎", []],
  ]) {
    const r = parse(init(1), raw);
    assert.deepEqual([r.aside, r.broken], [[word], broken], raw);
  }
  // Alone, or behind a pause, one syllable may still be a number.
  for (const raw of ["三三四四痛三三三", "三三四四嗯是三三三"])
    assert.throws(() => parse(init(1), raw), /聽不懂/, raw);
});
test("two syllables between two faces may have been a pair", () => {
  assert.deepEqual(parse(init(1), "三三四四三三試試四四五五").broken, ["12-0"]);
  assert.deepEqual(parse(init(1), "三三四四三三 試試 四四五五").broken, []);
});
