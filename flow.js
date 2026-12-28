// Decisions for charting without touching the screen. No DOM here, so every
// rule can be tested in Node.
import {
  cursor,
  examined,
  faces,
  legs,
  looseOf,
  reportOf,
  route,
  shownFace,
  sideFull,
  toothOf,
} from "./chart.js";
import { odd } from "./limits.js";
import { maybeText, sideName } from "./names.js";

export const key = (a) => a.n + "-" + a.j;
// Faces whose last site arrived in this draft.
export const received = (live) =>
  live ? live.spans.filter((a) => a.done).map(key) : [];

export const askText = ({ at, label }) =>
  (at ? "停在 " + at.n + " " + sideName(at.j) + "，" : "") +
  "「" +
  label +
  "」";
// Why the numbers do not fit, or null when they do. kind is
//   ask    something was heard that has to be settled first
//   unsaid the same, but a command may still be going on
//   extra  more numbers than the side or the quadrant has room for
//   odd    a number without its partner. PD and AL are said together
//   short  only whole pairs, but the face is not finished yet
export function miscount(live) {
  if (!live) return null;
  if (live.asks?.length) {
    const text = askText(live.asks[0]),
      maybe = maybeText(live.maybeTooth);
    return {
      // PD alone may stop inside a side, like pairs do.
      kind: live.asks[0].partial
        ? "short"
        : live.asks[0].open
          ? "unsaid"
          : "ask",
      // Sounds again when the user goes on, because nothing is stored any more.
      id: "ask-" + text + "-" + (live.asks[0].since ?? 0),
      text: text + "待確認" + (maybe && "。" + maybe),
    };
  }
  const c = cursor(live.s),
    tail = live.tail || "",
    pd = reportOf(live.s) === "pd",
    unit = pd ? " 個數字" : " 組";
  // A sure tooth number, such as 16號, waits for its command.
  if (
    (!c || c.wait) &&
    (pd ? /^[0-9①-⑩⑴-⑽]/ : /^[0-9①-⑩]{2}/).test(tail) &&
    !/^[₀-₉]/.test(live.marked.slice(-tail.length))
  )
    return {
      // Two digits may be a tooth whose command is still being said.
      kind: route(live.s).some((t) => String(t.tooth) === tail)
        ? "unsaid"
        : "extra",
      id: "extra-" + live.s.h.length,
      text:
        (c ? sideName(c.j) : "本象限") +
        "已經滿了，又多收到數字。" +
        // Teeth called missing at the end of the outer side, see engine.js.
        (looseOf(live.s).some(
          (k) =>
            !legs(live.s)[live.s.leg].faces.some(
              (f) => k === f.t.tooth + "-" + f.j,
            ),
        )
          ? "前一側沒有對齊過，可能漏報了一面。"
          : "") +
        maybeText(live.maybeTooth),
    };
  if (live.early?.length)
    return {
      kind: "ask",
      id: "early-" + live.early[0],
      text: live.early[0] + "還沒有數字，前面可能漏報",
    };
  const odd = /^[0-9①-⑩]$/.test(tail);
  if (!odd && (!c || c.wait || c.left === 3)) return null;
  return {
    kind: odd ? "odd" : "short",
    id: odd ? "odd-" + live.s.h.length : "short-" + c.t.tooth + "-" + c.j,
    text:
      !c || c.wait
        ? "多一個數字"
        : c.t.tooth +
          (c.j ? " 內側" : " 外側") +
          "還差 " +
          c.left +
          unit +
          (odd ? "，還有一個數字沒有成對" : ""),
  };
}

// Stopping in the middle is normal: a patient swallows, a mirror is changed.
// So a pause gets a soft tone. Half a pair more likely means a lost number.
// Speech arrives while a command is half said, such as 三四出 for 三四出血. What
// could still become valid sounds only once it has stopped growing.
export const PAUSES = {
  ask: 0,
  extra: 0,
  unsaid: 1500,
  odd: 4000,
  short: 6000,
};
// The tone for a problem after ms without new numbers, or null.
export function pauseTone(live, ms) {
  const problem = miscount(live);
  return problem && ms >= PAUSES[problem.kind]
    ? { ...problem, tone: problem.kind === "short" ? "wait" : "count" }
    : null;
}

