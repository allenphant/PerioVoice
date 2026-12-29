import test from "node:test";
import assert from "node:assert/strict";
import { arrange, init, parse, setReport } from "./engine.js";
import {
  byKeyShort,
  byKeyText,
  cancelQuestion,
  forgottenText,
  nextPlace,
  orders,
  readsAgain,
  sideDone,
  signature,
  spoken,
  summary,
  unanswered,
  unsaid,
  wasTold,
} from "./talk.js";

const face = "34 34 34 下一顆 ",
  side = face.repeat(8);
const read = (text, state = init(1)) => parse(state, text);
const sum = (text, state = init(1), look) =>
  summary(state, read(text, state), "右上", look).text;
const after = (text) => {
  try {
    return read(text);
  } catch (e) {
    return e.prefix;
  }
};

test("nothing between 暫停 and 繼續 belongs to the chart", () => {
  const all = (text, asked) => orders(text, asked);
  assert.deepEqual(all("三四 五六"), {
    text: "三四 五六",
    resting: false,
    order: null,
    after: "",
    during: "",
  });
  assert.deepEqual(
    [all("三四 暫停 五六 會痛嗎").text, all("三四 暫停 五六").resting],
    ["三四", true],
  );
  // Neither do answers to the app count meanwhile.
  assert.deepEqual(all("三四 暫停 確認 取消"), {
    text: "三四",
    resting: true,
    order: null,
    after: "",
    during: "確認 取消",
  });
  assert.equal(all("三四 暫停 五六 繼續 三九").text, "三四 三九");
  assert.equal(all("三四暫停五六繼續三九").text, "三四 三九");
  assert.equal(all("三四 暫停 我們繼續 三九").text, "三四 三九");
  assert.equal(all("三四 先暫停一下 五六").text, "三四 先");
  assert.equal(all("暂停 五六 继续 三九").text, "三九");
  // Talk to the patient does not end the pause.
  assert.ok(all("暫停 你繼續張開嘴巴").resting);
  assert.ok(all("暫停 等一下再繼續喝水").resting);
  assert.ok(!all("三四 不要暫停").resting);
});

test("an answer has to stand alone or behind numbers", () => {
  const order = (text, asked) => orders(text, asked).order;
  for (const text of [
    "確認",
    "三四 確認",
    "三四確認",
    "好 確認",
    "確認寫入",
    "确认",
    "確認了",
    "三四 確認喔",
  ])
    assert.equal(order(text), "confirm", text);
  for (const text of ["取消", "三四取消", "確認取消", "遠心出血取消", "取消了"])
    assert.equal(order(text), "cancel", text);
  for (const text of [
    "我們再確認一下",
    "你確認過嗎",
    "確認了嗎",
    "確認一下",
    "不確認",
    "取消預約",
    "要不要取消",
  ])
    assert.equal(order(text), null, text);
  // 繼續 answers an open question and means nothing otherwise.
  assert.equal(order("繼續"), null);
  assert.equal(orders("繼續 三四").text, "三四");
  assert.equal(order("繼續", true), "continue");
  assert.deepEqual(orders("五六 確認 三四三四"), {
    text: "五六",
    resting: false,
    order: "confirm",
    after: "三四三四",
    during: "",
  });
  assert.equal(orders("確認三四三四").after, "三四三四");
  assert.equal(orders("確認了 三四三四").after, "三四三四");
  assert.equal(orders("三四 確認了").text, "三四");
  assert.equal(orders("暫停 五六 繼續了 三九").text, "三九");
});

test("an answer that came before the question is taken out", () => {
  assert.equal(unanswered("確認"), "");
  assert.equal(unanswered("確認 確認了 三四三四"), "三四三四");
  assert.equal(unanswered("遠心出血 確認 五六"), "遠心出血 五六");
  assert.equal(unanswered("取消 暫停 五六"), "暫停 五六");
  assert.equal(unanswered("三四 五六"), "三四 五六");
});

