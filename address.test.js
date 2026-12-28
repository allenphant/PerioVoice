// The chart keeps every number at its own tooth, side and site. These tests are
// about what happens when something is missing, extra or read in another order.
import test from "node:test";
import assert from "node:assert/strict";
import {
  arrange,
  cursor,
  face,
  init,
  legs,
  loss,
  parse,
  quadrants,
  setReport,
  toothOf,
} from "./engine.js";
import { miscount, pauseTone, startsInner } from "./flow.js";
import { odd } from "./limits.js";
import { audit, readRecord, rows, standard, standardLoss } from "./record.js";
const run = (s, raw) => parse(s, raw).s;
const stop = (s, raw) => {
  try {
    parse(s, raw);
  } catch (e) {
    assert.ok(e.prefix?.asks.length, raw + " should ask: " + e.message);
    return e.prefix;
  }
  assert.fail(raw + " should ask");
};
const pick = (s, raw, label) => {
  const choice = stop(s, raw).asks[0].choices.find((a) =>
    a.label.includes(label),
  );
  assert.ok(choice, label);
  return run(s, choice.text);
};
const mouth = (report = "pair") =>
  setReport(
    [1, 2, 3, 4].map((q) => init(q)),
    report,
  );
const only = (report) => mouth(report)[0];
// "11.0" is the outer side of 11, in the order it is stored.
const values = (s, where, key = "pd") => {
  const [n, j] = where.split(".");
  return face(toothOf(s, n), +j).map((a) => a[key]);
};
const next = (s) => {
  const c = cursor(s);
  return c && (c.wait ? "wait" : c.t.tooth + "." + c.j);
};
const file = (all) => JSON.parse(JSON.stringify(rows(all)));
const outer = "343434".repeat(8);

