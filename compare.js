// Two examinations side by side. Only what was
// measured both times on a natural tooth is compared. A tooth that is gone, an
// implant or an empty site must never look like better or worse.
import { face, faces, loss, sides, sites } from "./chart.js";
import { positions, sideName } from "./names.js";
import { kinds, labels, scaleOf } from "./scales.js";
import { stageText } from "./casefile.js";
import { DEEP } from "./record.js";
// Two readings of one site usually lie within 1 mm, so less than this is no
// change. Proposed by an AI in the role of a dentist, not by a dentist.
export const CHANGE = 2;
const teethOf = (all) => all.flatMap((s) => s.teeth);

export function compare(before, after) {
  const now = new Map(teethOf(after).map((t) => [t.tooth, t])),
    result = {
      // Sites measured both times: { tooth, side, site, pd: [then, now], al, bop }
      sites: [],
      implants: [],
      // Teeth that can not be compared, and why.
      gone: [],
      // The deepest PD such a tooth had before.
      goneDepth: {},
      returned: [],
      absent: [],
      implanted: [],
      // Sites that only one or neither examination has.
      unmeasured: 0,
      grades: [],
      gradeSkips: [],
      // AL was said in one examination and worked out in the other.
      mixed: teethOf(before)[0].report !== teethOf(after)[0].report,
    };
  for (const a of teethOf(before)) {
    const b = now.get(a.tooth);
    if (a.is_missing || b.is_missing) {
      (a.is_missing && b.is_missing
        ? result.absent
        : a.is_missing
          ? result.returned
          : result.gone
      ).push(a.tooth);
      const known = faces(a).flatMap((x) => x.pd ?? []);
      if (!a.is_missing && known.length)
        result.goneDepth[a.tooth] = Math.max(...known);
      continue;
    }
    if (a.is_implant !== b.is_implant) {
      result.implanted.push(a.tooth);
      continue;
    }
    const target = a.is_implant ? result.implants : result.sites;
    sides.forEach((side, j) =>
      face(a, j).forEach((x, p) => {
        const y = face(b, j)[p];
        if (x.pd === null || y.pd === null) {
          if (!a.is_implant) result.unmeasured++;
          return;
        }
        const al = [loss(a, x), loss(b, y)];
        target.push({
          tooth: a.tooth,
          side,
          site: x.site,
          pd: [x.pd, y.pd],
          al: al.includes(null) ? null : al,
          bop: x.bop === null || y.bop === null ? null : [x.bop, y.bop],
        });
      }),
    );
    if (!a.is_implant)
      for (const kind of kinds) {
        if (a[kind] === null || b[kind] === null) continue;
        const key = kind + "_scale";
        // The same number means something else on another scale.
        if (a[key] !== b[key] || a[key] === null) {
          if (!result.gradeSkips.includes(kind)) result.gradeSkips.push(kind);
        } else if (a[kind] !== b[kind])
          result.grades.push({
            tooth: a.tooth,
            kind,
            scale: a[key],
            grade: [a[kind], b[kind]],
          });
      }
  }
  const { sites: list } = result,
    step = (k) => (s) => (s[k] ? s[k][1] - s[k][0] : 0),
    changed = (k, sign) =>
      list
        .filter((s) => sign * step(k)(s) >= CHANGE)
        .sort((x, y) => sign * (step(k)(y) - step(k)(x))),
    count = (i) =>
      new Set(list.filter((s) => s.pd[i] >= DEEP).map((s) => s.tooth)).size,
    bled = list.filter((s) => s.bop);
  return {
    ...result,
    teeth: new Set(list.map((s) => s.tooth)).size,
    deep: [count(0), count(1)],
    deeper: changed("pd", 1),
    shallower: changed("pd", -1),
    alMore: changed("al", 1),
    alLess: changed("al", -1),
    alCompared: list.filter((s) => s.al).length,
    bop: [0, 1].map((i) => bled.filter((s) => s.bop[i]).length),
    bopCompared: bled.length,
  };
}
export const examText = ({ date, stage }) =>
  (date ?? "日期未記") + "　" + stageText(stage);
const place = (s) =>
  s.tooth +
  " " +
  sideName(sides.indexOf(s.side)) +
  positions[sites.indexOf(s.site)];
const listed = (title, list, k) =>
  list.length
    ? "<h3>" +
      title +
      "（" +
      list.length +
      " 點）</h3><ul>" +
      list
        .map(
          (s) =>
            "<li>" +
            place(s) +
            "　" +
            k.toUpperCase() +
            " <b>" +
            s[k][0] +
            " → " +
            s[k][1] +
            "</b></li>",
        )
        .join("") +
      "</ul>"
    : "";
