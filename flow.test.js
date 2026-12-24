import test from "node:test";
import assert from "node:assert/strict";
import { init, parse } from "./engine.js";
import {
  SPACE,
  keyName,
  miscount,
  nextOpen,
  nextUnrecorded,
  press,
  received,
  restNotBleeding,
  sameKey,
  startsInner,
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
  assert.ok(extra.extra);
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
  assert.equal(act("跳過"), "look");
  // Talk that was put aside leaves no reminder, so listening goes on.
  assert.equal(act("會痛嗎"), "start");
  assert.equal(act(side + "3434"), "look");
});

test("offline digits do not start on a finished quadrant", () => {
  const state = parse(init(1), full).s;
  assert.equal(act("", { state, digitsOnly: true }), "full");
  assert.equal(act("", { state, digitsOnly: false }), "start");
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
