import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let lines, list;
globalThis.SpeechSynthesisUtterance = class {
  constructor(text) {
    this.text = text;
  }
};
globalThis.speechSynthesis = {
  getVoices: () => list,
  cancel: () => lines.push("cancel"),
  speak: (line) => lines.push(line),
};
const { canSpeak, hush, quiet, speak } = await import("./voice.js");
const taiwan = { lang: "zh_TW", localService: true, name: "tw" },
  cloud = { lang: "zh-TW", localService: false, name: "cloud" },
  china = { lang: "cmn-CN", localService: true, name: "cn" },
  hongkong = { lang: "zh-HK", localService: true, name: "hk" };
beforeEach(() => {
  lines = [];
  list = [hongkong, china, taiwan];
});

test("a Mandarin voice is chosen, from this device when it has to be", async () => {
  const chosen = () => {
    speak("好");
    const { name } = lines.findLast((a) => a.voice).voice;
    hush();
    return name;
  };
  assert.equal(chosen(), "tw");
  list = [china, cloud];
  assert.equal(chosen(), "cloud");
  assert.ok(canSpeak(true));
  list = [cloud, hongkong];
  assert.ok(canSpeak());
  assert.ok(!canSpeak(true), "offline mode sends nothing out");
  list = [hongkong];
  assert.ok(!canSpeak());
  list = [];
  assert.ok(canSpeak(), "some phones never list their voices");
  assert.ok(!canSpeak(true));
});

test("the promise tells whether the text was said to its end", async () => {
  let said = speak("一");
  lines[0].onstart();
  lines[0].onend();
  assert.equal(await said, true);
  said = speak("二");
  lines[1].onerror();
  assert.equal(await said, false);
  said = speak("三");
  lines[2].onstart();
  hush();
  assert.equal(await said, false);
  assert.equal(lines.at(-1), "cancel");
});

test("a voice that never starts or never ends does not block", async () => {
  assert.equal(await speak("一", { start: 10 }), false);
  const said = speak("二", { start: 10, perChar: 0 });
  lines.at(-1).onstart();
  await wait(30);
  assert.equal(
    await Promise.race([said, wait(3000).then(() => "late")]),
    false,
  );
});

test("a muted voice says nothing", async () => {
  quiet(true);
  assert.equal(await speak("一"), false);
  assert.deepEqual(lines, []);
  quiet(false);
  assert.ok(canSpeak());
});
