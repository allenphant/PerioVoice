import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  digitCount,
  DIGITS,
  GRAMMAR,
  phrase,
  place,
  stretched,
} from "./digits.js";
import { cursor, init, parse } from "./engine.js";
import { TONES, VOLUME, span } from "./sound.js";
import { compare, loadModel, readWav, recognize } from "./bench/vosk-node.mjs";

const clips = JSON.parse(fs.readFileSync("bench/neural/result.json"));
let model;
before(async () => (model = await loadModel()), { timeout: 60000 });
after(() => model.close());

test("grammar favours no digit and no pair", () => {
  const pairs = {},
    ends = {},
    commands = {};
  for (const text of JSON.parse(GRAMMAR)) {
    const words = text.split(" ");
    for (const w of words)
      if (!DIGITS.includes(w)) commands[w] = (commands[w] || 0) + 1;
    for (const k of ["^" + words[0], words.at(-1) + "$"])
      ends[k] = (ends[k] || 0) + 1;
    for (let i = 1; i < words.length; i++) {
      const k = words[i - 1] + words[i];
      if (k.length > 2 || !DIGITS.includes(k[0]) || !DIGITS.includes(k[1]))
        continue;
      pairs[k] = (pairs[k] || 0) + 1;
    }
  }
  assert.equal(Object.keys(pairs).length, 100);
  assert.equal(new Set(Object.values(pairs)).size, 1);
  assert.equal(Object.keys(ends).length, 2 * DIGITS.length);
  assert.equal(new Set(Object.values(ends)).size, 1);
  assert.deepEqual(new Set(Object.values(commands)), new Set([10]));
});
test("the model's words become commands that the chart understands", () => {
  const text = (words, partial) => phrase(words.split(" "), partial);
  assert.equal(text("三 四 下 一颗 二 三"), "三四 下一顆 二三");
  // Half of it is enough, but the first half may still be followed by the rest.
  assert.equal(text("三 四 一颗 二"), "三四 下一顆 二");
  assert.equal(text("三 四 下 二"), "三四 下一顆 二");
  assert.equal(text("三 四 下", true), "三四");
  assert.equal(text("三 四 下"), "三四 下一顆");
  assert.equal(
    text("返回 前往 一 六 跳过 重来 出血"),
    "繞回 跳到 一六 跳過 重來 出血",
  );
  assert.equal(text("[unk] 三"), "三");
  assert.equal(digitCount("三四 下一顆 一二 出血"), 4);

  const s = parse(
    init(1),
    text(
      "三 四 三 四 三 四 出血 下 一颗 三 四 三 四 下 一颗 重来 二 三 二 三 二 三 下 一颗 前往 一 六 三 三 三 三 三 三 下 一颗",
    ),
  ).s;
  assert.deepEqual(
    [0, 1, 5].map((i) => s.teeth[i].measurements.buccal.map((a) => a.pd)),
    [
      [3, 3, 3],
      [2, 2, 2],
      [3, 3, 3],
    ],
  );
  assert.equal(cursor(s).t.tooth, 17);
});

// Before the change both paths heard 92 of the 96 digits.
for (const [name, options] of [
  ["clip replay", {}],
  ["microphone settings", { rate: 48000, chunk: 4096 }],
])
  test("long clip keeps repeated 五 through " + name, async () => {
    const { expected } = clips[2];
    let samples = readWav("bench/neural/quadrant.wav");
    if (options.rate) {
      const low = samples;
      samples = new Float32Array(low.length * 3).map((_, i) => {
        const j = Math.floor(i / 3),
          a = low[j];
        return a + (((low[j + 1] ?? a) - a) * (i % 3)) / 3;
      });
    }
    const segments = await recognize(model, samples, GRAMMAR, options);
    const actual = segments
      .flat()
      .map((w) => w.word)
      .join("");
    const result = compare(expected, actual);
    assert.ok(result.dropped <= 1, actual);
    assert.equal(result.extra + result.wrong, 0, actual);
    // A digit that is still lost must be pointed out, not filled in.
    let offset = 0;
    const suspects = segments.flatMap((words) => {
      const found = stretched(words).map((i) => offset + i);
      offset += words.length;
      return found;
    });
    for (const { heard } of result.drops)
      assert.ok(suspects.some((i) => i === heard || i === heard - 1));
  });

