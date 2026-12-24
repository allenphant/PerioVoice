// Decisions for charting without touching the screen. No DOM here, so every
// rule can be tested in Node.
import { cursor, face, route } from "./engine.js";

export const key = (a) => a.n + "-" + a.j;
// Faces whose third pair arrived in this draft.
export const received = (live) =>
  live ? live.spans.filter((a) => a.p === 2).map(key) : [];

// Why the number count does not fit, or null when it does.
export function miscount(live) {
  if (!live) return null;
  const c = cursor(live.s),
    tail = live.tail || "";
  if (/^[0-9①-⑩]{2}/.test(tail))
    return {
      id: "extra-" + live.s.h.length,
      text: (c?.wait ? "外側" : "本象限") + "已經滿了，又多收到數字",
      extra: true,
    };
  const odd = /^[0-9①-⑩]$/.test(tail);
  if (!c || c.wait) return odd ? { id: "odd", text: "多一個數字" } : null;
  if (!c.p && !odd) return null;
  return {
    id: key({ n: c.t.tooth, j: c.j }) + "-" + c.p + (odd ? "-odd" : ""),
    text:
      c.t.tooth +
      (c.j ? " 內側" : " 外側") +
      "還差 " +
      (3 - c.p) +
      " 組" +
      (odd ? "，還有一個數字沒有成對" : ""),
  };
}

const after = (q) => [1, 2, 3].map((i) => ((q - 1 + i) % 4) + 1);
// The next quadrant, clockwise, that still has a site to measure.
export const nextOpen = (all, q) =>
  after(q).find((n) => cursor(all[n - 1])) ?? null;
// Measured sites without a bleeding result.
export const unrecorded = (s) =>
  route(s)
    .flatMap((t) => [...face(t, 0), ...face(t, 1)])
    .filter((a) => a.pd != null && a.bop == null);
export const nextUnrecorded = (all, q) =>
  after(q).find((n) => unrecorded(all[n - 1]).length) ?? null;
// Changes s. Sites that were never measured stay unrecorded.
export function restNotBleeding(s) {
  const list = unrecorded(s);
  for (const a of list) a.bop = false;
  return list.length;
}

// Starting to read while the outer side is full can only mean the inner side.
export const startsInner = (state, typed, draft) =>
  typed.trim() ? !!draft && !!cursor(draft.s)?.wait : !!cursor(state)?.wait;

// What one key does. It never writes a draft that still has a reminder on it.
export function press({
  recording,
  typed,
  state,
  draft,
  live,
  doubt,
  digitsOnly,
}) {
  if (recording) return "stop";
  if (!typed.trim()) return digitsOnly && !cursor(state) ? "full" : "start";
  if (draft) return cursor(draft.s) ? "start" : doubt ? "look" : "confirm";
  return live && !live.asks?.length && /^[0-9]$/.test(live.tail)
    ? "start"
    : "look";
}

export const SPACE = { code: "Space", key: " " };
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