test("下一顆 stops at a face that is not exactly full, and nothing shifts", () => {
  for (const [name, bad, left] of [
    ["a lost pair", "3322", 1],
    ["a lost number", "33224", 1],
    ["an extra pair", "33224455", 2],
  ]) {
    const raw = "333333 下一顆 " + bad + " 下一顆 556677 下一顆",
      r = stop(init(1), raw);
    assert.equal(cursor(r.s).left, left, name);
    assert.deepEqual(values(r.s, "11.0"), [3, 3, 3], name);
    // Only the faces before the stop are in the draft.
    assert.ok(![5, 6, 7].every((v) => values(r.s, "13.0").includes(v)), name);
    assert.equal(pauseTone(r, 300).tone, "count", name);
  }
  const s = run(init(1), "333333 下一顆 332244 下一顆");
  assert.equal(next(s), "13.0");
});
test("after a lost pair the face is read again or left empty for later", () => {
  const raw = "333333 下一顆 3322 下一顆 556677";
  const again = pick(init(1), raw, "從這一面重報");
  assert.deepEqual([again.h.length, next(again)], [3, "12.0"]);
  const later = pick(init(1), raw, "先留白");
  assert.deepEqual(values(later, "12.0"), [null, null, null]);
  assert.deepEqual(values(later, "13.0"), [5, 6, 7]);
  // The gap is not forgotten when the side ends.
  const end = run(later, "下一顆 " + "343434 下一顆 ".repeat(5));
  assert.equal(next(end), "wait");
  assert.deepEqual(
    cursor(end).gaps.map((f) => f.t.tooth),
    [12],
  );
  assert.equal(startsInner(end, "", null), false);
  assert.match(stop(end, "繞回").asks[0].note, /外側 12 還沒報完/);
  assert.equal(next(pick(end, "繞回", "回去報 12")), "12.0");
  assert.equal(next(pick(end, "繞回", "留白，換邊")), "18.1");
  // Numbers never flow back into the gap by themselves.
  assert.match(stop(end, "334455").asks[0].note, /12 外側還空著/);
});
test("saying where to start again settles the mistake by voice", () => {
  const s = run(
    init(1),
    "333333 下一顆 3322 下一顆 445566 從十二重報 332244 下一顆 556677",
  );
  assert.deepEqual(values(s, "12.0"), [3, 2, 4]);
  assert.deepEqual(values(s, "13.0"), [5, 6, 7]);
  // It has to start at the broken face or before it.
  stop(init(1), "333333 下一顆 3322 下一顆 從十五重報 332244");
  // An unread number is covered in the same way.
  const t = run(init(1), "333333 33 無六 44 從一二重報 334455");
  assert.deepEqual(values(t, "12.0"), [3, 4, 5]);
});
test("pauses show a lost pair even when nobody says 下一顆", () => {
  // Two stretches in a row that hold whole faces but begin inside one.
  for (const first of ["3322", "33224455"])
    stop(run(init(1), "333333"), first + " 445566 334455");
  // Also when each stretch was written on its own.
  stop(run(run(init(1), "3322"), "445566"), "334455");
  // Half a pair before the pause is enough.
  stop(run(init(1), "333333"), "33224 445566");
  // One such stretch is what a rest inside a face looks like.
  assert.equal(run(init(1), "3344 556633 44 556677").h.length, 9);
  assert.equal(pick(init(1), "3322 445566 334455", "照順序收").h.length, 8);
  // Resting inside a face is normal.
  assert.equal(run(init(1), "3322 44 332244 33").h.length, 7);
  assert.equal(run(init(1), "33 22 44 33 22 44").h.length, 6);
});
test("a wrong count starts again behind the last face that was checked", () => {
  const first = (s, raw) => stop(s, raw).asks[0].choices[0];
  // 11 had a pair too many, which only shows at 12.
  const extra = first(init(1), "33333333 下一顆 334455 下一顆");
  assert.equal(extra.label, "從 11 外側 重報");
  assert.equal(extra.text.trim(), "");
  assert.equal(
    first(init(1), "333333 下一顆 33333333 下一顆").label,
    "從 12 外側 重報",
  );
  // Nothing before it is in doubt.
  assert.equal(
    first(init(1), "333333 下一顆 3333 下一顆").label,
    "從這一面重報",
  );
  // The faces in doubt are kept when they are written, also in between.
  const s = run(run(init(1), "333333 下一顆 3344"), "55 66 ".repeat(4));
  assert.deepEqual(s.loose, ["12-0", "13-0", "14-0", "15-0"]);
  const again = first(s, "下一顆");
  assert.equal(again.label, "從 12 外側 重報");
  assert.equal(next(run(s, again.text)), "12.0");
  assert.equal(run(s, again.text).h.length, 3);
  assert.equal(run(s, again.text).loose, undefined);
  // Checked faces further on keep their numbers.
  const jumped = run(init(1), "333333 下一顆 跳到14 445566 下一顆"),
    back = run(jumped, "跳到12 333333 3344"),
    { text } = first(back, "下一顆");
  assert.deepEqual(values(run(back, text), "14.0"), [4, 5, 6]);
  assert.equal(next(run(back, text)), "12.0");
  // A whole face can be lost too.
  const { asks } = stop(init(1), "333333".repeat(7) + " 繞回");
  assert.deepEqual(
    asks[0].choices.map((c) => c.label),
    [
      "18 缺牙，從 17 內側接著報",
      "回去報 18 外側",
      "這幾面留白，換邊",
      "從 11 外側 重報",
    ],
  );
  assert.equal(run(init(1), "333333".repeat(8) + " 繞回").loose, undefined);
  // Starting later than that is allowed, but it is pointed out.
  assert.match(
    parse(init(1), "33333333 334 下一顆 從十二重報 334455").warn.join(),
    /11 外側 沒有對齊過/,
  );
});
test("a sign in front of a margin is asked about and never dropped", () => {
  for (const [raw, label] of [
    ["324 退縮負一二一", "退縮負121"],
    ["324 退縮-1-2-1", "退縮負1負2負1"],
    ["324 正中退縮減二", "正中退縮減2"],
    ["324 蓋過 加一", "蓋過 加1"],
    ["324 -121", "負121"],
  ]) {
    const { asks, s } = stop(setReport([init(1)], "pd")[0], raw);
    assert.equal(asks[0].label.replace(/ +/g, " "), label, raw);
    assert.equal(asks[0].choices.length, 1);
    assert.ok(values(s, "11.0", "margin_mm").every((v) => v === null));
  }
  const pd = setReport([init(1)], "pd")[0];
  assert.equal(pick(pd, "324 退縮負121 434", "先不收").h.length, 6);
  assert.deepEqual(values(run(pd, "324 正中退縮二"), "11.0", "margin_mm"), [
    null,
    2,
    null,
  ]);
});
test("重來 right after a stop reads only that face again", () => {
  const good = run(init(1), "333333 下一顆 332244 下一顆 556677");
  for (const said of ["3322 下一顆", "33224 下一顆", "3322445 下一顆"])
    assert.deepEqual(
      run(init(1), "333333 下一顆 " + said + " 重來 332244 下一顆 556677")
        .teeth,
      good.teeth,
      said,
    );
  // The next face was begun before the tone was heard.
  assert.deepEqual(
    run(init(1), "333333 下一顆 3322 下一顆 5566 重來 332244 下一顆 556677")
      .teeth,
    good.teeth,
  );
  // Not after another whole face, and not when an earlier face is in doubt.
  // Both teeth could be meant.
  for (const raw of [
    "333333 下一顆 3322 下一顆 556677 重來 556677 下一顆",
    "333333 33224 下一顆 重來 332244 下一顆",
    "333333 下一顆 33224455 下一顆 重來 332244 下一顆",
  ])
    stop(init(1), raw);
  // Going on after a stop counts, so that the tone sounds again.
  const since = (raw) => stop(init(1), raw).asks[0].since;
  assert.equal(since("333333 下一顆 3322 下一顆"), 0);
  assert.equal(since("333333 下一顆 3322 下一顆 556677 下一顆"), 1);
});
test("下一顆 with nothing in between may be a lost face", () => {
  const raw = "333333 下一顆 下一顆 445566";
  assert.match(stop(init(1), raw).asks[0].note, /12 外側還沒有數字/);
  assert.deepEqual(values(pick(init(1), raw, "留白"), "13.0"), [4, 5, 6]);
  assert.deepEqual(values(pick(init(1), raw, "不收"), "12.0"), [4, 5, 6]);
  // Skipping and then saying 下一顆 is one step, not two.
  assert.equal(next(run(init(1), "333333 下一顆 跳過 下一顆")), "13.0");
});
test("a tooth number checks where the next numbers go", () => {
  const s = run(init(1), "333333 12號 445566");
  assert.deepEqual(values(s, "12.0"), [4, 5, 6]);
  const raw = "333333 14號 445566";
  assert.match(stop(init(1), raw).asks[0].note, /應該是 12 外側，你說 14/);
  const jumped = pick(init(1), raw, "就從 14 開始");
  assert.deepEqual(values(jumped, "14.0"), [4, 5, 6]);
  assert.deepEqual(values(jumped, "12.0"), [null, null, null]);
  stop(init(1), "3333 12號 445566");
  stop(init(1), "333333 445566 12號 445566");
});
test("bleeding at a site without a number points to a lost pair", () => {
  assert.equal(stop(init(1), "3333 遠心出血").asks[0].at.n, 11);
  // A named tooth keeps its address, with a reminder.
  const r = parse(init(1), "333333 16外側遠心出血");
  assert.deepEqual(r.early, ["16 外側遠心"]);
  assert.equal(miscount(r).kind, "ask");
  assert.deepEqual(values(r.s, "16.0", "bop"), [null, null, true]);
});
test("三四出血 is the site just read, with a mark when it may be a tooth", () => {
  const plain = parse(init(3), "454545 三四出血");
  assert.deepEqual(values(plain.s, "32.0", "bop"), [true, null, null]);
  assert.deepEqual(plain.maybeTooth, []);
  // 36 is measured, and this is the start of a face.
  const r = parse(init(3), "454545".repeat(6) + " 三六出血 45 45");
  assert.deepEqual(
    r.maybeTooth.map(({ n, j, p, tooth }) => [n, j, p, tooth]),
    [[37, 0, 0, 36]],
  );
  const swapped = stop(init(3), r.maybeTooth[0].text);
  assert.equal(swapped.asks[0].items[0].n, 36);
  assert.deepEqual(values(swapped.s, "37.0"), [4, 4, null]);
});
test("one site is corrected and everything else stays", () => {
  const s = run(init(1), "333333 334455 遠心出血");
  const a = run(s, "11外側遠心改六七");
  assert.deepEqual(values(a, "11.0"), [3, 3, 6]);
  assert.deepEqual(values(a, "11.0", "al"), [3, 3, 7]);
  assert.deepEqual(a.teeth[1], s.teeth[1]);
  assert.deepEqual(next(a), next(s));
  assert.deepEqual(values(run(s, "近心改 7/10"), "12.0"), [7, 4, 5]);
  assert.deepEqual(values(run(s, "改56"), "12.0"), [3, 4, 5]);
  assert.deepEqual(values(pick(s, "11遠心改67", "外側"), "11.0"), [3, 3, 6]);
  stop(s, "16外側遠心改67");
});
test("jump, skip and read one face again", () => {
  let s = run(init(1), "333333 跳到十六 554477 445566");
  assert.deepEqual(values(s, "16.0"), [5, 4, 7]);
  assert.deepEqual(values(s, "17.0"), [4, 5, 6]);
  s = run(s, "跳到12 334455");
  assert.deepEqual(values(s, "12.0"), [3, 4, 5]);
  // Walking over 16 again is pointed out, and its numbers are kept.
  s = run(s, "跳過 14號 333333 444444");
  assert.equal(next(s), "18.0");
  assert.match(parse(s, "555555").warn[0], /16、17 之前已經報過/);
  const again = run(s, "16號重報 666666");
  assert.deepEqual(values(again, "16.0"), [6, 6, 6]);
  assert.deepEqual(values(again, "17.0"), [4, 5, 6]);
  assert.equal(next(again), "18.0");
  assert.match(stop(s, "跳到16").asks[0].note, /已經有數字/);
  // A skipped side is not a gap.
  assert.equal(next(run(run(s, "555555"), "繞回")), "18.1");
});
test("reading again from a tooth clears the rest of that side only", () => {
  const s = run(init(1), outer + "繞回 455667 555555");
  const a = run(s, "從17外側重報");
  assert.deepEqual(values(a, "16.0"), [3, 3, 3]);
  assert.deepEqual(values(a, "17.0"), [null, null, null]);
  assert.deepEqual(values(a, "18.1"), [4, 5, 6]);
  assert.equal(next(a), "17.0");
});
test("a missing tooth can be declared midway without losing others", () => {
  const s = run(init(1), "333333 334455");
  const a = run(s, "一三缺牙 556677");
  assert.equal(toothOf(a, 13).is_missing, true);
  assert.deepEqual(values(a, "14.0"), [5, 6, 7]);
  assert.deepEqual(values(a, "12.0"), [3, 4, 5]);
  // Its own numbers are only cleared after a yes.
  assert.match(stop(s, "12缺牙").asks[0].note, /已有檢查資料/);
  const gone = pick(s, "12缺牙", "清掉 12");
  assert.equal(toothOf(gone, 12).is_missing, true);
  assert.deepEqual([gone.h.length, next(gone)], [3, "13.0"]);
  // The side just read belonged to the tooth after the missing one.
  const wrong = run(s, "不對，一二缺牙 334455");
  assert.equal(toothOf(wrong, 12).is_missing, true);
  assert.deepEqual(values(wrong, "13.0"), [3, 4, 5]);
  // Only the last 34 is the tooth. The ones before it are depths.
  const low = run(run(init(3), "333333"), "34 34 34缺牙");
  assert.equal(low.h.length, 5);
  assert.equal(toothOf(low, 34).is_missing, true);
});

