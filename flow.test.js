import test from "node:test";
import assert from "node:assert/strict";
import { init, parse } from "./engine.js";
import {
  SPACE,
  keyName,
  miscount,
  nextOpen,
  isBlank,
  nextUnrecorded,
  pauseTone,
  press,
  received,
  restNotBleeding,
  sameKey,
  startIn,
  startTone,
  startsInner,
  stopTone,
  unchecked,
  unrecorded,
} from "./flow.js";

const side = "34 34 34 ".repeat(8),
  full = side + "繞回 " + side;
const read = (text, state = init(1)) => {
  try {
    const draft = parse(state, text);
    return { draft, live: draft };
  } catch (e) {
    return { live: e.prefix };
  }
};
const act = (text, more = {}) =>
  press({ typed: text, state: init(1), ...read(text), ...more });

test("a face counts as received on its third pair", () => {
  assert.deepEqual(received(read("343456").live), ["11-0"]);
  assert.deepEqual(received(read("3434").live), []);
  assert.deepEqual(received(read("343456 34 重來").live), ["11-0"]);
  assert.deepEqual(received(null), []);
});

test("miscount names the face and what is missing", () => {
  assert.equal(miscount(read("343456").live), null);
  assert.equal(miscount(read(side).live), null);
  assert.equal(miscount(read(full).live), null);
  assert.equal(miscount(read("343456 34").live).text, "12 外側還差 2 組");
  assert.match(miscount(read("343456 345").live).text, /還差 2 組，還有一個/);
  assert.match(miscount(read(side + "3").live).text, /多一個數字/);
  const extra = miscount(read(side + "3434").live);
  assert.equal(extra.kind, "extra");
  assert.match(extra.text, /外側已經滿了/);
  assert.match(miscount(read(full + "34").live).text, /本象限已經滿了/);
});

test("one key starts, stops, goes on to the inner side and confirms", () => {
  assert.equal(act("", { recording: true }), "stop");
  assert.equal(act(""), "start");
  assert.equal(act(side), "start");
  assert.equal(act("343456 34"), "start");
  assert.equal(act("343456 3"), "start");
  assert.equal(act(full), "confirm");
});

test("the key never writes a draft with a reminder", () => {
  assert.equal(act(full, { doubt: true }), "look");
  assert.equal(act("一六出血"), "look");
  assert.equal(act("下一顆"), "look");
  // Talk that was put aside leaves no reminder, so listening goes on.
  assert.equal(act("會痛嗎"), "start");
  assert.equal(act(side + "3434"), "look");
  assert.equal(act(full + "會痛嗎"), "look");
  // Rare values are stored after a look, never by a key alone.
  const odd = (pair) => act(pair + " 34 34 " + faces(7) + "繞回 " + side);
  for (const pair of ["0/3", "10/11", "3/9", "9/3", "9/9", "19/0"])
    assert.equal(odd(pair), "look", pair);
  assert.equal(odd("4/5"), "confirm");
});

test("a depth that may be a tooth blocks the key and leads the reminder of an extra pair", () => {
  const outer = "45 45 45 ".repeat(8) + "繞回 " + "45 45 45 ".repeat(3),
    end = "45 45 " + "45 45 45 ".repeat(4),
    at = (text) => ({ typed: text, state: init(3), ...read(text, init(3)) });
  assert.equal(press(at(outer + "三六出血 " + end)), "look");
  assert.equal(press(at(outer + "五六出血 " + end)), "confirm");
  // It is no reason for a tone while the numbers still fit.
  assert.equal(pauseTone(read(outer + "三六出血", init(3)).live, 300), null);
  assert.match(
    miscount(read(outer + "三六出血 " + end + "56", init(3)).live).text,
    /先看 35 內側遠心，那一點可能是 36 號牙/,
  );
});
test("offline digits do not start on a finished quadrant", () => {
  const state = parse(init(1), full).s;
  assert.equal(act("", { state, fewWords: true }), "full");
  assert.equal(act("", { state, fewWords: false }), "start");
});

test("a press while the outer side is full starts the inner side", () => {
  const outer = parse(init(1), side);
  assert.ok(startsInner(outer.s, "", null));
  assert.ok(startsInner(init(1), side, outer));
  assert.ok(!startsInner(init(1), "", null));
  assert.ok(!startsInner(outer.s, "34", null));
});

test("quadrants advance clockwise, skipping finished and toothless ones", () => {
  const all = [1, 2, 3, 4].map(init);
  assert.equal(nextOpen(all, 1), 2);
  assert.equal(nextOpen(all, 4), 1);
  all[1] = parse(init(2), "21222324252627缺牙28缺牙").s;
  assert.equal(nextOpen(all, 1), 3);
  all[2] = parse(init(3), full).s;
  all[3] = parse(init(4), full).s;
  assert.equal(nextOpen(all, 2), 1);
  assert.equal(nextOpen(all, 1), null);
  assert.equal(nextUnrecorded(all, 1), 3);
  restNotBleeding(all[2]);
  assert.equal(nextUnrecorded(all, 1), 4);
});

test("rest fills measured sites only and keeps recorded results", () => {
  const { s } = parse(init(1), "18缺牙 34出血 34未出血 34 56");
  assert.equal(unrecorded(s).length, 2);
  assert.equal(restNotBleeding(s), 2);
  assert.deepEqual(
    s.teeth[0].measurements.buccal.map((a) => a.bop),
    [true, false, false],
  );
  assert.deepEqual(
    s.teeth[1].measurements.buccal.map((a) => a.bop),
    [false, null, null],
  );
  assert.equal(restNotBleeding(s), 0);
});

