import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { digitCount } from "./digits.js";
import { web } from "./speech.js";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const quick = { quiet: 60, retry: 1, limit: 3, closing: 20 };
let runs, calls;
const desktop = "Chrome",
  phone = "Mozilla/5.0 (Linux; Android 14) Chrome/140 Mobile";
function setup(userAgent, broken) {
  runs = [];
  calls = [];
  Object.defineProperty(globalThis, "navigator", {
    value: { userAgent },
    configurable: true,
  });
  globalThis.SpeechRecognition = class {
    constructor() {
      runs.push(this);
    }
    start() {
      if (broken === runs.length) throw Error("start");
      queueMicrotask(() => this.onstart());
    }
    stop() {
      if (!this.stuck) this.onend();
    }
    say(...parts) {
      this.onresult({
        results: parts.map((p) =>
          Object.assign([{ transcript: p.replace("~", "") }], {
            isFinal: !p.startsWith("~"),
          }),
        ),
      });
    }
    fail(error) {
      this.onerror({ error });
      this.onend();
    }
  };
}
const on = Object.fromEntries(
  ["text", "ended", "broken", "paused", "resumed"].map((name) => [
    name,
    (value) => calls.push(value === undefined ? [name] : [name, value]),
  ]),
);
const ends = () => calls.filter(([n]) => n === "ended" || n === "broken");
afterEach(() => delete globalThis.SpeechRecognition);

test("a requested stop ends once and keeps the text", async () => {
  setup(desktop);
  const s = await web.start(on, quick);
  runs[0].say("三四", "~五六");
  s.stop();
  s.stop();
  await wait(80);
  assert.deepEqual(calls, [
    ["text", "三四 五六"],
    ["ended", "保留未定稿語音，請逐點核對"],
  ]);
});

test("an unasked end reconnects and keeps what was heard", async () => {
  setup(desktop);
  const s = await web.start(on, quick);
  runs[0].say("三四");
  runs[0].onend();
  await wait(10);
  assert.equal(runs.length, 2);
  assert.deepEqual(calls.slice(1), [["paused", false], ["resumed"]]);
  runs[1].say("五六");
  assert.deepEqual(calls.at(-1), ["text", "三四 五六"]);
  s.stop();
  assert.deepEqual(ends(), [["ended"]]);
});

test("Android listens phrase by phrase without repeating one", async () => {
  setup(phone);
  const s = await web.start(on, quick);
  assert.equal(runs[0].continuous, false);
  runs[0].say("三", "三四", "三四");
  assert.deepEqual(calls.at(-1), ["text", "三四"]);
  runs[0].onend();
  await wait(10);
  assert.deepEqual(calls.at(-2), ["paused", true]);
  runs[1].say("五六");
  assert.deepEqual(calls.at(-1), ["text", "三四 五六"]);
  s.stop();
});

test("silence, refusal and a failed restart all report a break", async () => {
  setup(desktop);
  await web.start(on, quick);
  for (let i = 0; i < 3; i++) {
    runs[i].fail("no-speech");
    await wait(10);
  }
  assert.equal(runs.length, 3);
  assert.match(ends()[0][1], /沒有聽到聲音/);

  setup(desktop);
  await web.start(on, quick);
  runs[0].fail("not-allowed");
  assert.match(ends()[0][1], /沒有開放/);

  setup(desktop, 2);
  await web.start(on, quick);
  runs[0].onend();
  await wait(10);
  assert.match(ends()[0][1], /無法重新啟動/);
  assert.equal(ends().length, 1);
});

test("an engine that goes quiet without an end event is noticed", async () => {
  setup(desktop);
  await web.start(on, quick);
  runs[0].say("三四");
  await wait(400);
  assert.equal(runs.length, 4);
  assert.equal(ends().length, 1);
  assert.equal(ends()[0][0], "broken");
});