test("every route reads each side of each tooth once, sites in walking order", () => {
  for (const [key, first, turn] of [
    ["arch", "18.0", ["18.0", "28.1", "48.0", "38.1"]],
    ["archInner", "18.0", ["18.0", "28.1", "48.1", "38.0"]],
  ]) {
    const [s] = arrange(mouth(), key);
    assert.equal(next(s), first);
    const list = legs(s);
    assert.deepEqual(
      list.map((leg) => leg.faces[0].t.tooth + "." + leg.j),
      turn,
    );
    const all = list.flatMap((leg) =>
      leg.faces.map((f) => f.t.tooth + "." + f.j),
    );
    assert.equal(new Set(all).size, 64);
    for (const leg of list)
      for (const { t, j, order } of leg.faces) {
        const site = face(t, j)[order[0]].site,
          right = [1, 4].includes(t.quadrant),
          forward =
            leg.faces[0].t.tooth % 40 === 18 || leg.faces[0].t.tooth === 48;
        // Walking from the patient's right, a right tooth starts distally.
        assert.equal(site, right === forward ? "distal" : "mesial", t.tooth);
      }
  }
});
test("the chart does not depend on the route that filled it", () => {
  const all = mouth();
  all[0] = run(all[0], outer + "繞回" + "455667".repeat(8));
  all[1] = run(all[1], "28缺牙 333333");
  const [arch] = arrange(all, "arch");
  assert.deepEqual(rows([arch]), rows(all));
  assert.deepEqual(standard([arch]), standard(all));
  assert.equal(next(arch), "22.0");
  const back = arrange([run(arch, "445566")], "sop");
  assert.deepEqual(values(back[1], "22.0"), [4, 5, 6]);
  assert.deepEqual(back[0], all[0]);
  assert.match(audit([arch]), /48 \/ 48/);
});
test("a whole-mouth route turns only when each part is complete", () => {
  let [s] = arrange(mouth("pd"), "arch");
  s = run(s, "323".repeat(16));
  assert.equal(next(s), "wait");
  assert.throws(() => parse(s, "換下顎"), /接下來是上顎內側/);
  s = run(run(s, "換顎側"), "323".repeat(16));
  assert.equal(next(run(s, "換下顎")), "48.0");
});

