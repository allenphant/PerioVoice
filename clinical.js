import { sideName, siteName, sitesAcross, teethAcross } from "./names.js";
import { odd } from "./limits.js";
import { marks as gradeMarks } from "./scales.js";
// Chart order follows the patient's right-to-left arch, independent of dictation order.
export function clinical(host, select, refresh) {
  let side = 0,
    last = "",
    collapsed = false,
    low = 4,
    high = 6;
  host.innerHTML = `<div class="cTop"><strong id="cName"></strong>
 <div class="cSides"><button></button><button></button></div>
 <div class="sp"></div><button id="cFold">收合</button></div>
 <div id="cBody"><div class="cFrame"><div class="cLabels"><b>FDI</b><b>BOP</b><b>PD</b><b>AL</b><small></small></div><div class="cScroll"><div class="cRow"></div></div></div>
 <div class="cLegend"><span>PD</span><label>橘 ≥ <select aria-label="PD 橘色門檻"></select></label><label>紅 ≥ <select aria-label="PD 紅色門檻"></select></label><span>mm</span><span class="cBlue">━ AL</span><span><em>●</em> 出血 · − 無 · ○ 未記</span></div></div>`;
  const get = (s) => host.querySelector(s),
    scroll = get(".cScroll"),
    strip = get(".cRow"),
    fold = get("#cFold");
  const sides = [...host.querySelectorAll(".cSides button")];
  const [orange, red] = host.querySelectorAll("select");
  let state;
  function limits() {
    for (const [el, min, max, value] of [
      [orange, 1, high - 1, low],
      [red, low + 1, 19, high],
    ]) {
      el.innerHTML = Array.from(
        { length: max - min + 1 },
        (_, i) => "<option>" + (min + i) + "</option>",
      ).join("");
      el.value = value;
    }
  }
  limits();
  orange.onchange = red.onchange = () => {
    low = +orange.value;
    high = +red.value;
    limits();
    refresh(low, high);
  };
  sides.forEach(
    (b, i) =>
      (b.onclick = () => {
        side = i;
        collapsed = false;
        paint(true);
      }),
  );
  fold.onclick = () => {
    collapsed = !collapsed;
    paint(true);
  };
  strip.onclick = (e) => {
    const btn = e.target.closest("[data-tooth]");
    if (btn) select(+btn.dataset.tooth);
  };
  function paint(follow) {
    const { s, n, current, draft } = state;
    const teeth = teethAcross(s),
      order = sitesAcross(s.q, side);
    get("#cName").textContent = "Q" + s.q + " 判讀" + (draft ? " · 草稿" : "");
    sides.forEach((b, i) => {
      b.textContent = sideName(i);
      b.setAttribute("aria-pressed", i === side);
    });
    fold.textContent = collapsed ? "展開" : "收合";
    fold.setAttribute("aria-expanded", !collapsed);
    get("#cBody").hidden = collapsed;
    if (collapsed) return;
    const groups = teeth.map((t) => {
      const a = side ? t.measurements.lingual : t.measurements.buccal;
      return order.map((p) => a[p]);
    });
    const max = groups.flat().some((a) => a.al > 10) ? 20 : 10;
    get(".cLabels small").innerHTML = "0<br>" + max;
    const before = scroll.scrollLeft;
    let path = "",
      dots = "",
      pen = false;
    strip.innerHTML =
      teeth
        .map((t, i) => {
          const vals = groups[i];
          const row = (kind) =>
            '<span class="cValues">' +
            vals
              .map((a, p) => {
                const v = a[kind],
                  bop = kind === "bop";
                const next =
                  current &&
                  !current.wait &&
                  current.t.tooth === t.tooth &&
                  current.j === side &&
                  current.p === order[p];
                const color = bop
                  ? v
                    ? "positive"
                    : ""
                  : kind === "al"
                    ? "cBlue"
                    : v >= high
                      ? "critical"
                      : v >= low
                        ? "elevated"
                        : "";
                const label = bop
                  ? v
                    ? "出血"
                    : v === false
                      ? "未出血"
                      : "未記錄"
                  : v == null
                    ? "未測"
                    : v + " mm";
                const doubt = bop
                  ? ""
                  : odd(
                      side ? t.measurements.lingual : t.measurements.buccal,
                      order[p],
                    );
                return `<i title="${t.tooth} ${sideName(side)}${siteName(side, order[p])} ${kind.toUpperCase()} ${label}${doubt && "，請再確認：" + doubt}" class="${color} ${next ? "cNext" : ""} ${v == null ? "cBlank" : ""} ${doubt && "odd"}">${bop ? (v ? "●" : v === false ? "−" : "○") : (v ?? "–")}</i>`;
              })
              .join("") +
            "</span>";
          vals.forEach((a, p) => {
            if (t.is_missing || a.al == null) {
              pen = false;
              return;
            }
            const x = (3 * i + p) * 24 + 12,
              y = 4 + (32 * a.al) / max;
            path += (pen ? "L" : "M") + x + " " + y;
            pen = true;
            dots += '<circle cx="' + x + '" cy="' + y + '" r="2.6"/>';
          });
          const notes = gradeMarks(t).join(" ");
          return `<button class="cTooth ${t.tooth === n ? "cActive" : ""} ${t.is_missing ? "cAbsent" : ""}" data-tooth="${t.tooth}"><strong>${t.tooth} <small>${notes}</small></strong>${t.is_missing ? "<span>缺牙</span>" : row("bop") + row("pd") + row("al")}</button>`;
        })
        .join("") +
      `<svg role="img" aria-label="AL 折線，向下增加，0 至 ${max} mm" viewBox="0 0 576 40" preserveAspectRatio="none"><path d="M0 4H576 M0 20H576 M0 36H576" stroke="#d6e6f2" stroke-dasharray="3 3"/><path d="${path}" stroke="#2576d1" stroke-width="1.8" fill="none"/><g fill="#2576d1">${dots}</g></svg>`;
    const active = strip.querySelector(".cActive");
    scroll.scrollLeft =
      follow && active
        ? active.offsetLeft + (active.offsetWidth - scroll.clientWidth) / 2
        : before;
  }
  return (s, n, j, current, draft) => {
    const key = n + "/" + j + "/" + (draft ? s.h.length : "");
    const follow = key !== last || !scroll.clientWidth;
    if (follow) side = j;
    last = key;
    state = { s, n, current, draft };
    paint(follow);
  };
}
