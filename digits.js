// Settings and checks shared by every offline (Vosk) digit recognizer.
export const DIGITS = Array.from("零一二三四五六七八九");

// Vosk estimates a bigram model from these phrases. Ten one-digit phrases teach
// it that speech stops after one digit, so each further digit is penalised and
// 五五 collapses into a single long 五. This cycle contains every ordered pair
// of digits exactly once. One rotation per digit keeps the start and end even,
// so no digit or pair is favoured over another.
function uniformPairs() {
  const cycle = DIGITS.flatMap((a, i) => [
    a,
    ...DIGITS.slice(i + 1).flatMap((b) => [a, b]),
  ]);
  return DIGITS.map((digit) => {
    const i = cycle.indexOf(digit);
    return [...cycle.slice(i), ...cycle.slice(0, i), digit].join(" ");
  });
}
// What the model can hear next to the digits, and how the app writes it. The model
// knows simplified words only. Measured in bench/commands of pull request 7: words
// split into short syllables, such as 跳 到, take digits away, 上一顆 is mixed up
// with 下一顆, and 沒有出血 was sometimes heard as 出血.
const NEXT = "下一顆",
  COMMANDS = {
    "下 一颗": NEXT,
    出血: "出血",
    返回: "繞回",
    前往: "跳到",
    跳过: "跳過",
    重来: "重來",
  },
  // Said to the app, but only a key does these offline. They are in the grammar so
  // that the model has a right answer: without it 確認 was heard as 出血 in 37 of 99
  // synthetic clips. Even so 確認 also comes out of talk with a patient, so hearing
  // one never does anything. See guard() below.
  GUARDS = { 暂停: "暫停", 继续: "繼續", 确认: "確認", 取消: "取消" };
// Each command follows and precedes every digit once, so no digit is favoured.
export const GRAMMAR = JSON.stringify([
  ...uniformPairs(),
  ...Object.keys({ ...COMMANDS, ...GUARDS }).flatMap((words) =>
    DIGITS.map((digit) => [digit, words, digit].join(" ")),
  ),
]);
const isDigit = (word) => DIGITS.includes(word);

// The model's words as text for words.js. Half of 下一顆 is enough, because no
// other command shares a syllable with it. partial means that more may follow,
// so a last 下 still waits for its other half. A guard leaves only a pause.
export function phrase(words, partial = false) {
  let out = "";
  words.forEach((word, i) => {
    if (isDigit(word)) return (out += word);
    if (GUARDS[word]) return (out += " ");
    if (word === "一颗" && words[i - 1] === "下") return;
    if (word === "下" && partial && i === words.length - 1) return;
    const command = /^(?:下|一颗)$/.test(word) ? NEXT : COMMANDS[word];
    if (command) out += " " + command + " ";
  });
  return out.replace(/  +/g, " ").trim();
}
// The last guard among settled words, or null. last tells whether the speaker stopped
// right behind it, as people do who wait for an answer.
export function guard(words) {
  const at = words.findLastIndex((w) => GUARDS[w.word]);
  return at < 0
    ? null
    : { word: GUARDS[words[at].word], last: at === words.length - 1 };
}
// The end of such a word, or a 了 behind it, is often heard as one digit that touches
// it, as in 確認二: 34 of 252 synthetic clips, 33 of them clear voices. A site has two
// numbers, so few people stop after one of them there. But a real digit touches the
// word just as often, so whoever uses this has to say which digit it took out.
export function withoutTail(words) {
  const [word, end] = words.slice(-2);
  return end &&
    GUARDS[word.word] &&
    isDigit(end.word) &&
    end.start - word.end < 0.05
    ? words.slice(0, -1)
    : words;
}
// Someone may press a key instead of saying 下一顆. marks are the moments, in
// seconds of sound, words have the time they were said, and heardTo is how far the
// recognizer has come. Returns the words with the marks among them and the marks
// that lie ahead. Pressing and saying it counts once.
export function place(words, marks, heardTo, previous = "") {
  const out = [...words],
    said = (w) => w === "下" || w === "一颗";
  for (const at of marks.filter((at) => at <= heardTo)) {
    // The key may come just before the last sound ends.
    const next = out.findIndex((w) => (w.start + w.end) / 2 > at),
      i = next < 0 ? out.length : next,
      behind = i ? said(out[i - 1].word) : previous.endsWith(NEXT);
    if (!behind && !said(out[i]?.word))
      out.splice(i, 0, { word: "一颗", start: at, end: at });
  }
  return { words: out, ahead: marks.filter((at) => at > heardTo) };
}
// How many digits a text made by phrase() holds. The 一 in 下一顆 is none.
export const digitCount = (text) =>
  Array.from(text.replaceAll(NEXT, "")).filter(isDigit).length;

// 一, 二 and 五 have no opening consonant, so a repeat can still fuse into one
// long digit. Report which digits, counted without the commands, a person should
// check. Never add a digit.
const OPEN = "一二五",
  LONG = 1.4,
  NEAR = 8;
export function stretched(all) {
  const words = all.filter((w) => isDigit(w.word));
  const time = words.map((w) => w.end - w.start);
  return words.flatMap(({ word }, i) => {
    if (!OPEN.includes(word)) return [];
    const near = [
      ...time.slice(Math.max(0, i - NEAR), i),
      ...time.slice(i + 1, i + 1 + NEAR),
    ].sort((a, b) => a - b);
    if (near.length < 3) return [];
    const mid = near.length >> 1,
      typical = near.length % 2 ? near[mid] : (near[mid - 1] + near[mid]) / 2;
    return time[i] > typical * LONG ? [i] : [];
  });
}