test("stopping works while reconnecting and when no end event comes", async () => {
  setup(desktop);
  let s = await web.start(on, { ...quick, retry: 50 });
  runs[0].say("三四");
  runs[0].onend();
  s.stop();
  await wait(80);
  assert.equal(runs.length, 1);
  assert.deepEqual(ends(), [["ended"]]);

  setup(desktop);
  s = await web.start(on, quick);
  runs[0].stuck = true;
  runs[0].say("三四");
  s.stop();
  await wait(60);
  assert.deepEqual(ends(), [["ended"]]);
  assert.equal(runs.length, 1);
});

test("a start that throws is passed on", async () => {
  setup(desktop, 1);
  await assert.rejects(web.start(on, quick));
  assert.deepEqual(calls, []);
});

test("holding passes on the last words, and listening goes on afresh", async () => {
  setup(desktop);
  const s = await web.start(on, quick);
  runs[0].say("~三四");
  const { onend } = runs[0];
  runs[0].stop = () => {
    runs[0].say("三四", "五六");
    onend();
  };
  await s.hold();
  assert.deepEqual(calls.at(-1), ["text", "三四 五六"]);
  calls = [];
  await wait(100);
  assert.deepEqual(calls, [], "a held microphone reports nothing");
  assert.equal(runs.length, 1);
  s.release();
  await wait(0);
  assert.deepEqual(calls, [["resumed"]]);
  runs[1].say("二三");
  assert.deepEqual(calls.at(-1), ["text", "二三"]);
  // Held between two phrases, and stopped while held.
  runs[1].onend();
  await s.hold();
  await wait(20);
  assert.equal(runs.length, 2);
  s.stop();
  assert.equal(ends().length, 1);
  s.release();
  assert.equal(runs.length, 2);
});

test("holding ends even when the browser sends no end event", async () => {
  setup(desktop);
  const s = await web.start(on, quick);
  runs[0].stuck = true;
  await s.hold();
  s.release();
  assert.equal(runs.length, 2);
  s.stop();
});

test("long silence is allowed after 暫停", async () => {
  setup(desktop);
  let resting = true;
  const s = await web.start({ ...on, resting: () => resting }, quick);
  for (let i = 0; i < 6; i++) {
    runs.at(-1).onend();
    await wait(8);
  }
  assert.equal(ends().length, 0);
  resting = false;
  for (let i = 0; i < 3 && !ends().length; i++) {
    runs.at(-1).onend();
    await wait(8);
  }
  assert.equal(ends()[0][0], "broken");
  s.stop();
});

// The offline engine with a fake recognizer, microphone and audio context.
async function local(options, worklet) {
  const track = { stop() {}, muted: false };
  const env = { track, blocks: 0, answer: true };
  env.ctx = {
    state: "running",
    sampleRate: 48000,
    resume: async () => {},
    close: async () => {},
    createMediaStreamSource: () => ({ connect() {}, disconnect() {} }),
    createScriptProcessor: () => (env.node = { connect() {}, disconnect() {} }),
  };
  if (worklet) {
    env.ctx.audioWorklet = { addModule: async () => {} };
    globalThis.AudioWorkletNode = function () {
      const port = {
        // Sends the block it was filling, then null, as the real one does.
        postMessage: () =>
          queueMicrotask(() => {
            if (env.rest) port.onmessage({ data: env.rest });
            port.onmessage({ data: null });
          }),
      };
      return (env.node = { port, connect() {}, disconnect() {} });
    };
  }
  class KaldiRecognizer {
    constructor() {
      globalThis.recognizer = this;
    }
    on(name, f) {
      this[name] = f;
    }
    setWords() {}
    remove() {}
    acceptWaveform() {
      if (env.answer) this.partialresult({ result: { partial: "三 四" } });
    }
    retrieveFinalResult() {
      queueMicrotask(() =>
        this.result({
          result: {
            text: "三 四",
            result: ["三", "四"].map((word) => ({ word, start: 0, end: 0 })),
          },
        }),
      );
    }
  }
  globalThis.window = {
    Vosk: { createModel: async () => ({ KaldiRecognizer }) },
  };
  globalThis.location = { href: "http://localhost/" };
  globalThis.AudioContext = function () {
    return env.ctx;
  };
  Object.defineProperty(globalThis, "navigator", {
    value: {
      mediaDevices: {
        getUserMedia: async () => ({ getTracks: () => [track] }),
      },
    },
    configurable: true,
  });
  const { listen, prepare } = await import("./offline.js");
  await prepare();
  env.done = [];
  env.guarded = [];
  env.session = await listen(
    (text, suspects) => {
      Object.assign(env, { text, suspects });
      env.shown?.(text, suspects);
    },
    (note) => env.done.push(note),
    undefined,
    { guarded: (found) => env.guarded.push(found), ...options },
  );
  env.speak = () => env.node.onaudioprocess({ inputBuffer: { length: 4096 } });
  return env;
}