test("reading on during a pause is told from talk", () => {
  for (const text of ["三四三四三四", "3 4 3 4 3 4", "三四 下一顆"])
    assert.ok(readsAgain(text), text);
  for (const text of ["等我三分鐘", "這兩顆會痛嗎", "三四", ""])
    assert.ok(!readsAgain(text), text);
  assert.equal(orders("三四 暫停 五六 五六").during, "五六 五六");
});

test("the end of a side is noticed once nothing is missing", () => {
  assert.ok(!sideDone(null));
  assert.ok(!sideDone(after(face.repeat(7))));
  assert.ok(!sideDone(after(face.repeat(7) + "34 34")));
  assert.ok(sideDone(after(side)));
  assert.ok(sideDone(after(side + "繞回")), "繞回 alone starts nothing");
  assert.ok(!sideDone(after(side + "繞回 34")));
  assert.ok(sideDone(after(side + "繞回 " + side)));
  // Only remarks were made.
  assert.ok(!sideDone(read("16外側近心出血", read(side).s)));
  assert.equal(signature(read(side)), signature(read(side + "繞回")));
  assert.notEqual(signature(read(side)), signature(read(side + "遠心出血")));
});

test("the summary counts teeth, bleeding and places to look at", () => {
  assert.equal(sum(side), "右上外側 8 顆，沒有報出血。");
  assert.equal(
    sum("18缺牙 " + "34 34 34出血 ".repeat(2) + face.repeat(5)),
    "右上外側 7 顆，出血 兩 點。缺牙，一八。",
  );
  assert.equal(
    sum("34 39 34 " + face.repeat(7)),
    "右上外側 8 顆，沒有報出血。1 處要看，一一正中 PD 三、AL 九。",
  );
  assert.equal(
    sum(side, init(1), ["12-0", "13-0", "14-0", "15-0"]),
    "右上外側 8 顆，沒有報出血。4 處要看，一二、一三、一四這幾顆。",
  );
  assert.equal(
    sum(face.repeat(6)),
    "右上外側 6 顆，沒有報出血，還有 兩 顆沒報完。",
  );
  // Both sides in one draft.
  assert.equal(
    sum(side + "都出血 繞回 " + side),
    "右上外側 8 顆，出血 3 點。右上內側 8 顆，沒有報出血。",
  );
  // The side counts, not only this recording.
  assert.equal(
    sum(face.repeat(4), read("34 34 34出血 " + face.repeat(3)).s),
    "右上外側 8 顆，出血 1 點。",
  );
});

test("the summary names what is stored outside that side", () => {
  const outer = read(side).s;
  assert.equal(
    sum("繞回 " + side + "16外側近心出血 17動搖度二", outer),
    "右上內側 8 顆，沒有報出血。動搖度或根叉，一七。另外補了出血 1 點。",
  );
  assert.equal(sum("17動搖度二 16根叉一", outer), "動搖度或根叉，一六、一七。");
  assert.equal(sum("11外側遠心改4/4", outer), "另外改了 1 點深度。");
  assert.equal(
    sum("嘴巴再張大一點 " + side),
    "右上外側 8 顆，沒有報出血。1 句話沒有記。",
  );
});

test("a route through the mouth names the jaw", () => {
  const [mouth] = arrange(setReport([1, 2, 3, 4].map(init), "pd"), "arch");
  const draft = read("323 ".repeat(16), mouth);
  assert.ok(sideDone(draft));
  assert.equal(
    summary(mouth, draft, "全口").text,
    "上顎外側 16 顆，沒有報出血。",
  );
});

