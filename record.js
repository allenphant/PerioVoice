import { init, fi, route, face, cursor, ungraded } from "./engine.js";
import { sideName, siteName } from "./names.js";
import { odd } from "./limits.js";
import { allows, kinds, labels, scales } from "./scales.js";
export const rows = (all) => all.flatMap((s) => s.teeth);
export function overview(all) {
  const teeth = all.flatMap(route);
  const points = teeth.flatMap((t) => [...face(t, 0), ...face(t, 1)]);
  const checked = points.filter((a) => a.bop != null);
  const measured = points.filter((a) => a.pd != null);
  const positive = checked.filter((a) => a.bop).length;
  return {
    total: points.length,
    done: measured.length,
    checked: checked.length,
    positive,
    odd: teeth
      .flatMap((t) => [face(t, 0), face(t, 1)])
      .reduce((n, side) => n + side.filter((_, p) => odd(side, p)).length, 0),
    deep: measured.filter((a) => a.pd >= 6).length,
    missing: 32 - teeth.length,
  };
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
// The SOP v3.0 file keeps the fields and the 0–3 grades it always had, so it can
// not say "not recorded", name a scale or hold a D.
export const standard = (all) =>
  rows(all).map(
    ({ quadrant, tooth, is_missing, mobility, furcation, measurements }) => ({
      quadrant,
      tooth,
      is_missing,
      mobility: grade03(mobility),
      furcation: grade03(furcation),
      measurements: Object.fromEntries(
        Object.entries(measurements).map(([side, sites]) => [
          side,
          sites.map(({ site, pd, al }) => ({ site, pd, al })),
        ]),
      ),
    }),
  );
const grade03 = (v) => (v === "D" ? 3 : Math.min(v ?? 0, 3));
// What gets lost that way, to say before exporting.
export function standardLoss(all) {
  const teeth = rows(all);
  return kinds.flatMap((kind) => {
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
}
// Rebuild history from the ordered sites, never trust a file-supplied cursor.
// preferred is the scale to go on with when an old file has no grades at all.
export function readRecord(data, wrapped = [], preferred = {}) {
  ensure(
    Array.isArray(data) && data.length === 32,
    "請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。",
  );
  const scale = Object.fromEntries(
    kinds.map((kind) => [kind, fileScale(data, kind, preferred[kind])]),
  );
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
      for (const kind of kinds) {
        const key = kind + "_scale",
          old = !(key in r),
          applies = !t.is_missing && (kind === "mobility" || fi(t));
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
      for (const [key, sites] of Object.entries(t.measurements)) {
        const values = r.measurements?.[key];
        ensure(
          Array.isArray(values) && values.length === 3,
          msg + " 的位點數量有誤。",
        );
        for (const site of sites) {
          const a = values.find((x) => x?.site === site.site);
          ensure(
            a &&
              ((a.pd === null && a.al === null) ||
                (valid(a.pd, 19) && valid(a.al, 19))) &&
              (a.bop == null || typeof a.bop === "boolean"),
            msg + " 的位點或數值有誤。",
          );
          ensure(
            !t.is_missing || (a.pd === null && a.bop == null),
            msg + " 同時有缺牙與檢查資料。",
          );
          Object.assign(site, { pd: a.pd, al: a.al, bop: a.bop ?? null });
        }
      }
    }
    const teeth = route(s);
    let gap = false;
    for (const j of [0, 1])
      for (const t of j ? [...teeth].reverse() : teeth)
        face(t, j).forEach((a, p) => {
          if (a.pd === null) {
            gap = true;
            return;
          }
          ensure(
            !gap,
            "Q" + q + " 位點順序不連續，請確認是否符合本工具的報數順序。",
          );
          s.h.push({ n: t.tooth, j, p });
        });
    const length = s.h.length;
    s.phase = !length
      ? 0
      : length === teeth.length * 6
        ? 3
        : length > teeth.length * 3 ||
            (length === teeth.length * 3 && wrapped[q - 1] === true)
          ? 2
          : 1;
    return s;
  });
}
export function audit(all) {
  const a = overview(all);
  const pending = a.total - a.done;
  return `<div class="summaryBox"><b>${a.done} / ${a.total} 位點</b> · 缺牙 ${a.missing} 顆<br>PD ≥ 6 mm 共 ${a.deep} 點<br>BOP 陽性 ${a.positive} / 已檢 ${a.checked} 點 · 未記 ${a.total - a.checked} 點${a.odd ? `<br><span class="warn">數值少見，請再確認 ${a.odd} 點</span>` : ""}</div>
 <div class="checkRows">${all
   .map((s) => {
     const total = route(s).length * 6,
       c = cursor(s);
     const next = !total
       ? "全缺牙"
       : !c
         ? "完成"
         : c.wait
           ? "待繞回"
           : c.t.tooth + " " + sideName(c.j) + siteName(c.j, c.p);
     return `<button data-jump="${s.q}"><b>Q${s.q}</b><span>${s.h.length} / ${total}</span><span>${next}</span></button>`;
   })
   .join(
     "",
   )}</div><p class="auditNote">${pending ? "還有 " + pending + " 個位點未量測，匯出時以 null 保留。" : "已無待測位點。"} 未記 BOP 不算陰性。${kinds
   .map((kind) => {
     const n = all.flatMap((s) => ungraded(s, kind)).length;
     return n ? labels[kind] + "還有 " + n + " 顆未記，匯出為 null。" : "";
   })
   .join("")}</p>`;
}