test("offline speech reports a lost microphone, sound and recognizer", async () => {
  // Only the last part waits for silence. A busy machine must not reach it sooner.
  const fast = { silence: 5000, grace: 10 };
  let e = await local(fast);
  e.speak();
  e.track.onended();
  assert.deepEqual([e.text, e.done], ["三四", ["麥克風斷線了"]]);

  e = await local(fast);
  e.track.muted = true;
  e.track.onmute();
  e.track.muted = false;
  await wait(15);
  assert.deepEqual(e.done, [], "a short mute is allowed");
  e.track.muted = true;
  e.track.onmute();
  await wait(15);
  assert.match(e.done[0], /占用/);

  e = await local(fast);
  e.ctx.state = "suspended";
  e.ctx.onstatechange();
  await wait(15);
  assert.match(e.done[0], /暫停/);

  e = await local({ silence: 200, grace: 10 });
  for (let i = 0; i < 4; i++) {
    e.speak();
    await wait(70);
  }
  assert.deepEqual(e.done, [], "answers keep it alive");
  e.answer = false;
  e.speak();
  await wait(300);
  assert.match(e.done[0], /沒有回應/);
  assert.equal(e.done.length, 1);
});

test("offline speech keeps pauses, commands and which digit may be missing", async () => {
  const e = await local({}),
    word = (word, i, length = 0.2) => ({ word, start: i, end: i + length });
  const result = (list) =>
    globalThis.recognizer.result({
      result: { text: list.map((w) => w.word).join(" "), result: list },
    });
  e.speak();
  assert.equal(e.text, "三四");
  result(["三", "四", "下", "一颗"].map((w, i) => word(w, i)));
  assert.equal(e.text, "三四 下一顆");
  e.speak();
  assert.equal(e.text, "三四 下一顆 三四");
  result([
    word("三", 0),
    word("四", 1),
    word("出血", 2, 0.6),
    word("五", 3, 0.4),
    word("三", 4),
  ]);
  assert.equal(e.text, "三四 下一顆 三四 出血 五三");
  // The fifth digit, not counting the 一 in 下一顆.
  assert.deepEqual(e.suspects, [4]);
  // A key press waits until the words before it are settled.
  e.session.mark();
  assert.equal(e.text, "三四 下一顆 三四 出血 五三");
  e.session.stop();
  await wait(0);
  assert.equal(e.text, "三四 下一顆 三四 出血 五三 三四 下一顆");
});
test("offline speech reports 確認 and the like without writing them", async () => {
  let pairs = true;
  const e = await local({ trims: () => pairs });
  const result = (text) =>
    globalThis.recognizer.result({
      result: {
        text,
        result: text
          .split(" ")
          .map((word, i) => ({ word, start: i, end: i + 0.2 })),
      },
    });
  e.speak();
  result("三 四 确认");
  assert.equal(e.text, "三四");
  assert.deepEqual(e.guarded, [{ word: "確認", last: true, dropped: "" }]);
  e.speak();
  result("暂停 五 六");
  assert.equal(e.text, "三四 五六");
  assert.deepEqual(e.guarded[1], { word: "暫停", last: false, dropped: "" });
  e.speak();
  globalThis.recognizer.partialresult({ result: { partial: "继续 取消" } });
  assert.equal(e.text, "三四 五六");
  assert.equal(e.guarded.length, 2, "only settled words count");
  // The end of the word was heard as a digit that touches it. It may be a real one,
  // so the app is told which, and the digits beside it need a look.
  const touching = () =>
    globalThis.recognizer.result({
      result: {
        text: "确认 二",
        result: [
          { word: "确认", start: 0, end: 0.6 },
          { word: "二", start: 0.62, end: 0.8 },
        ],
      },
    });
  e.speak();
  touching();
  assert.equal(e.text, "三四 五六");
  assert.deepEqual(e.guarded[2], { word: "確認", last: true, dropped: "二" });
  assert.deepEqual(e.suspects, [3, 4]);
  // With one number for a site it stays.
  pairs = false;
  e.speak();
  touching();
  assert.equal(e.text, "三四 五六 二");
  assert.deepEqual(e.guarded[3], { word: "確認", last: false, dropped: "" });
  // Nobody waits for an answer after pressing stop.
  e.session.stop();
  result("确认");
  assert.equal(e.guarded.length, 4);
});
test("a hold that finds new words goes on without a gap", async () => {
  const e = await local({}),
    block = (n) => ({
      inputBuffer: { length: 4096, getChannelData: () => [n] },
    }),
    fed = [];
  globalThis.recognizer.acceptWaveformFloat = (samples) => fed.push(samples[0]);
  e.speak();
  // Nobody will go on after this one, so nothing is kept.
  let quiet = e.session.hold();
  e.node.onaudioprocess(block(1));
  await quiet;
  e.session.release();
  assert.deepEqual(fed, []);
  e.speak();
  quiet = e.session.hold(true);
  e.node.onaudioprocess(block(2));
  await quiet;
  e.node.onaudioprocess(block(3));
  e.session.release(true);
  assert.deepEqual(fed, [2, 3]);
  // After speaking, what the microphone heard meanwhile is dropped.
  quiet = e.session.hold(true);
  e.node.onaudioprocess(block(4));
  await quiet;
  e.session.release();
  assert.deepEqual(fed, [2, 3]);
});
test("offline speech that is stopped does not report a break", async () => {
  const e = await local({ silence: 20, grace: 5 });
  e.speak();
  e.session.stop();
  e.track.onended();
  await wait(40);
  assert.deepEqual(e.done, [undefined]);
});