test("the second time only what changed is said", () => {
  const state = init(1),
    first = summary(state, read(side), "右上"),
    again = (text, told = first) =>
      summary(state, read(text), "右上", [], told);
  assert.ok(first.clear);
  assert.ok(wasTold(read(side + "遠心出血"), first));
  assert.ok(!wasTold(read(side + "繞回 " + side), first));
  assert.ok(!wasTold(null, first));
  const bled = again(side + "遠心出血");
  assert.equal(bled.text, "出血共 1 點。");
  assert.equal(again(side + "遠心出血 近心出血", bled).text, "出血共 兩 點。");
  assert.equal(again(side, bled).text, "沒有出血了。");
  // Asked for again with nothing new, it is all said.
  assert.equal(again(side).text, first.text);
  const changed = again(side + "11外側遠心改5/6");
  assert.equal(changed.text, "一一改過。");
});

test("a rare value that was said out loud needs no look", () => {
  const state = init(1),
    of = (text, look, told) => summary(state, read(text), "右上", look, told),
    one = of("34 39 34 " + face.repeat(7));
  assert.ok(one.clear);
  // More than two are only named, and have to be looked at.
  assert.ok(!of("39 39 39 " + face.repeat(7)).clear);
  // A number that may be missing can not be heard in the summary.
  assert.ok(!of(side, ["12-0"]).clear);
  assert.ok(!of("嘴巴再張大一點 " + side).clear);
  // It stays known when only changes are said.
  const later = of("34 39 34 " + face.repeat(7) + "遠心出血", [], one);
  assert.equal(later.text, "出血共 1 點。");
  assert.ok(later.clear);
});

test("reminders that the summary leaves out are known", () => {
  assert.ok(!unsaid(read(side)));
  assert.ok(!unsaid(read("12缺牙 " + face.repeat(7))));
  assert.ok(unsaid(read("16外側近心出血")), "bleeding without a depth");
});

test("tooth numbers are said digit by digit", () => {
  assert.equal(
    spoken("停在 14 外側，「下一顆」待確認"),
    "停在 一四 外側， 下一顆 待確認",
  );
  assert.equal(spoken("PD 有 11"), "PD 有 11");
  assert.equal(nextPlace(init(1)), "從一一外側");
  assert.equal(nextPlace(read(side).s), "外側報完了");
  assert.match(cancelQuestion(read(face + face)), /報的 兩 面嗎？再說一次取消/);
});

test("teeth nobody read are named the way they are said", () => {
  assert.equal(forgottenText([18]), "一八 還沒報，缺牙請說一八缺牙");
  assert.equal(
    forgottenText([17, 18]),
    "一七、一八 還沒報，缺牙請說一七、一八缺牙",
  );
});

test("offline, the words that need a key say which one", () => {
  for (const word of ["確認", "取消", "暫停"])
    assert.match(byKeyText(word), /^沒有.+離線要用按鍵/);
  // The key only writes a quadrant that is complete. The button always does.
  assert.match(byKeyText("確認", false, "button"), /再按「確認寫入」。$/);
  assert.match(
    byKeyText("確認", false, "空白鍵"),
    /「確認寫入」，或再按一次空白鍵/,
  );
  assert.match(byKeyText("確認", false, "no"), /^還不能寫入/);
  for (const word of ["確認", "取消"])
    assert.equal(byKeyText(word, false, "none"), "沒有還沒寫入的內容。");
  // One line at the bottom, as long as 離線報數中，再點一次停止 at most.
  for (const word of ["確認", "取消", "暫停", "繼續"])
    for (const asked of [false, true])
      for (const dropped of ["", "三"])
        assert.ok(byKeyShort(word, asked, dropped).length <= 12);
  assert.match(byKeyShort("確認", false, "三"), /「三」沒記/);
  assert.match(byKeyText("確認", true), /「清掉」或「留著」/);
  assert.match(byKeyText("繼續", true), /「清掉」或「留著」/);
  assert.match(byKeyText("暫停", true), /「暫停」/);
  // Nobody can answer this one by voice offline.
  assert.doesNotMatch(cancelQuestion(null, true), /再說一次|請說/);
});
