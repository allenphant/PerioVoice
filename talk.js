// What someone says to the app itself, and what the app says back. No DOM and no
// sound here, so every rule can be tested in Node.
import {
  cursor,
  face,
  isSkipped,
  legs,
  route,
  shownFace,
  sideFull,
  toothOf,
} from "./chart.js";
import { odd } from "./limits.js";
import { sideName } from "./names.js";

// ---- 暫停, 繼續, 確認 and 取消

// These words also occur in talk with a patient, such as 你確認一下. They count
// only when they stand alone or right behind numbers and commands.
const NUMERAL = "[0-9零〇一二兩三四五六七八九十]",
  BREAK = "[\\s、,，。.；;！!？?]",
  LEAD =
    "(?<=^|" +
    BREAK +
    "|" +
    NUMERAL +
    "|[好嗯喔哦啊恩血膿顆颗來来回牙報报過过對对號号])",
  TAIL =
    "(?=(?:寫入|写入|[了喔哦啊吧囉])*(?:$|" + BREAK + "|" + NUMERAL + "{2}))",
  WORDS = RegExp(
    // 不要暫停 and 沒有暫停 are talk.
    "(?<pause>(?<![不別别沒没有要])(?:暫停|暂停)(?:一下)?)|" +
      "(?<go>(?:" +
      LEAD +
      "|(?<=我們|我们|那|請|请))(?:繼續|继续)" +
      TAIL +
      ")|" +
      "(?<yes>" +
      LEAD +
      "(?:確認|确认)" +
      TAIL +
      "(?:寫入|写入)?)|" +
      "(?<no>(?:" +
      LEAD +
      "|(?<=確認|确认))取消" +
      TAIL +
      ")",
    "g",
  );
const NAMES = { go: "continue", yes: "confirm", no: "cancel" };
// Splits everything heard since the last answer.
//   text     what belongs to the chart. Nothing between 暫停 and 繼續 does
//   resting  still between the two
//   order    the first of confirm, cancel or continue that needs an answer
//   after    what was heard behind it, to be read once it is answered
// asked means that a question is open, so that 繼續 is an answer.
export function orders(heard, asked = false) {
  let text = "",
    from = 0,
    resting = false;
  for (const { 0: word, index, groups } of heard.matchAll(WORDS)) {
    const [kind] = Object.entries(groups).find(([, v]) => v !== undefined);
    if (resting) {
      if (kind !== "go") continue;
      resting = false;
      from = index + word.length;
      continue;
    }
    text += heard.slice(from, index) + " ";
    from = index + word.length;
    if (kind === "pause") resting = true;
    else if (kind !== "go" || asked)
      return {
        text: tidy(text),
        resting,
        order: NAMES[kind],
        after: heard.slice(from).trim(),
      };
  }
  if (!resting) text += heard.slice(from);
  return { text: tidy(text), resting, order: null, after: "" };
}
const tidy = (text) => text.replace(/\s+/g, " ").trim();

// ---- The summary

const counted = (n) => (n === 2 ? "兩" : String(n));
// 16 is said digit by digit, as people name a tooth.
export const toothWords = (n) =>
  Array.from(String(n), (c) => "零一二三四五六七八九"[c]).join("");
// Tooth numbers in a message for the screen, written the way they are said.
export const spoken = (text) =>
  text
    .replace(/(?<![0-9])[1-4][1-8](?=\s*(?:外側|內側|號|缺牙))/g, toothWords)
    .replace(/[「」]/g, " ");
const few = (list) =>
  list.slice(0, 3).map(toothWords).join("、") +
  (list.length > 3 ? "這幾顆" : "");

const legOf = (s, n, j) =>
  legs(s).findIndex((leg) =>
    leg.faces.some((f) => f.t.tooth === n && f.j === j),
  );
const measured = (f) => face(f.t, f.j).some((a) => a.pd !== null);
// Whether the draft reached the end of a side. 繞回 may already have been said, as
// long as nothing of the next side was read.
export function sideDone(draft) {
  const last = draft?.spans.at(-1);
  if (!last) return false;
  if (sideFull(draft.s)) return true;
  const c = cursor(draft.s);
  return (
    legOf(draft.s, last.n, last.j) < c.leg &&
    !legs(draft.s)[c.leg].faces.some(measured)
  );
}
// Tells drafts apart by what they would store. Saying 繞回 changes nothing.
export const signature = (draft) => JSON.stringify(draft.s.teeth);

