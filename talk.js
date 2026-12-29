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
import { sideName, siteName } from "./names.js";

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
  // 確認了 is still 確認, but 確認了嗎 is not.
  TAIL = "[了喔哦啊吧囉啦呀]*(?=$|" + BREAK + "|" + NUMERAL + "{2})",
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
      "(?:確認|确认)(?:寫入|写入)?" +
      TAIL +
      ")|" +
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
//   during   what was heard since the last 暫停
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
        during: "",
      };
  }
  const rest = heard.slice(from);
  return {
    text: tidy(resting ? text : text + rest),
    resting,
    order: null,
    after: "",
    during: resting ? rest.trim() : "",
  };
}
// An answer counts only when it comes after the question. This takes out the ones
// that were said before, and keeps 暫停 and everything else.
export function unanswered(heard) {
  const { order, after, text, resting } = orders(heard, true);
  if (!order) return resting ? heard : text;
  return tidy(text + " " + unanswered(after));
}
// Numbers for a face, or 下一顆, during a pause: someone forgot that it is one.
export const readsAgain = (text) =>
  RegExp("(?:" + NUMERAL + "\\s*){6}|下[一1]?[顆颗棵課科]").test(text);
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

const NUMBERS = "零一二三四五六七八九十";
const numberWords = (n) =>
  n > 10 ? "十" + NUMBERS[n - 10] : n === null ? "沒有" : NUMBERS[n];
const bleedingOf = (faces) =>
  faces.flatMap((f) => face(f.t, f.j)).filter((a) => a.bop).length;
// The parts of the route that a draft read, and how many of their faces are full.
function sidesOf({ s, spans }) {
  const all = legs(s);
  return [...new Set(spans.map((a) => legOf(s, a.n, a.j)))]
    .sort((a, b) => a - b)
    .map((i) => ({
      ...all[i],
      i,
      full: all[i].faces.filter((f) =>
        face(f.t, f.j).every((a) => a.pd !== null),
      ),
    }));
}
const sidesKey = (draft) =>
  sidesOf(draft)
    .map(({ i, full }) => i + ":" + full.length)
    .join();