for (const clip of clips.slice(0, 2))
  test("no regression on " + clip.file, async () => {
    const segments = await recognize(
      model,
      readWav("bench/neural/" + clip.file),
      GRAMMAR,
    );
    assert.equal(
      segments
        .flat()
        .map((w) => w.word)
        .join(""),
      clip.expected,
    );
  });

test("silence and noise produce no digits", async () => {
  let seed = 1;
  const noise = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
  for (const level of [0, 0.02, 0.2]) {
    const samples = new Float32Array(16000 * 4).map(() => noise() * level);
    const segments = await recognize(model, samples, GRAMMAR);
    assert.deepEqual(segments.flat(), [], "level " + level);
  }
});

test("only a long vowel-only digit is flagged", () => {
  const words = (list) =>
    list.map(([word, length], i) => ({ word, start: i, end: i + length }));
  const line = [
    ["三", 0.2],
    ["四", 0.2],
    ["五", 0.33],
    ["二", 0.2],
    ["三", 0.2],
  ];
  assert.deepEqual(stretched(words(line)), [2]);
  line[2] = ["五", 0.21];
  assert.deepEqual(stretched(words(line)), []);
  line[2] = ["四", 0.5];
  assert.deepEqual(stretched(words(line)), []);
  assert.deepEqual(stretched(words([["五", 0.9]])), []);
});

test("a key press counts as 下一顆 at the moment it was pressed", async () => {
  const words = ["三", "四", "五", "六"].map((word, i) => ({
      word,
      start: i,
      end: i + 0.5,
    })),
    put = (marks, to = 9, previous, list = words) => {
      const { words, ahead } = place(list, marks, to, previous);
      return [phrase(words.map((w) => w.word)), ahead];
    };
  assert.deepEqual(put([1.7]), ["三四 下一顆 五六", []]);
  // Pressed while the last sound was still ending.
  assert.deepEqual(put([1.4]), ["三四 下一顆 五六", []]);
  assert.deepEqual(put([5]), ["三四五六 下一顆", []]);
  // Not heard that far yet.
  assert.deepEqual(put([5], 4), ["三四五六", [5]]);
  // Said and pressed is one, also when it was said before the last pause.
  const said = [...words];
  said.splice(2, 0, { word: "下", start: 1.6, end: 1.7 });
  for (const at of [1.55, 1.9])
    assert.deepEqual(put([at], 9, "", said), ["三四 下一顆 五六", []]);
  assert.deepEqual(put([0], 9, "三四 下一顆"), ["三四五六", []]);

  // The same with real sound: two clips end to end, pressed in between.
  const { file, expected } = clips[1],
    clip = readWav("bench/neural/" + file),
    both = new Float32Array(clip.length * 2);
  both.set(clip);
  both.set(clip, clip.length);
  const heard = (await recognize(model, both, GRAMMAR)).flat(),
    [text] = put([clip.length / 16000], Infinity, "", heard);
  assert.equal(text, expected + " 下一顆 " + expected);
});

// The tones play while the microphone is open. They must not turn into digits,
// neither in a silent room nor right after the digits of a face.
test("tones are not heard as digits", async () => {
  const rate = 16000,
    tone = (kind) => {
      const out = new Float32Array(Math.ceil((span(kind) + 0.6) * rate));
      for (const [f, start, length] of TONES[kind].notes)
        for (let i = 0; i < length * rate; i++)
          out[Math.floor(start * rate) + i] +=
            Math.sin((2 * Math.PI * f * i) / rate) *
            VOLUME *
            Math.min(1, i / rate / 0.008, (length - i / rate) / 0.02);
      return out;
    },
    join = (...parts) => {
      const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
      parts.reduce((at, p) => (out.set(p, at), at + p.length), 0);
      return out;
    },
    heard = async (samples) =>
      (await recognize(model, samples, GRAMMAR))
        .flat()
        .map((w) => w.word)
        .join(""),
    gap = new Float32Array(0.3 * rate);
  const kinds = Object.keys(TONES);
  assert.equal(await heard(join(...kinds.flatMap((k) => [gap, tone(k)]))), "");
  const { file, expected } = clips[1],
    speech = readWav("bench/neural/" + file);
  for (const kind of kinds)
    assert.equal(
      await heard(join(tone(kind), speech, gap, tone(kind), speech)),
      expected + expected,
      kind,
    );
});
