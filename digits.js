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
export const GRAMMAR = JSON.stringify(uniformPairs());

// 一, 二 and 五 have no opening consonant, so a repeat can still fuse into one
// long digit. Report the positions for a person to check. Never add a digit.
const OPEN = "一二五",
  LONG = 1.4,
  NEAR = 8;
export function stretched(words) {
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