// The comparison as HTML. exams are the two { date, stage }, checked before.
export function compareHtml(result, exams) {
  const r = result,
    left = [
      r.gone.length &&
        "後一次缺牙：" +
          r.gone
            .map((n) =>
              n in r.goneDepth
                ? n + "（前一次最深 " + r.goneDepth[n] + " mm）"
                : n,
            )
            .join("、"),
      r.returned.length && "只有前一次標缺牙：" + r.returned.join("、"),
      r.absent.length && "兩次都缺牙：" + r.absent.join("、"),
      r.implanted.length && "只有一次標成植體：" + r.implanted.join("、"),
      r.unmeasured && "至少有一次沒量到：" + r.unmeasured + " 點",
    ].filter(Boolean),
    head =
      '<div class="exams"><span>前一次<b>' +
      examText(exams[0]) +
      "</b></span><span>後一次<b>" +
      examText(exams[1]) +
      "</b></span></div>";
  const skipped = left.length
    ? "<h3>沒有拿來比的</h3><p>" + left.join("<br>") + "</p>"
    : "";
  if (!r.sites.length)
    return (
      head +
      '<p class="warn">兩次沒有同時量到的自然牙位點，沒辦法比較。</p>' +
      skipped
    );
  const same = r.sites.length - r.deeper.length - r.shallower.length;
  return (
    head +
    '<div class="summaryBox"><b>PD ≥ ' +
    DEEP +
    " mm：" +
    r.deep[0] +
    " 顆 → " +
    r.deep[1] +
    " 顆</b><br>只算兩次都量到的位點，" +
    r.teeth +
    " 顆牙、" +
    r.sites.length +
    " 點<br>PD 變淺 " +
    CHANGE +
    " mm 以上 " +
    r.shallower.length +
    " 點 · 變深 " +
    r.deeper.length +
    " 點 · 其餘 " +
    same +
    " 點差不到 " +
    CHANGE +
    " mm<br>" +
    (r.alCompared
      ? "AL 增加 " +
        CHANGE +
        " mm 以上 " +
        r.alMore.length +
        " 點 · 減少 " +
        r.alLess.length +
        " 點（可比 " +
        r.alCompared +
        " 點）"
      : "AL 沒有兩次都有的位點") +
    "<br>" +
    (r.bopCompared
      ? "出血 " +
        r.bop[0] +
        " 點 → " +
        r.bop[1] +
        " 點（兩次都記了的 " +
        r.bopCompared +
        " 點）"
      : "出血沒有兩次都記的位點") +
    "</div>" +
    '<p class="auditNote">同一點重量常差 1 mm，所以差 ' +
    CHANGE +
    " mm 以上才算變化。這個界線由 AI 提出，還沒有牙醫確認。" +
    (r.mixed ? "兩次的報法不同，AL 一次是報的、一次是算的，請留意。" : "") +
    "</p>" +
    listed("PD 變深", r.deeper, "pd") +
    listed("PD 變淺", r.shallower, "pd") +
    listed("AL 增加", r.alMore, "al") +
    listed("AL 減少", r.alLess, "al") +
    (r.grades.length
      ? "<h3>分級不同</h3><ul>" +
        r.grades
          .map(
            (g) =>
              "<li>" +
              g.tooth +
              " " +
              labels[g.kind] +
              "　<b>" +
              g.grade.join(" → ") +
              "</b>（" +
              scaleOf(g.kind, g.scale).name +
              "）</li>",
          )
          .join("") +
        "</ul>"
      : "") +
    (r.gradeSkips.length
      ? '<p class="warn">' +
        r.gradeSkips.map((k) => labels[k]).join("、") +
        "兩次用的分級標準不同或沒註明，數字不能直接比，所以沒有列。</p>"
      : "") +
    (r.implants.length
      ? "<h3>植體，不算進上面</h3><ul>" +
        r.implants
          .map(
            (s) =>
              "<li>" + place(s) + "　PD <b>" + s.pd.join(" → ") + "</b></li>",
          )
          .join("") +
        "</ul>"
      : "") +
    skipped
  );
}
// Which of two goes first: the earlier date, or 術前 before 術後 on one day.
// null when neither tells.
export function firstOf(a, b) {
  if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 0 : 1;
  if (a.stage && b.stage && a.stage !== b.stage)
    return a.stage === "before" ? 0 : 1;
  return null;
}