test("offline speech that is held hears nothing and starts afresh", async () => {
  const e = await local({ silence: 30, grace: 20 });
  e.speak();
  await e.session.hold();
  assert.equal(e.text, "三四");
  e.text = null;
  e.speak();
  e.session.mark();
  await wait(50);
  assert.equal(e.text, null);
  assert.deepEqual(e.done, [], "silence is no break while held");
  e.session.release();
  e.speak();
  assert.equal(e.text, "三四", "without the words from before");
  // A recognizer that does not answer must not keep the microphone closed.
  globalThis.recognizer.retrieveFinalResult = () => {};
  await e.session.hold();
  e.track.onended();
  assert.equal(e.done.length, 1);
});

// Stopping around a hold. The recognizer answers later and only with what it was
// fed since its last settled words, and the page adds text up the way main.js does.
async function page(worklet, options) {
  const e = await local({ trims: () => true, ...options }, worklet),
    r = globalThis.recognizer;
  let fed = [],
    base = "",
    kept = [];
  const answer = (f) =>
    e.slow ? setTimeout(f, e.slow) : queueMicrotask(() => f());
  const feed = (words) => {
    fed.push(...words);
    const partial = fed.join(" ");
    answer(() => r.partialresult({ result: { partial } }));
  };
  r.acceptWaveform = (buffer) => feed(buffer.getChannelData(0));
  r.acceptWaveformFloat = feed;
  r.retrieveFinalResult = () => {
    let at = 0;
    const result = fed.map((word) => {
      const start = at;
      // A digit that touches 確認 may be the end of that word.
      at += word === "确认" ? 0.2 : 0.5;
      return { word, start, end: start + 0.2 };
    });
    fed = [];
    const text = result.map((w) => w.word).join(" ");
    answer(() => r.result({ result: { text, result } }));
  };
  e.all = "";
  e.orange = [];
  e.shown = (text, suspects) => {
    e.all = base + text.replace(/\s/g, "");
    const before = digitCount(base);
    e.orange = [...new Set([...kept, ...suspects.map((i) => before + i)])]
      .filter((i) => i < digitCount(e.all))
      .sort();
  };
  // keepText() in main.js
  e.keep = () => {
    base = e.all;
    kept = e.orange;
  };
  e.say = (text) => {
    const words = text.split(" ");
    if (worklet) e.node.port.onmessage({ data: words });
    else
      e.node.onaudioprocess({
        inputBuffer: { length: 4096, getChannelData: () => words },
      });
  };
  e.stop = async () => {
    e.session.stop();
    await wait(5 * (e.slow || 1) + 5);
    assert.deepEqual(e.done, [undefined]);
  };
  return e;
}
// 二 may be a digit or the end of 確認, so 四 and the digit after it need a look.
const DOUBT = "三 四 确认 二";