test("pedal keys match with or without a code", () => {
  assert.ok(sameKey(SPACE, { key: " ", code: "Space" }));
  assert.ok(sameKey(SPACE, { key: " ", code: "" }));
  assert.ok(!sameKey(SPACE, { key: " ", code: "Space", ctrlKey: true }));
  assert.ok(sameKey({ key: "b", code: "KeyB" }, { key: "B", code: "KeyB" }));
  assert.ok(!sameKey({ key: "Tab", code: "Tab" }, { key: "Tab", code: "Tab" }));
  assert.equal(keyName(SPACE), "空白鍵");
  assert.equal(keyName({ key: "F8", code: "F8" }), "F8");
});

const faces = (n) => "34 34 34 ".repeat(n);
const stop = (text, doubt = false) =>
  stopTone({ said: true, doubt, ...read(text) });

test("stopping halfway, finishing a side and an error sound different", () => {
  assert.equal(stop(faces(7)), "partway");
  assert.equal(stop(faces(7) + "34"), "partway");
  assert.equal(stop(faces(8)), "end");
  assert.equal(stop(full), "end");
  assert.equal(stop(faces(7) + "3"), "count");
  assert.equal(stop(faces(8) + "3434"), "count");
  assert.equal(stop(faces(8), true), "count");
  assert.equal(stop(faces(8) + "會痛嗎"), "end");
  assert.equal(stopTone({ said: false, ...read(faces(8)) }), "count");
});

test("only a full outer side starts the inner side, with its own tone", () => {
  const tone = (text) =>
    startTone(startsInner(init(1), text, read(text).draft));
  assert.equal(tone(faces(7)), "ready");
  assert.equal(tone(faces(8)), "inner");
  assert.equal(tone(""), "ready");
});

test("a pause is soft for whole pairs and low for half a pair", () => {
  const short = read("3434").live,
    odd = read("34343").live,
    extra = read(faces(8) + "34").live;
  assert.equal(pauseTone(short, 4000), null);
  assert.equal(pauseTone(short, 6000).tone, "wait");
  assert.equal(pauseTone(short, 6000).id, pauseTone(read("34").live, 6000).id);
  assert.equal(pauseTone(odd, 300), null);
  assert.equal(pauseTone(odd, 4000).tone, "count");
  assert.equal(pauseTone(extra, 300).tone, "count");
  assert.equal(pauseTone(read("343434").live, 60000), null);
  // A question sounds at once, and stays the same question while more is read.
  const first = pauseTone(read("33 22 33 56 無六").live, 1500),
    later = pauseTone(read("33 22 33 56 無六 46 33").live, 300);
  assert.equal(first.tone, "count");
  assert.match(first.text, /停在 12 外側，「無六」/);
  assert.equal(first.id, later.id);
  assert.equal(pauseTone(read("343434 會痛嗎 343434").live, 60000), null);
  // Half a command is no mistake while it may still be going on.
  for (const raw of [
    "332233三四出",
    "332233 一一近心出",
    "332233上一",
    "一二缺",
  ]) {
    assert.equal(pauseTone(read(raw).live, 300), null, raw);
    assert.equal(pauseTone(read(raw).live, 1500).tone, "count", raw);
  }
  const all = parse(init(1), full).s,
    live = (text) => {
      try {
        return parse(all, text);
      } catch (e) {
        return e.prefix;
      }
    };
  assert.equal(pauseTone(live("一六"), 300), null);
  assert.equal(pauseTone(live("一六"), 1500).tone, "count");
  assert.equal(pauseTone(live("九九"), 300).tone, "count");
  // A tooth number waits for the rest of its command.
  assert.equal(pauseTone(read("343434 16號").live, 60000), null);
});

test("a finished quadrant hands over unless it was picked for remarks", () => {
  const all = [1, 2, 3, 4].map(init);
  assert.equal(startIn(all, 1), 1);
  all[0] = parse(init(1), full).s;
  assert.equal(startIn(all, 1), 2);
  assert.equal(startIn(all, 1, { picked: 1 }), 1);
  assert.equal(startIn(all, 1, { picked: 1, fewWords: true }), 2);
  for (const q of [2, 3, 4]) all[q - 1] = parse(init(q), full).s;
  assert.equal(startIn(all, 1), 1);
});

test("the unchecked mark stays with a quadrant through later commands", () => {
  const { s } = parse(init(1), "34 34 34");
  s.unchecked = true;
  assert.ok(parse(s, "34").s.unchecked);
  assert.deepEqual(unchecked([s, init(2)]), [s]);
  assert.ok(isBlank(init(2)));
  assert.ok(!isBlank(s));
  assert.ok(!isBlank(parse(init(2), "28缺牙").s));
  assert.ok(!isBlank(parse(init(2), "26動搖度一").s));
});

test("a question the app asks aloud can be answered after a key press", () => {
  const stopped = (raw) => {
      try {
        parse(init(1), raw);
      } catch (e) {
        return e.prefix;
      }
    },
    live = stopped("343434".repeat(7) + "繞回"),
    on = { typed: "x", state: init(1), draft: null, live };
  assert.equal(press(on), "start");
  // Offline speech does not know 缺牙, and other questions need the screen.
  assert.equal(press({ ...on, fewWords: true }), "look");
  assert.equal(
    press({ ...on, live: stopped("343434".repeat(5) + "繞回") }),
    "look",
  );
  // One number too many on the inner side may be a face lost on the outer one.
  const extra = stopped(
    "343434".repeat(7) + "繞回 一八缺牙" + "333333".repeat(7) + "33",
  );
  assert.match(miscount(extra).text, /前一側沒有對齊過/);
});
