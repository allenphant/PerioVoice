import { sideName, siteName, sitesAcross } from "./names.js";
import { marks as gradeMarks } from "./scales.js";
const upper = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const lower = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
const ink = (v, low, high) =>
  v == null
    ? "#a9c4d4"
    : v >= high
      ? "#ff855f"
      : v >= low
        ? "#ffce65"
        : "#48e8cb";
// Frontal projection in FDI order. The root tract is schematic, not radiographic data.
function tooth(t, active, metric, style, mask, low, high, signed) {
  const n = t.tooth,
    i = n % 10,
    up = n < 30,
    mirror = n < 20 || n > 40;
  const molar = i >= 6,
    split = i === 4 && up;
  const width = [0, up ? 18 : 14, 15, 17, 17, 17, 21, 20, 19][i];
  const length = [0, 55, 56, 67, 54, 55, 56, 52, 46][i];
  const roots = molar
    ? up
      ? [
          [0, -2, 1, 11],
          [-7, -15, 0.93, 8],
          [7, 15, 0.85, 7],
        ]
      : [
          [-7, -14, 0.98, 9],
          [7, 14, 0.92, 8],
        ]
    : split
      ? [
          [-3, -8, 1, 9],
          [3, 8, 0.89, 8],
        ]
      : [[0, 3, 1, 12]];
  const end = molar
    ? "Q-19 32 -15 31 Q-7 26 -2 30 Q2 32 6 29 Q12 26 16 30 Q20 31 20 24"
    : i === 3
      ? "Q-6 34 0 37 Q5 36 20 24"
      : i < 3
        ? "Q-20 33 -15 34 Q0 36 15 34 Q20 33 20 24"
        : "Q-15 33 -9 31 Q-1 27 6 32 Q15 36 20 24";
  const crown =
    "M-14 0 C-16 7 -22 14 -20 24 " + end + " C22 14 16 7 14 0 Q0 -5 -14 0Z";
  const signs = t.is_missing ? "×" : signed ? gradeMarks(t).join("/") : "";
  let content = "";
  if (style === "layers" && mask.bone)
    content +=
      '<path fill="#dec496" opacity=".25" d="M-24 -65H24V-14Q0 -9 -24 -14Z"/>';
  if (style !== "layers" || mask.roots) {
    for (const [origin, tip, ratio, r] of roots) {
      const y = -length * ratio,
        drift = tip < 0 ? 4 : 1;
      const outline = `M${origin - r} 1 C${origin - r} -20 ${tip - r * 0.42} ${y + 13} ${tip + drift - 1.6} ${y + 1.3} Q${tip + drift} ${y - 2} ${tip + drift + 1.6} ${y + 1.3} C${tip + r * 0.68} ${y + 17} ${origin + r} -20 ${origin + r} 1Z`;
      content +=
        '<path class="radix" d="' +
        outline +
        '"/><path class="canal" d="M' +
        origin +
        " 5 Q" +
        tip +
        " -29 " +
        (tip + drift) +
        " " +
        (y + 7) +
        '"/>';
    }
  }
  if (style !== "layers" || mask.crowns)
    content +=
      '<path class="enamel" d="' +
      crown +
      '"/><path class="pulp" d="M-8 16Q0 8 8 16L6 -4H-6Z"/>';
  if (style === "layers" && mask.gums)
    content +=
      '<path fill="#f399a9" opacity=".45" d="M-24 -15H24V9Q0 -3 -24 9Z"/>';
  const data = [...t.measurements.buccal, ...t.measurements.lingual];
  let marks = "";
  if (!t.is_missing && (style !== "layers" || mask.findings))
    data.forEach((a, k) => {
      if (a[metric] == null && !a.bop) return;
      const x = (k < 3 ? k - 1 : 4 - k) * 12;
      marks +=
        '<circle cx="' +
        x +
        '" cy="' +
        (k < 3 ? 17 : 4) +
        '" r="4.4" fill="' +
        ink(a[metric], low, high) +
        '" stroke="' +
        (a.bop ? "#ff435d" : "#0c2233") +
        '" stroke-width="' +
        (a.bop ? 3 : 1) +
        '"/>';
    });
  return `<svg aria-hidden="true" viewBox="-25 -72 50 114" class="toothPic ${active ? "hot" : ""} ${t.is_missing ? "absent" : ""}" style="transform:scaleY(${up ? 1 : -1})"><g transform="scale(${((mirror ? -1 : 1) * width) / 20} 1)">${content}${marks}</g>${signs ? '<text y="-14" transform="scale(1 ' + (up ? 1 : -1) + ')" text-anchor="middle" font-size="' + (t.is_missing ? 35 : 13) + '" fill="#ffc6a5">' + signs + "</text>" : ""}</svg>`;
}
// Grades sit beside the number as text of their own. Inside the drawing they
// shrink with it, to under 6px on a phone.
const signs = (t) =>
  t.is_missing || !gradeMarks(t).length
    ? ""
    : '<em class="toothSigns">' + gradeMarks(t).join("<br>") + "</em>";