test("AL follows from PD and the gum margin, and stays blank without it", () => {
  const s = run(
    only("pd"),
    "三二三 退縮一二一 五四五 蓋過三三三 323 434 無退縮",
  );
  const al = (n) => face(toothOf(s, n), 0).map((a) => loss(toothOf(s, n), a));
  assert.deepEqual(al(11), [4, 4, 4]);
  assert.deepEqual(al(12), [2, 1, 2]);
  assert.deepEqual(al(13), [null, null, null]);
  assert.deepEqual(al(14), [null, null, null]);
  assert.deepEqual(values(s, "14.0", "cej"), ["hidden", "hidden", "hidden"]);
  // The calculated number is never stored as if someone had said it.
  assert.deepEqual(values(s, "11.0", "al"), [null, null, null]);
  // Correcting PD moves AL with it.
  const a = run(s, "11外側近心改5");
  assert.equal(loss(toothOf(a, 11), face(toothOf(a, 11), 0)[0]), 6);
  assert.match(stop(s, "222 蓋過333").asks[0].note, /小於 0/);
  assert.deepEqual(
    values(pick(s, "222 退縮二", "正中退縮"), "15.0", "margin_mm"),
    [null, 2, null],
  );
  // The SOP way already says AL.
  stop(init(1), "343434 退縮121");
});
test("PD alone stops at any face that is not three numbers", () => {
  const s = only("pd");
  for (const raw of [
    "323 32 324",
    "323 3324",
    "2213",
    "七十六四",
    "323 32下一顆",
  ])
    stop(s, raw);
  assert.deepEqual(values(run(s, "10 6 4"), "11.0"), [10, 6, 4]);
  assert.deepEqual(values(run(s, "十四五"), "11.0"), [10, 4, 5]);
  assert.deepEqual(values(run(s, "3/2/3 4/3/4"), "12.0"), [4, 3, 4]);
  // Resting inside a face is not an error.
  assert.equal(cursor(run(s, "323 32")).left, 1);
  assert.equal(pauseTone(stop(s, "32332"), 6000).tone, "wait");
});
test("an implant keeps its second number without calling it AL", () => {
  const all = mouth(),
    s = run(all[2], "36植體 " + "343434".repeat(5) + "455667 都出血");
  all[2] = s;
  const t = toothOf(s, 36);
  assert.equal(t.is_implant, true);
  assert.deepEqual(values(s, "36.0", "al"), [5, 6, 7]);
  assert.deepEqual(
    face(t, 0).map((a) => loss(t, a)),
    [null, null, null],
  );
  assert.deepEqual(values(quadrants(all)[2], "36.0", "al"), [null, null, null]);
  // The SOP file is what it always was, with a note before exporting.
  assert.equal(standard(all)[21].measurements.buccal[0].al, 5);
  assert.ok(standardLoss(all).some((a) => /36 是植體/.test(a)));
  assert.match(stop(s, "36根叉一").asks[0].note, /植體，沒有根叉/);
  assert.equal(
    toothOf(pick(run(init(3), "36根叉二"), "36植體", "清掉根叉"), 36).furcation,
    null,
  );
  assert.deepEqual(readRecord(file(all))[2].teeth, s.teeth);
});
test("each furcation entrance is kept, and the tooth shows the highest", () => {
  const s = run(init(1), "16頰側根叉二，遠心根叉一");
  const t = toothOf(s, 16);
  assert.deepEqual(t.furcation_sites, { buccal: 2, distal: 1 });
  assert.equal(t.furcation, 2);
  assert.throws(() => run(init(4), "46近心根叉一"), /沒有近心這個入口/);
  assert.equal(toothOf(run(s, "16根叉一"), 16).furcation_sites, undefined);
  assert.deepEqual(
    readRecord(file([s, init(2), init(3), init(4)]))[0].teeth,
    s.teeth,
  );
});

