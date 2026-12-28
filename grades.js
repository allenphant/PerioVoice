// Screens for mobility and furcation grades.
import {
  arrange,
  fi,
  init,
  restNormal,
  setGrade,
  setReport,
  ungraded,
} from "./chart.js";
import { preferredWay } from "./ways.js";
import { defaults, kinds, labels, scaleOf, scales } from "./scales.js";
const storeKey = "perio.scales";
// The scales this device starts a new chart with.
export function preferred() {
  const chosen = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey)) ?? {};
    for (const kind of kinds)
      if (Object.hasOwn(scales[kind], saved[kind])) chosen[kind] = saved[kind];
  } catch {}
  return chosen;
}
function remember(kind, key) {
  try {
    localStorage.setItem(
      storeKey,
      JSON.stringify({ ...preferred(), [kind]: key }),
    );
  } catch {}
}
const applyScale = (states, kind, key) => {
  for (const t of states.flatMap((s) => s.teeth)) t[kind + "_scale"] = key;
  return states;
};
export function fresh() {
  const chosen = preferred(),
    states = [1, 2, 3, 4].map((q) => init(q));
  for (const kind of kinds) applyScale(states, kind, chosen[kind]);
  const way = preferredWay();
  return arrange(setReport(states, way.report), way.route);
}
const meaning = (t, kind) => {
  const scale = scaleOf(kind, t[kind + "_scale"]);
  return (
    t[kind] +
    "，" +
    scale.grades.find(([v]) => v === t[kind])[1] +
    "（" +
    scale.name +
    "）"
  );
};
const entranceNames = {
  buccal: "外側",
  lingual: "內側",
  mesial: "近心",
  distal: "遠心",
};
// Where each furcation grade was found, as far as someone said so.
export const entranceText = (t) =>
  t.furcation === null
    ? ""
    : t.furcation_sites
      ? Object.entries(t.furcation_sites)
          .map(([k, v]) => entranceNames[k] + " " + v + " 級")
          .join("、")
      : "入口未記";