export function panorama(container, select) {
  container.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fdi]");
    if (b) select(+b.dataset.fdi);
  });
  return function paint(
    all,
    q,
    current,
    anchor,
    metric,
    style,
    mask,
    fallback,
    low = 4,
    high = 6,
  ) {
    const lookup = (n) => all[Math.floor(n / 10) - 1].teeth[(n % 10) - 1];
    const n =
      anchor?.n ?? current?.t.tooth ?? all[q - 1].h.at(-1)?.n ?? q * 10 + 1;
    const j = anchor?.j ?? current?.j ?? all[q - 1].h.at(-1)?.j ?? 0;
    const chosen = lookup(n);
    const key = style === "dots" ? "dots" : style;
    container.dataset.kind = key;
    function row(list) {
      return (
        '<div class="panRow">' +
        list
          .map(
            (m) =>
              `<button class="panTooth ${n === m ? "picked" : ""}" data-fdi="${m}" aria-label="${m} 號牙${lookup(m).is_missing ? "，缺牙" : ""}">${tooth(lookup(m), n === m, metric, style, mask, low, high)}<span>${m}</span>${signs(lookup(m))}</button>`,
          )
          .join("") +
        "</div>"
      );
    }
    const own = Math.floor(n / 10);
    const focus = [chosen.measurements.buccal, chosen.measurements.lingual]
      .map(
        (arr, k) =>
          '<div class="siteRow ' +
          (j === k ? "onSide" : "") +
          '"><b>' +
          sideName(k)[0] +
          "</b>" +
          sitesAcross(own, k)
            .map((p) => [arr[p], p])
            .map(
              ([a, p]) =>
                `<span class="${a.bop ? "bleeding" : ""} ${current && !current.wait && current.t.tooth === n && current.j === k && current.p === p ? "nextSite" : ""}" style="color:${ink(a[metric], low, high)}">${a.pd == null ? "–" : a.pd + " / " + (a.al ?? "–")}</span>`,
            )
            .join("") +
          "</div>",
      )
      .join("");
    container.innerHTML = `<div class="panHeader"><b>全口展開</b><span>${fallback ? "2D 備用視圖 · " : ""}患者右 → 左　·　解剖示意</span></div><div class="panMouth">${row(upper)}${row(lower)}</div><div id="magnify"><button class="zoomTooth" data-fdi="${n}" aria-label="放大牙位 ${n}">${tooth(chosen, true, metric, style, mask, low, high, true)}</button><div class="readings"><div><b>${n} 號牙　${sideName(j)}</b><small>${chosen.is_missing ? "缺牙" : "PD / AL · mm"}</small></div><div class="siteRow"><i></i>${sitesAcross(
      own,
      0,
    )
      .map((p) => "<small>" + siteName(0, p) + "</small>")
      .join("")}</div>${focus}</div></div>`;
  };
}
