import {
  cursor,
  entrances,
  face,
  faces,
  fi,
  init,
  legs,
  loss,
  resume,
  route,
  shownFace,
  sides,
  ungraded,
} from "./chart.js";
import { sideName, siteName } from "./names.js";
import { odd } from "./limits.js";
import { allows, kinds, labels, scales } from "./scales.js";
export const rows = (all) => all.flatMap((s) => s.teeth);
export function overview(all) {
  const teeth = all.flatMap(route);
  const points = teeth.flatMap(faces);
  const checked = points.filter((a) => a.bop != null);
  const measured = points.filter((a) => a.pd != null);
  const positive = checked.filter((a) => a.bop).length;
  return {
    total: points.length,
    done: measured.length,
    checked: checked.length,
    positive,
    odd: teeth
      .flatMap((t) => [shownFace(t, 0), shownFace(t, 1)])
      .reduce((n, side) => n + side.filter((_, p) => odd(side, p)).length, 0),
    deep: measured.filter((a) => a.pd >= 6).length,
    missing: 32 - teeth.length,
  };
}
// Teeth with a pocket of at least this many mm, which is what 健保 counts.
export const DEEP = 5;
// partial are teeth that are not deep so far but have sites left to measure.
export function deepTeeth(all) {
  const present = rows(all).filter((t) => !t.is_missing),
    natural = (t) => !t.is_implant,
    numbers = (list) => list.map((t) => t.tooth),
    deep = present.filter((t) => faces(t).some((a) => a.pd >= DEEP));
  return {
    teeth: numbers(deep.filter(natural)),
    implants: numbers(deep.filter((t) => t.is_implant)),
    partial: numbers(
      present.filter(
        (t) =>
          natural(t) &&
          !deep.includes(t) &&
          faces(t).some((a) => a.pd === null),
      ),
    ),
  };
}
export function deepText(all) {
  const { teeth, implants, partial } = deepTeeth(all),
    list = (a) => (a.length ? "（" + a.join("、") + "）" : "");
  return (
    "PD ≥ " +
    DEEP +
    " mm 共 " +
    teeth.length +
    " 顆牙" +
    list(teeth) +
    (implants.length ? "，另有植體 " + implants.join("、") : "") +
    (partial.length ? "。還有 " + partial.length + " 顆沒量完" : "")
  );
}

function ensure(ok, message) {
  if (!ok) throw Error(message);
}
function valid(n, max) {
  return Number.isInteger(n) && n >= 0 && n <= max;
}
// The scale a file's grades were recorded on. An old file that has grades but no
// stated scale gets null, so nobody mistakes one scale for another.
function fileScale(data, kind, preferred) {
  const key = kind + "_scale",
    first = data[0]?.[key];
  ensure(
    data.every((t) => t?.[key] === first),
    labels[kind] + "混用了不同的分級標準。",
  );
  if (first === undefined)
    return data.some((t) => t?.[kind]) ? null : preferred;
  ensure(
    first === null || Object.hasOwn(scales[kind], first),
    labels[kind] + "的分級標準無法辨識。",
  );
  return first;
}
// A calculated AL is written like one that was said. The second number of an
// implant stays where it always was.
// The SOP v3.0 file keeps the fields and the 0–3 grades it always had, so it can
// not say "not recorded", name a scale or hold a D.
export const standard = (all) =>
  rows(all).map((t) => ({
    quadrant: t.quadrant,
    tooth: t.tooth,
    is_missing: t.is_missing,
    mobility: grade03(t.mobility),
    furcation: grade03(t.furcation),
    measurements: Object.fromEntries(
      Object.entries(t.measurements).map(([side, sites]) => [
        side,
        sites.map((a) => ({
          site: a.site,
          pd: a.pd,
          al: t.report === "pd" ? loss(t, a) : a.al,
        })),
      ]),
    ),
  }));