// Starting the inner side sounds different, so someone who missed a face does
// not read inner numbers into the outer side.
export const startTone = (inner) => (inner ? "inner" : "ready");
// end only when this side is exactly full. A stop halfway is not an error.
export const stopTone = ({ said, draft, doubt }) =>
  !said || !draft || doubt ? "count" : sideFull(draft.s) ? "end" : "partway";

// A route through the whole mouth has one section, so there is nowhere to go on.
const after = (all, q) =>
  all.length === 1 ? [] : [1, 2, 3].map((i) => ((q - 1 + i) % 4) + 1);
// The next quadrant, clockwise, that still has a site to measure.
export const nextOpen = (all, q) =>
  after(all, q).find((n) => cursor(all[n - 1])) ?? null;
// Where a new recording belongs. A finished quadrant hands over to the next open
// one, unless the user picked it to add remarks. Offline speech knows too few
// words to add any there.
export const startIn = (all, q, { picked, fewWords } = {}) =>
  cursor(all[q - 1] ?? all[0]) || (picked === q && !fewWords)
    ? q
    : (nextOpen(all, q) ?? q);
// Measured sites without a bleeding result.
export const unrecorded = (s) =>
  route(s)
    .flatMap(faces)
    .filter((a) => a.pd != null && a.bop == null);
export const nextUnrecorded = (all, q) =>
  after(all, q).find((n) => unrecorded(all[n - 1]).length) ?? null;
// Changes s. Sites that were never measured stay unrecorded.
export function restNotBleeding(s) {
  const list = unrecorded(s);
  for (const a of list) a.bop = false;
  return list.length;
}

// At the end of a side with nothing left out, and another side to come.
export const turning = (s) => !!cursor(s) && sideFull(s);
// Starting to read while the outer side is full can only mean the inner side.
export const startsInner = (state, typed, draft) =>
  typed.trim() ? !!draft && turning(draft.s) : turning(state);

// Quadrants that nobody has looked at since they were written by key or import.
export const unchecked = (all) => all.filter((s) => s.unchecked);
export const isBlank = (s) =>
  s.teeth.every((t) => !t.is_missing && !t.is_implant && !examined(t));
// Rare values, such as 19/0, need a look before a key may write them.
export const rare = (draft) =>
  draft.spans.some(({ n, j, p }) => odd(shownFace(toothOf(draft.s, n), j), p));

// What one key does. more tells that another quadrant is still open. It never writes a draft that still has a reminder on it.
export function press({
  recording,
  typed,
  state,
  draft,
  live,
  doubt,
  fewWords,
  more,
}) {
  if (recording) return "stop";
  if (!typed.trim())
    return fewWords && !cursor(state) && !more ? "full" : "start";
  if (draft)
    return cursor(draft.s)
      ? "start"
      : doubt || draft.aside.length || draft.maybeTooth.length || rare(draft)
        ? "look"
        : "confirm";
  // Some questions are asked aloud and can be answered by voice.
  if (live?.asks?.[0]?.forgotten && !fewWords) return "start";
  return live && !live.asks?.length && /^[0-9]$/.test(live.tail)
    ? "start"
    : "look";
}

export const SPACE = { code: "Space", key: " " };
// Without a code, both Enter keys count.
export const ENTER = { code: "", key: "Enter" };
// Tab, Escape and held modifiers keep their browser meaning.
export const usableKey = (e) =>
  !e.ctrlKey &&
  !e.altKey &&
  !e.metaKey &&
  ![
    "Tab",
    "Escape",
    "Shift",
    "Control",
    "Alt",
    "Meta",
    "Unidentified",
    "Process",
    "Dead",
  ].includes(e.key) &&
  !!(e.key || e.code);
// Some pedals and phones send no code, so fall back to the key itself.
export const sameKey = (saved, e) =>
  usableKey(e) &&
  (saved.code && e.code
    ? saved.code === e.code
    : saved.key.toLowerCase() === (e.key || "").toLowerCase());
export const keyName = ({ key, code }) =>
  key === " "
    ? "空白鍵"
    : {
        Enter: "Enter",
        PageDown: "Page Down",
        PageUp: "Page Up",
        ArrowLeft: "←",
        ArrowRight: "→",
        ArrowUp: "↑",
        ArrowDown: "↓",
      }[key] || (key?.length === 1 ? key.toUpperCase() : key || code);
