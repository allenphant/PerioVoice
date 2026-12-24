import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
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

// The offline engine with a fake recognizer, microphone and audio context.
async function local(options) {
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
  class KaldiRecognizer {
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
        this.result({ result: { text: "三 四", result: [] } }),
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
  env.session = await listen(
    (text) => (env.text = text),
    (note) => env.done.push(note),
    undefined,
    options,
  );
  env.speak = () => env.node.onaudioprocess({ inputBuffer: null });
  return env;
}

test("offline speech reports a lost microphone, sound and recognizer", async () => {
  const fast = { silence: 40, grace: 10 };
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

  e = await local(fast);
  for (let i = 0; i < 4; i++) {
    e.speak();
    await wait(15);
  }
  assert.deepEqual(e.done, [], "answers keep it alive");
  e.answer = false;
  e.speak();
  await wait(60);
  assert.match(e.done[0], /沒有回應/);
  assert.equal(e.done.length, 1);
});

test("offline speech that is stopped does not report a break", async () => {
  const e = await local({ silence: 20, grace: 5 });
  e.speak();
  e.session.stop();
  e.track.onended();
  await wait(40);
  assert.deepEqual(e.done, [undefined]);
});