// Whether these sides were summed up before, so that only changes are news.
export const wasTold = (draft, told) =>
  !!told && !!draft && told.sides === sidesKey(draft);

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
// Places to look at. A rare value can be said out loud, so that hearing it is
// enough. That something was misheard or is missing can not.
function doubtsOf(draft, look) {
  const { s, spans } = draft,
    vague = new Set([...look, ...draft.broken]),
    rare = new Map();
  for (const a of draft.maybeTooth) vague.add(a.n + "-" + a.j);
  for (const { n, j, p } of spans) {
    const values = shownFace(toothOf(s, n), j);
    if (!odd(values, p)) continue;
    const { pd, al } = values[p];
    rare.set([n, j, p, pd, al].join(), {
      key: n + "-" + j,
      words:
        toothWords(n) +
        siteName(j, p) +
        " PD " +
        numberWords(pd) +
        (al === null ? "" : "、AL " + numberWords(al)),
    });
  }
  return { vague, rare };
}
const SPOKEN = 2;
// What the draft would store, in words to be said. before is the chart without it,
// area the name of the quadrant, and look the faces ("16-0") that the screen marks
// for other reasons than a rare value. told is what this returned the last time
// that it was heard. With the same sides, only what changed since then is said.
//   text   the words
//   clear  whether someone who heard them knows about every place to look at
export function summary(before, draft, area, look = [], told = null) {
  const { s } = draft,
    known = wasTold(draft, told) ? told : null,
    sides = sidesOf(draft),
    read = new Set(sides.map(({ i }) => i)),
    { vague, rare } = doubtsOf(draft, look),
    bleeding = sides.reduce((n, a) => n + bleedingOf(a.faces), 0),
    parts = [];
  if (known) {
    const changed = sides
      .flatMap(({ faces }) => faces)
      .filter((f) => {
        const old = face(toothOf(known.s, f.t.tooth), f.j);
        return face(f.t, f.j).some(
          (a, p) =>
            a.pd !== old[p].pd ||
            a.al !== old[p].al ||
            a.margin_mm !== old[p].margin_mm,
        );
      });
    if (changed.length)
      parts.push(few([...new Set(changed.map((f) => f.t.tooth))]) + "改過");
    if (bleeding !== known.bleeding)
      parts.push(
        bleeding ? "出血共 " + counted(bleeding) + " 點" : "沒有出血了",
      );
  } else
    for (const { faces, full, name } of sides) {
      const open = faces.filter(
          (f) => !full.includes(f) && !isSkipped(f.t, f.j),
        ),
        n = bleedingOf(faces);
      parts.push(
        // A route through the whole mouth names its parts itself.
        (legs(s).length > 2 ? "" : area) +
          name +
          " " +
          counted(full.length) +
          " 顆，" +
          (n ? "出血 " + counted(n) + " 點" : "沒有報出血") +
          (open.length ? "，還有 " + counted(open.length) + " 顆沒報完" : ""),
      );
    }
  parts.push(...elsewhere(known?.s ?? before, s, read));
  const newRare = [...rare].filter(([id]) => !known?.rare.has(id)),
    newVague = [...vague].filter((key) => !known?.vague.has(key)),
    places = new Set([...newRare.map(([, a]) => a.key), ...newVague]),
    aloud = newRare.length <= SPOKEN ? newRare : [],
    silent = [
      ...new Set(
        [...places]
          .filter((key) => !aloud.some(([, a]) => a.key === key))
          .map((key) => key.split("-")[0]),
      ),
    ];
  if (places.size)
    parts.push(
      counted(places.size) +
        " 處要看，" +
        [...aloud.map(([, a]) => a.words), silent.length && few(silent)]
          .filter(Boolean)
          .join("，"),
    );
  const aside = draft.aside.length - (known?.aside ?? 0);
  if (aside > 0) parts.push(counted(aside) + " 句話沒有記");
  // Nothing new to say means that someone wants to hear it again.
  if (known && !parts.length) return summary(before, draft, area, look);
  if (!parts.length) parts.push(spoken(draft.log.slice(0, 3).join("，")));
  const said = new Set([...(known?.said ?? []), ...aloud.map(([id]) => id)]);
  return {
    text: parts.filter(Boolean).join("。") + "。",
    clear:
      !vague.size &&
      !draft.aside.length &&
      [...rare.keys()].every((id) => said.has(id)),
    sides: sidesKey(draft),
    s,
    bleeding,
    rare,
    vague,
    aside: draft.aside.length,
    said,
  };
}
// Teeth at the end of a side that nobody read. A person who hears this can answer it
// without looking.
export const forgottenText = (teeth) => {
  const names = teeth.map(toothWords).join("、");
  return names + " 還沒報，缺牙請說" + names + "缺牙";
};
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
const NOTHING = "沒有還沒寫入的內容。";
// byKey: offline speech does not take 取消 or 繼續 for an answer.
export const cancelQuestion = (draft, byKey = false) => {
  const faces = new Set(draft?.spans.map((a) => a.n + "-" + a.j)).size;
  return (
    "要清掉這次" +
    (faces ? "報的 " + counted(faces) + " 面" : "還沒寫入的內容") +
    (byKey
      ? "嗎？請按「清掉」或「留著」。"
      : "嗎？再說一次取消就清掉，要留著請說繼續。")
  );
};
// The same as byKeyText in one line, because a second one moves the button above it.
// No longer than what stands there while the app listens. dropped: see offline.js.
export const byKeyShort = (word, asked = false, dropped = "") =>
  dropped
    ? "「" + dropped + "」沒記，是數字請再報"
    : asked && word !== "暫停"
      ? "請按「清掉」或「留著」"
      : word === "繼續"
        ? "正在聽，直接報就好"
        : "沒有" + (word === "確認" ? "寫入" : word) + "，離線要用按鍵";
// What to do instead of saying one of these words offline. asked: the cancel
// question is open. store tells what can be written once the microphone is off:
// "none" when nothing was read, "no" while something has to be sorted out first,
// "button" when only the button writes, or the name of the key that does it as well.
export const byKeyText = (word, asked = false, store = "button") =>
  asked && word !== "暫停"
    ? "離線要用按的，請按「清掉」或「留著」。"
    : {
        確認:
          store === "none"
            ? NOTHING
            : store === "no"
              ? "還不能寫入，前面還沒報完整。離線要用按鍵，按一下停止，看畫面上的提醒。"
              : "沒有寫入。離線要用按鍵，按一下停止，再按「確認寫入」" +
                (store === "button" ? "。" : "，或再按一次" + store + "。"),
        取消:
          store === "none"
            ? NOTHING
            : "沒有取消。離線要用按鍵，按一下停止，再按「取消」。",
        暫停: "沒有暫停。離線要用按鍵，請按「暫停」。",
        繼續: "正在聽，直接報就好。",
      }[word];
