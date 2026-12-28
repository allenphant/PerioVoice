// The full export: the chart with what is needed to understand it later. The SOP
// v3.0 standard file does not use this. It stays as it always was, see record.js.
import { rows } from "./record.js";
import { isDate, readHistory, trim } from "./history.js";
import { kinds, labels, scaleOf } from "./scales.js";
export const FORMAT = "PerioVoice";
// Version 1 is the plain list of teeth from before the version was written down.
export const VERSION = 2;
export const stages = { before: "術前", after: "術後" };
export const stageText = (stage) => stages[stage] ?? "未選術前術後";
export const noExam = () => ({ date: null, stage: null });
// Today where the user is. toISOString would give the day in London.
export function today(now = new Date()) {
  const two = (n) => String(n).padStart(2, "0");
  return [now.getFullYear(), two(now.getMonth() + 1), two(now.getDate())].join(
    "-",
  );
}
// What each grade meant when it was recorded, so the file explains itself.
const scaleNote = (all, kind) => {
  const id = all[0].teeth[0][kind + "_scale"],
    { name, grades } = scaleOf(kind, id);
  return { id, name, grades: Object.fromEntries(grades) };
};
export const fullFile = (
  all,
  { exam = noExam(), history = [], dropped = 0 } = {},
  now = new Date(),
) => ({
  format: FORMAT,
  version: VERSION,
  exported_at: now.toISOString(),
  exam: { date: exam.date, stage: exam.stage },
  scales: Object.fromEntries(kinds.map((k) => [k, scaleNote(all, k)])),
  teeth: rows(all),
  history,
  history_dropped: dropped,
});
export const fileName = (exam) =>
  ["PerioVoice-full", exam.date, exam.stage].filter(Boolean).join("-") +
  ".json";

function ensure(ok, message) {
  if (!ok) throw Error(message);
}
// Take a parsed file apart. teeth still has to pass readRecord. history is null
// when the file has one that cannot be read.
export function openFile(raw) {
  if (Array.isArray(raw))
    return { teeth: raw, exam: noExam(), history: [], dropped: 0, version: 1 };
  ensure(raw?.format === FORMAT, "這不是 PerioVoice 的匯出檔。");
  ensure(
    raw.version === VERSION,
    raw.version > VERSION
      ? "這個檔案來自較新的版本，請重新整理網頁後再試。"
      : "檔案的格式版本無法辨識。",
  );
  const { date = null, stage = null } = raw.exam ?? {};
  ensure(date === null || isDate(date), "檔案的檢查日期有誤。");
  ensure(
    stage === null || Object.hasOwn(stages, stage),
    "檔案的術前術後無法辨識。",
  );
  ensure(Array.isArray(raw.teeth), "檔案裡沒有牙位資料。");
  for (const kind of kinds)
    ensure(
      raw.scales?.[kind]?.id === raw.teeth[0]?.[kind + "_scale"],
      labels[kind] + "的分級標準前後不一致。",
    );
  const history = readHistory(raw.history ?? []),
    lost = Number.isInteger(raw.history_dropped) ? raw.history_dropped : 0;
  return {
    teeth: raw.teeth,
    exam: { date, stage },
    dropped: lost + (history ? trim(history) : 0),
    history,
    version: VERSION,
  };
}