// Changes on teeth whose side is not part of the summary, such as a late 出血.
function elsewhere(before, s, read) {
  const list = {
    bleeding: 0,
    values: 0,
    graded: [],
    gone: [],
    back: [],
    implants: [],
  };
  for (const t of s.teeth) {
    const old = toothOf(before, t.tooth);
    if (t.is_missing !== old.is_missing)
      list[t.is_missing ? "gone" : "back"].push(t.tooth);
    if (t.is_missing) continue;
    if (t.is_implant && !old.is_implant) list.implants.push(t.tooth);
    if (t.mobility !== old.mobility || t.furcation !== old.furcation)
      list.graded.push(t.tooth);
    for (const j of [0, 1])
      if (!read.has(legOf(s, t.tooth, j)))
        face(t, j).forEach((a, p) => {
          const b = face(old, j)[p];
          if (a.bop && !b.bop) list.bleeding++;
          if (a.pd !== b.pd || a.al !== b.al) list.values++;
        });
  }
  return [
    list.gone.length && "缺牙，" + few(list.gone),
    list.back.length && "不再是缺牙，" + few(list.back),
    list.implants.length && "植體 " + few(list.implants),
    list.graded.length && "動搖度或根叉，" + few(list.graded),
    list.values && "另外改了 " + counted(list.values) + " 點深度",
    list.bleeding && "另外補了出血 " + counted(list.bleeding) + " 點",
  ].filter(Boolean);
}
// What the draft would store, in words to be said. before is the chart without it,
// area the name of the quadrant, and look the faces ("16-0") that the screen marks
// for other reasons than a rare value.
export function summary(before, draft, area, look = []) {
  const { s, spans } = draft,
    all = legs(s),
    read = new Set(spans.map((a) => legOf(s, a.n, a.j)));
  const parts = [...read]
    .sort((a, b) => a - b)
    .map((i) => {
      const { faces, name } = all[i],
        full = faces.filter((f) => face(f.t, f.j).every((a) => a.pd !== null)),
        open = faces.filter((f) => !full.includes(f) && !isSkipped(f.t, f.j)),
        bleeding = faces
          .flatMap((f) => face(f.t, f.j))
          .filter((a) => a.bop).length;
      return (
        // A route through the whole mouth names its parts itself.
        (all.length > 2 ? "" : area) +
        name +
        " " +
        counted(full.length) +
        " 顆，" +
        (bleeding ? "出血 " + counted(bleeding) + " 點" : "沒有報出血") +
        (open.length ? "，還有 " + counted(open.length) + " 顆沒報完" : "")
      );
    });
  parts.push(...elsewhere(before, s, read));
  const doubtful = new Set([...look, ...draft.broken]);
  for (const a of draft.maybeTooth) doubtful.add(a.n + "-" + a.j);
  for (const { n, j, p } of spans)
    if (odd(shownFace(toothOf(s, n), j), p)) doubtful.add(n + "-" + j);
  if (doubtful.size)
    parts.push(
      counted(doubtful.size) +
        " 處要看，" +
        few([...new Set([...doubtful].map((key) => key.split("-")[0]))]),
    );
  if (draft.aside.length)
    parts.push(counted(draft.aside.length) + " 句話沒有記");
  if (!parts.length) parts.push(spoken(draft.log.slice(0, 3).join("，")));
  return parts.filter(Boolean).join("。") + "。";
}
// Reminders that the summary does not name, so hearing it is not enough.
export const unsaid = (draft) =>
  draft.warn.some((text) => !/缺牙，請確認本組屬於/.test(text)) ||
  !!draft.early.length;

// Where reading goes on, for the ear.
export function nextPlace(s) {
  const c = cursor(s);
  return c
    ? (c.wait && !c.gaps.length ? "" : "從" + toothWords(c.t.tooth)) +
        sideName(c.j) +
        (c.wait && !c.gaps.length ? "報完了" : "")
    : "都量完了";
}
export const cancelQuestion = (draft) => {
  const faces = new Set(draft?.spans.map((a) => a.n + "-" + a.j)).size;
  return (
    "要清掉這次" +
    (faces ? "報的 " + counted(faces) + " 面" : "還沒寫入的內容") +
    "嗎？再說一次取消就清掉，要留著請說繼續。"
  );
};