const grade03 = (v) => (v === "D" ? 3 : Math.min(v ?? 0, 3));
// What gets lost that way, to say before exporting.
export function standardLoss(all) {
  const teeth = rows(all),
    implants = teeth.filter((t) => t.is_implant),
    noLoss = teeth
      .filter((t) => t.report === "pd")
      .flatMap((t) =>
        faces(t).filter((a) => a.pd !== null && loss(t, a) === null),
      );
  const other = [
    implants.length &&
      implants.map((t) => t.tooth).join("、") +
        " 是植體，標準版沒有這個欄位，看起來會像自然牙。",
    noLoss.length &&
      "有 " + noLoss.length + " 點沒有 AL，因為沒報牙齦邊緣，標準版會留空。",
  ].filter(Boolean);
  const grades = kinds.flatMap((kind) => {
    const blank = all.flatMap((s) => ungraded(s, kind)).length,
      over = teeth.filter((t) => t[kind] === "D" || t[kind] > 3);
    return [
      blank && labels[kind] + "還有 " + blank + " 顆未記，標準版會照舊寫成 0。",
      over.length &&
        over.map((t) => t.tooth).join("、") +
          " 的" +
          labels[kind] +
          "是 " +
          over[0][kind] +
          "，標準版只有 0 到 3，會寫成 3。",
    ].filter(Boolean);
  });
  return [...grades, ...other];
}
// Which numbers a file's teeth hold. Files from before this was stored only knew
// pairs, except that a chart of PD alone leaves AL blank where it is unknown.
function fileReport(data) {
  const first = data[0]?.report;
  ensure(
    data.every((t) => t?.report === first),
    "檔案混用了不同的報法。",
  );
  ensure(
    first === undefined || first === "pair" || first === "pd",
    "檔案的報法無法辨識。",
  );
  return (
    first ??
    (data.some((t) =>
      Object.values(t?.measurements ?? {})
        .flat()
        .some((a) => a?.pd != null && a.al === null),
    )
      ? "pd"
      : "pair")
  );
}
const maybe = (v, ...options) => v == null || options.includes(v);
// Read one site. Returns null when its values make no sense together.
function readSite(a, report, named) {
  if (!a) return null;
  let { pd, al, margin_mm = null, cej = null, bop = null, pus = null } = a;
  const known = pd !== null;
  if (known && !valid(pd, 19)) return null;
  if (!maybe(bop, true, false) || !maybe(pus, true, false)) return null;
  if (report === "pair") {
    if (known ? !valid(al, 19) : al !== null) return null;
    if (margin_mm !== null || cej !== null) return null;
  } else {
    // Older or standard files give the calculated AL instead of the margin.
    if (!named && known && al !== null) [margin_mm, al] = [al - pd, null];
    if (al !== null || !maybe(cej, "hidden")) return null;
    if (
      margin_mm !== null &&
      (!known || !Number.isInteger(margin_mm) || pd + margin_mm < 0)
    )
      return null;
  }
  return { pd, al, margin_mm, cej, bop, pus };
}
// Rebuild history from the ordered sites, never trust a file-supplied cursor.
// preferred is the scale to go on with when an old file has no grades at all.
// places tells which part of the route each quadrant was in.
export function readRecord(data, places = [], preferred = {}) {
  ensure(
    Array.isArray(data) && data.length === 32,
    "請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。",
  );
  const scale = Object.fromEntries(
    kinds.map((kind) => [kind, fileScale(data, kind, preferred[kind])]),
  );
  const report = fileReport(data),
    named = data[0].report !== undefined;
  const byId = new Map(data.map((t) => [t?.tooth, t]));
  return [1, 2, 3, 4].map((q) => {
    const s = init(q);
    for (const t of s.teeth) {
      const r = byId.get(t.tooth),
        msg = t.tooth + " 號牙";
      ensure(
        r && r.quadrant === q && typeof r.is_missing === "boolean",
        msg + " 的編號或缺牙狀態有誤。",
      );
      t.is_missing = r.is_missing;
      t.is_implant = r.is_implant ?? false;
      t.report = report;
      ensure(
        typeof t.is_implant === "boolean" && !(t.is_implant && t.is_missing),
        msg + " 的植體狀態有誤。",
      );
      for (const kind of kinds) {
        const key = kind + "_scale",
          old = !(key in r),
          applies =
            !t.is_missing && (kind === "mobility" || (fi(t) && !t.is_implant));
        let grade = r[kind],
          unsure = !old && !!r.unsure?.includes?.(kind);
        ensure(
          grade === null ? !old : allows(kind, scale[kind], grade),
          msg + " 的分級不適用。",
        );
        // Old files wrote 0 whether or not anyone had looked at the tooth.
        if (old && grade === 0) {
          grade = null;
          unsure = true;
        }
        ensure(
          applies || grade === null,
          msg + (t.is_missing ? " 同時有缺牙與檢查資料。" : " 的分級不適用。"),
        );
        t[kind] = grade;
        if (scale[kind] !== undefined) t[key] = scale[kind];
        if (unsure && applies && grade === null) (t.unsure ??= []).push(kind);
      }
      if (r.furcation_sites) {
        const list = Object.entries(r.furcation_sites);
        ensure(
          list.length &&
            list.every(
              ([where, grade]) =>
                entrances(t).includes(where) &&
                allows("furcation", scale.furcation, grade),
            ) &&
            Math.max(...list.map(([, grade]) => grade)) === t.furcation,
          msg + " 的根叉位置有誤。",
        );
        t.furcation_sites = { ...r.furcation_sites };
      }
      if (r.skipped) {
        ensure(
          !t.is_missing &&
            Array.isArray(r.skipped) &&
            r.skipped.length &&
            r.skipped.every((k) => sides.includes(k)),
          msg + " 的留白記號有誤。",
        );
        t.skipped = sides.filter((k) => r.skipped.includes(k));
      }
      for (const [key, sites] of Object.entries(t.measurements)) {
        const values = r.measurements?.[key];
        ensure(
          Array.isArray(values) && values.length === 3,
          msg + " 的位點數量有誤。",
        );
        for (const site of sites) {
          const a = readSite(
            values.find((x) => x?.site === site.site),
            report,
            named,
          );
          ensure(a, msg + " 的位點或數值有誤。");
          ensure(
            !t.is_missing || Object.values(a).every((v) => v === null),
            msg + " 同時有缺牙與檢查資料。",
          );
          Object.assign(site, a);
        }
      }
    }
    // Before places were kept, true meant that 繞回 had been said.
    const place = places[q - 1];
    return resume(
      s,
      place === true
        ? { leg: 1 }
        : place && typeof place === "object"
          ? place
          : null,
    );
  });
}
// How far each quadrant is, whichever route is used.
function quadrantRows(all) {
  return [1, 2, 3, 4].map((q) => {
    const s = all.length === 4 ? all[q - 1] : all[0],
      teeth = route(s).filter((t) => t.quadrant === q),
      sites = teeth.flatMap(faces),
      done = sites.filter((a) => a.pd !== null).length,
      c = cursor(s),
      gaps = legs(s)
        .slice(0, s.leg + 1)
        .flatMap((leg) => leg.faces)
        .filter((f) => c?.gaps.some((g) => g.t === f.t && g.j === f.j));
    const next = !sites.length
      ? "全缺牙"
      : done === sites.length
        ? "完成"
        : !c
          ? "其餘留白"
          : c.wait
            ? gaps.length
              ? "漏 " + gaps[0].t.tooth + " " + sideName(gaps[0].j)
              : "待繞回"
            : c.t.quadrant === q
              ? c.t.tooth + " " + sideName(c.j) + siteName(c.j, c.p)
              : "還沒報完";
    return { q, total: sites.length, done, next };
  });
}
export function audit(all) {
  const a = overview(all);
  const pending = a.total - a.done;
  return `<div class="summaryBox"><b>${a.done} / ${a.total} 位點</b> · 缺牙 ${a.missing} 顆<br>PD ≥ 6 mm 共 ${a.deep} 點<br>${deepText(all)}<br>BOP 陽性 ${a.positive} / 已檢 ${a.checked} 點 · 未記 ${a.total - a.checked} 點${a.odd ? `<br><span class="warn">數值少見，請再確認 ${a.odd} 點</span>` : ""}</div>
 <div class="checkRows">${quadrantRows(all)
   .map(
     ({ q, total, done, next }) =>
       `<button data-jump="${q}"><b>Q${q}</b><span>${done} / ${total}</span><span>${next}</span></button>`,
   )
   .join(
     "",
   )}</div><p class="auditNote">${pending ? "還有 " + pending + " 個位點未量測，匯出時以 null 保留。" : "已無待測位點。"} 未記 BOP 不算陰性。${kinds
   .map((kind) => {
     const n = all.flatMap((s) => ungraded(s, kind)).length;
     return n ? labels[kind] + "還有 " + n + " 顆未記，不算正常。" : "";
   })
   .join("")}</p>`;
}