test("not measured, left out, missing and zero stay four different things", () => {
  const s = run(init(1), "18缺牙 0/3 33 33 跳過"),
    [again] = readRecord(file([s, init(2), init(3), init(4)]));
  assert.deepEqual(again.teeth, s.teeth);
  assert.equal(next(again), "13.0");
  assert.equal(values(again, "11.0")[0], 0);
  assert.deepEqual(toothOf(again, 12).skipped, ["buccal"]);
  assert.deepEqual(values(again, "13.0"), [null, null, null]);
  assert.equal(toothOf(again, 18).is_missing, true);
});
test("files keep their gaps, their place and the way they were read", () => {
  const all = mouth("pd");
  all[0] = run(all[0], "323 退縮121 跳到14 434 溢膿");
  const again = readRecord(file(all), [{ leg: 0, at: 14 }]);
  assert.deepEqual(again[0].teeth, all[0].teeth);
  assert.equal(next(again[0]), "15.0");
  // Without the place, the first gap comes first.
  assert.equal(next(readRecord(file(all))[0]), "12.0");
  // The standard file has only PD and AL. What it says is read back.
  const std = readRecord(standard(all).map((t) => ({ ...t, furcation: 0 })));
  assert.deepEqual(standard(std), standard(all));
  assert.ok(standardLoss(all).some((a) => /3 點沒有 AL/.test(a)));
});
test("far margins are pointed out, blank ones are not", () => {
  assert.equal(odd([{ pd: 3, al: null, margin_mm: null }], 0), "");
  assert.equal(odd([{ pd: 3, al: 9, margin_mm: 6 }], 0), "");
  assert.match(odd([{ pd: 3, al: 10, margin_mm: 7 }], 0), /退縮有 7/);
});