// The scale's name stays beside the row, since the numbers mean little without it.
export function gradeHeading(s, kind) {
  const key = s.teeth[0][kind + "_scale"];
  return (
    labels[kind] +
    "<small" +
    (key === null ? ' class="warn"' : "") +
    ">" +
    scaleOf(kind, key).name +
    "</small>"
  );
}
// Attributes and text for a chart button, up to its closing tag.
export function gradeText(t, kind) {
  if (t.is_missing || (kind === "furcation" && (!fi(t) || t.is_implant)))
    return ' title="不適用">—';
  if (t.unsure?.includes(kind))
    return ' class="unsure" title="舊檔寫 0，看不出有沒有檢查">0？';
  if (t[kind] === null) return ' title="未記">未記';
  return (
    ' class="filled" title="' +
    meaning(t, kind) +
    (kind === "furcation" ? "。" + entranceText(t) : "") +
    '">' +
    t[kind]
  );
}
// Fill host with one menu per grade. Returns a reader for the changed ones only.
export function gradeFields(host, t) {
  const menus = new Map();
  for (const kind of kinds) {
    if (kind === "furcation" && (!fi(t) || t.is_implant)) continue;
    const scale = scaleOf(kind, t[kind + "_scale"]),
      label = document.createElement("label"),
      menu = document.createElement("select");
    label.className = "gradeField";
    label.append(labels[kind] + "（" + scale.name + "）", menu);
    menu.id = kind;
    menu.add(new Option("未記", ""));
    for (const [v, text] of scale.grades)
      menu.add(new Option(v + "　" + text, v));
    menu.value = t[kind] ?? "";
    host.append(label);
    if (t.unsure?.includes(kind)) {
      const hint = document.createElement("small");
      hint.className = "warn";
      hint.textContent = "舊檔寫 0，看不出有沒有檢查，請確認。";
      host.append(hint);
    }
    if (kind === "furcation" && t.furcation !== null)
      host.append(
        Object.assign(document.createElement("small"), {
          textContent: entranceText(t) + "。說「16 外側根叉二」可以記入口。",
        }),
      );
    menus.set(kind, menu);
  }
  return () => {
    const changed = {};
    for (const [kind, menu] of menus) {
      const grade =
        scaleOf(kind, t[kind + "_scale"]).grades.find(
          ([v]) => String(v) === menu.value,
        )?.[0] ?? null;
      if (grade !== t[kind]) changed[kind] = grade;
    }
    return changed;
  };
}
// Warn before importing a file whose grades leave something open.
export function doubts(states) {
  const teeth = states.flatMap((s) => s.teeth);
  return kinds
    .map((kind) => {
      const n = teeth.filter((t) => t.unsure?.includes(kind)).length,
        unstated = teeth[0][kind + "_scale"] === null;
      return (
        (n
          ? '<p class="warn">' +
            labels[kind] +
            "有 " +
            n +
            " 顆是舊檔的 0，看不出有沒有檢查，會標成「0？」。</p>"
          : "") +
        (unstated
          ? '<p class="warn">' +
            labels[kind] +
            "沒有註明分級標準，匯入後請按「分級標準」選擇。</p>"
          : "")
      );
    })
    .join("");
}
export function scaleDialog(dialog, all, done) {
  const graded = (kind) =>
    all.flatMap((s) => s.teeth).filter((t) => t[kind]).length;
  dialog(
    "<h2>分級標準</h2><p>同一個數字在不同標準裡意思不同。選好後會記在匯出檔，這台裝置的新紀錄也會沿用。</p>" +
      kinds
        .map((kind) => {
          const key = all[0].teeth[0][kind + "_scale"];
          return (
            '<label class="gradeField">' +
            labels[kind] +
            '<select data-kind="' +
            kind +
            '">' +
            (key === null ? '<option value="">標準未註明</option>' : "") +
            Object.entries(scales[kind])
              .map(
                ([k, scale]) =>
                  '<option value="' +
                  k +
                  '"' +
                  (k === key ? " selected" : "") +
                  ">" +
                  scale.name +
                  "</option>",
              )
              .join("") +
            '</select></label><div data-about="' +
            kind +
            '"></div>'
          );
        })
        .join("") +
      '<button class="solid" id="useScales">套用</button>',
  );
  const box = document.getElementById("modal"),
    menus = [...box.querySelectorAll("[data-kind]")];
  const explain = (menu) => {
    const kind = menu.dataset.kind,
      scale = scaleOf(kind, menu.value),
      about = box.querySelector('[data-about="' + kind + '"]'),
      now = all[0].teeth[0][kind + "_scale"],
      n = graded(kind),
      list = document.createElement("ul");
    about.replaceChildren(
      Object.assign(document.createElement("small"), {
        textContent: scale.note,
      }),
    );
    for (const [v, text] of scale.grades)
      list.append(
        Object.assign(document.createElement("li"), {
          textContent: v + "：" + text,
        }),
      );
    about.append(list);
    if (n && menu.value !== (now ?? ""))
      about.append(
        Object.assign(document.createElement("p"), {
          className: "warn",
          textContent:
            now === null
              ? "已記的 " + n + " 顆數字不變，會當成用這套標準記的。"
              : "數字不能直接換算，已記的 " +
                n +
                " 顆會改回未記，請重新分級。可按復原。",
        }),
      );
  };
  for (const menu of menus) {
    menu.onchange = () => explain(menu);
    explain(menu);
  }
  document.getElementById("useScales").onclick = () => {
    let next = structuredClone(all),
      changed = false;
    for (const { dataset, value } of menus) {
      const { kind } = dataset,
        now = all[0].teeth[0][kind + "_scale"];
      if (!value) continue;
      remember(kind, value);
      if (value === now) continue;
      changed = true;
      // Normal stays normal on any scale. Other grades would change meaning.
      if (now !== null)
        for (const t of next.flatMap((s) => s.teeth))
          if (t[kind]) setGrade(t, kind, null);
      applyScale(next, kind, value);
    }
    if (changed) done(next);
    else box.close();
  };
}
export function restDialog(dialog, s, done) {
  const left = kinds
    .map((kind) => [kind, ungraded(s, kind)])
    .filter(([, teeth]) => teeth.length);
  if (!left.length)
    return dialog("<h2>其餘正常</h2><p>本象限的動搖度和根叉都已經記好了。</p>");
  const options = left.map(([kind]) => [kind]);
  if (left.length > 1) options.push(kinds);
  dialog(
    "<h2>其餘正常 · " +
      (s.q ? "Q" + s.q : "全口") +
      "</h2><p>只有真的檢查過而且正常的牙才能補成 0。沒檢查的請留著「未記」。</p>" +
      left
        .map(
          ([kind, teeth]) =>
            "<p><b>" +
            labels[kind] +
            "未記：</b>" +
            teeth.map((t) => t.tooth).join("、") +
            "</p>",
        )
        .join("") +
      '<div class="row restRow">' +
      options
        .map(
          (list, i) =>
            '<button class="' +
            (i === options.length - 1 ? "solid" : "") +
            '">' +
            (list.length > 1 ? "兩項都" : labels[list[0]] + "其餘") +
            "正常</button>",
        )
        .join("") +
      "</div>",
  );
  document
    .getElementById("modal")
    .querySelectorAll(".restRow button")
    .forEach(
      (b, i) =>
        (b.onclick = () => {
          const next = structuredClone(s);
          for (const kind of options[i]) restNormal(next, kind);
          done(next);
        }),
    );
}