for (const worklet of [false, true]) {
  const by = worklet ? " (worklet)" : " (script processor)";
  test(
    "stop while the last words are still being recognized" + by,
    async () => {
      const e = await page(worklet, { grace: 10 });
      e.slow = 20;
      e.say(DOUBT);
      // As in main.js, which takes the text when the hold ends.
      e.session.hold(true).then(() => e.done.length || e.keep());
      e.say("五 六");
      if (worklet) e.rest = ["七"];
      await e.stop();
      assert.equal(e.all, worklet ? "三四五六七" : "三四五六");
      assert.deepEqual(e.orange, [1, 2]);
    },
  );
  test("stop while the app speaks" + by, async () => {
    const e = await page(worklet);
    e.say(DOUBT);
    await e.session.hold(true);
    e.keep();
    // The microphone hears the app.
    e.say("八");
    e.rest = ["九"];
    await e.stop();
    assert.equal(e.all, "三四");
    assert.deepEqual(e.orange, [1]);
    assert.deepEqual(e.suspects, [0], "the next digit still needs a look");
  });
  test("stop after the app spoke, before it listens again" + by, async () => {
    const e = await page(worklet);
    e.say("一 二");
    await e.session.hold(true);
    e.keep();
    e.session.release();
    e.say(DOUBT);
    await e.session.hold();
    e.keep();
    e.say("八");
    await wait(20);
    await e.stop();
    assert.equal(e.all, "一二三四");
    assert.deepEqual(e.orange, [3]);
    assert.deepEqual(e.suspects, [0]);
  });
  test("stop just after it listens again" + by, async () => {
    const e = await page(worklet);
    e.say(DOUBT);
    await e.session.hold();
    e.keep();
    e.session.release();
    e.say("五 六");
    await e.stop();
    assert.equal(e.all, "三四五六");
    assert.deepEqual(e.orange, [1, 2]);
  });
  test("stop after the 暫停 button" + by, async () => {
    const e = await page(worklet, { silence: 10 });
    e.say("一 二");
    e.say(DOUBT);
    await e.session.hold();
    e.keep();
    await wait(30);
    e.say("八");
    await e.stop();
    assert.equal(e.all, "一二三四");
    assert.deepEqual(e.orange, [3]);
    assert.deepEqual(e.suspects, [0]);
  });
}
test("stop after a hold that did not wait for a slow recognizer", async () => {
  const e = await page(false, { grace: 10 });
  e.slow = 40;
  e.say("三 四");
  await wait(50);
  e.say("五");
  await wait(50);
  e.say("六");
  await e.session.hold();
  e.keep();
  assert.equal(e.all, "三四五");
  await e.stop();
  assert.equal(e.all, "三四五六");
});