test("a wisdom tooth called missing only at 繞回 does not cost the side", () => {
  const face = "343434 ",
    inner = "333333 ",
    outer = (n) => face.repeat(n) + "繞回 ",
    gone = (s, n) => toothOf(s, n).is_missing;
  // Never assumed: a face lost on the way looks the same.
  const { asks } = stop(init(1), outer(7));
  assert.deepEqual(asks[0].forgotten, [18]);
  assert.ok(!gone(stop(init(1), outer(7)).s, 18));
  // Tapped, said, said once numbers of the inner side were read, one by one.
  for (const text of [
    asks[0].choices[0].text + inner,
    outer(7) + "一八缺牙 " + inner,
    outer(7) + inner + "一八缺牙",
  ]) {
    const s = run(init(1), text);
    assert.ok(gone(s, 18), text);
    assert.deepEqual(values(s, "17.1"), [3, 3, 3], text);
    assert.deepEqual(values(s, "17.0"), [3, 3, 3], text);
  }
  for (const said of ["一七、一八缺牙 ", "一八缺牙 一七缺牙 "]) {
    const s = run(init(1), outer(6) + said + inner);
    assert.ok(gone(s, 17) && gone(s, 18), said);
    assert.deepEqual(values(s, "16.1"), [3, 3, 3], said);
  }
  // Only one of two, or another tooth: it still asks.
  assert.deepEqual(
    stop(init(1), outer(6) + "一八缺牙").asks[0].forgotten,
    [17],
  );
  assert.deepEqual(
    stop(init(1), outer(7) + "一七缺牙").asks[0].forgotten,
    [18],
  );
  // Three teeth, or one that was examined, are not simply forgotten.
  for (const text of [outer(5), face.repeat(7) + "18動搖度二 繞回"])
    assert.equal(stop(init(1), text).asks[0].forgotten, undefined, text);
  // The tooth is there after all.
  const back = run(init(1), outer(7) + "跳到一八 " + face + "繞回 " + inner);
  assert.deepEqual(values(back, "18.1"), [3, 3, 3]);
  assert.equal(next(run(init(1), outer(7) + "從一一重報 " + face)), "12.0");
});

