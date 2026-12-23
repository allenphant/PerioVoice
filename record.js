import { init, fi, route, face, cursor } from "./engine.js";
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
// Rebuild history from the ordered sites, never trust a file-supplied cursor.
export function readRecord(data, wrapped = []) {
  ensure(
    Array.isArray(data) && data.length === 32,
    "請選擇包含 32 個 FDI 牙位的 PerioVoice JSON。",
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
      ensure(
        valid(r.mobility, 3) &&
          valid(r.furcation, 3) &&
          (fi(t) || !r.furcation),
        msg + " 的分級不適用。",
      );
      t.is_missing = r.is_missing;
      t.mobility = r.mobility;
      t.furcation = r.furcation;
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
            !t.is_missing ||
              (!t.mobility && !t.furcation && a.pd === null && a.bop == null),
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
  return `<div class="summaryBox"><b>${a.done} / ${a.total} 位點</b> · 缺牙 ${a.missing} 顆<br>PD ≥ 6 mm 共 ${a.deep} 點<br>BOP 陽性 ${a.positive} / 已檢 ${a.checked} 點 · 未記 ${a.total - a.checked} 點</div>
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
           : c.t.tooth +
             " " +
             (c.j ? "內側" : "外側") +
             ["近心", "正中", "遠心"][c.j ? 2 - c.p : c.p];
     return `<button data-jump="${s.q}"><b>Q${s.q}</b><span>${s.h.length} / ${total}</span><span>${next}</span></button>`;
   })
   .join(
     "",
   )}</div><p class="auditNote">${pending ? "還有 " + pending + " 個位點未量測，匯出時以 null 保留。" : "已無待測位點。"} 未記 BOP 不算陰性。</p>`;
}