test("faces stay in doubt when the last tooth was called missing late", () => {
  const face = "343434 ",
    seven = [11, 12, 13, 14, 15, 16, 17].map((n) => n + "-0"),
    outer = (s) => (s.loose ?? []).filter((k) => k.endsWith("-0"));
  const said = run(init(1), face.repeat(7) + "繞回 一八缺牙 333333 下一顆");
  assert.deepEqual(outer(said), seven);
  // Also when each part is written on its own.
  const parts = run(
    run(init(1), face.repeat(7) + "一八缺牙"),
    "繞回 333333 下一顆",
  );
  assert.deepEqual(outer(parts), seven);
  // 下一顆, or calling it missing first, shows that nothing was lost.
  for (const text of [
    (face + "下一顆 ").repeat(7) + "繞回 一八缺牙",
    "一八缺牙 " + face.repeat(7) + "繞回",
  ])
    assert.deepEqual(outer(run(init(1), text)), [], text);
  // A wrong count on the inner side starts again there.
  assert.equal(
    stop(said, "3333 下一顆").asks[0].choices[0].label,
    "從這一面重報",
  );
});

test("filling the last gap by hand hides no lost face", () => {
  const seven = [11, 12, 13, 14, 15, 16, 17].map((n) => n + "-0"),
    outer = (s) => seven.filter((k) => s.loose?.includes(k)),
    // 14 was not heard, so the values of 15 to 18 sit one tooth further in front.
    heard = [2, 3, 4, 6, 7, 8, 9]
      .map((d) => (d + "9").repeat(3) + " ")
      .join(""),
    [, back, blank] = stop(init(1), heard + "繞回").asks[0].choices,
    eight = "999999 ",
    inner = "繞回 333333 下一顆";
  assert.match(back.label, /回去報 18/);
  assert.match(blank.label, /留白/);
  for (const text of [
    back.text + eight + inner,
    back.text + eight + "下一顆 " + inner,
    heard + "跳到一八 " + eight + inner,
    heard + "繞回 跳到一八 " + eight + inner,
    heard + "18外側跳過 " + inner,
    blank.text + " 333333 下一顆",
  ]) {
    const { s, late } = parse(init(1), text);
    assert.deepEqual(outer(s), seven, text);
    assert.equal(late.length, 7, text);
  }
  // Said face by face, nothing can be lost.
  const checked = "343434 下一顆 ".repeat(7);
  for (const text of ["跳到一八 " + eight, "18外側跳過 "]) {
    const { s, late } = parse(init(1), checked + text + inner);
    assert.deepEqual([outer(s), late], [[], []], text);
  }
  // Reading a face again settles it, and only that one.
  const again = run(run(init(1), back.text + eight), "14號外側重報 555555");
  assert.ok(!again.late.includes("14-0") && again.late.includes("13-0"));
  // Another route keeps the marks too.
  const [mouth] = arrange([again, ...[2, 3, 4].map(init)], "arch");
  assert.equal(outer(mouth).length, 7);
  assert.deepEqual([...mouth.late].sort(), [...again.late].sort());
});
