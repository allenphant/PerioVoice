import { init, face, quadrants } from "./chart.js";
import { sideName, siteName, sitesAcross } from "./names.js";
import { section } from "./patient-section.js";
import { patientModel } from "./patient-model.js";
const $ = (id) => document.getElementById(id);
export function example() {
  const all = [1, 2, 3, 4].map(init);
  for (const [n, pairs] of [
    [
      16,
      [
        [4, 5],
        [6, 9, true],
        [5, 7],
        [3, 4],
        [4, 5],
        [3, 4],
      ],
    ],
    [
      15,
      [
        [3, 3],
        [2, 2],
        [3, 4],
        [3, 3],
        [2, 3],
        [3, 3],
      ],
    ],
    [
      46,
      [
        [5, 6],
        [4, 5],
        [6, 7, true],
        [3, 3],
        [3, 4],
        [3, 4],
      ],
    ],
  ]) {
    const t = all[Math.floor(n / 10) - 1].teeth[(n % 10) - 1];
    pairs.forEach(([pd, al, bop = false], i) =>
      Object.assign(face(t, +(i >= 3))[i % 3], { pd, al, bop }),
    );
  }
  return all;
}
export function present(all, arch, demo = false) {
  const teeth = quadrants(all)
    .flatMap((s) => s.teeth)
    .filter((t) => !t.is_missing);
  const measured = teeth.filter((t) =>
    Object.values(t.measurements)
      .flat()
      .some((a) => a.pd != null && a.al != null),
  );
  if (!measured.length) return;
  const dialog = $("patient");
  let selected,
    j,
    p,
    transparent = false,
    model,
    animation;
  const total = measured.reduce(
    (count, t) =>
      count +
      Object.values(t.measurements)
        .flat()
        .filter((a) => a.pd != null).length,
    0,
  );
  dialog.innerHTML = `<div class="phead"><div><small>${demo ? "模擬案例 · 不寫入紀錄" : "已確認紀錄 · 唯讀"}</small><h2>牙周檢查說明</h2></div><div class="sp"></div><button id="returnChart">返回紀錄</button></div>
 <div class="patientBody">
 <div class="patientImage">
 <div class="pModes"><button id="natural">立體牙齦</button><button id="cut">探診剖面</button></div>
 <div id="pScene"></div><div id="pSlice" hidden></div>
 <div class="pTools"><button id="transparent">透視牙根</button><button id="straight">回正</button><button id="playProbe" hidden>▶ 播放探診</button><small id="gesture">拖曳旋轉 · 雙指縮放</small></div>
 </div>
 <div class="patientDetails">
 <div class="pPick"><select aria-label="展示牙位" id="pTooth">${measured.map((t) => '<option value="' + t.tooth + '">' + t.tooth + " 號牙</option>").join("")}</select><small>${demo ? "範例" : "已測"} ${total} 個位點</small></div>
 <div id="pSites"></div>
 <div id="pReading"></div>
 </div></div>
 <div class="pEnd">依量測值繪製的衛教示意，牙冠朝上。牙齦形狀和鄰牙僅供定位，無法據此判斷骨缺損。未測位點以「–」標示。</div>`;
  dialog.showModal();
  $("returnChart").onclick = () => dialog.close();
  dialog.onclose = () => {
    animation?.cancel();
    model?.dispose();
    dialog.replaceChildren();
  };
  try {
    if (arch.toothShape) model = patientModel($("pScene"), arch);
  } catch {}
  let slice = !model;
  $("natural").disabled = !model;
  function show() {
    animation?.cancel();
    $("natural").setAttribute("aria-pressed", !slice);
    $("cut").setAttribute("aria-pressed", slice);
    $("pScene").hidden = $("transparent").hidden = $("straight").hidden = slice;
    $("pSlice").hidden = $("playProbe").hidden = !slice;
    $("gesture").textContent = slice
      ? "探針由牙齦緣到探診底"
      : "拖曳旋轉 · 雙指縮放";
    if (slice) $("pSlice").innerHTML = section(face(selected, j)[p]);
    else model.set(selected, j, p, transparent);
  }
  $("playProbe").onclick = () => {
    animation?.cancel();
    const probe = $("probeMove");
    if (probe)
      animation = probe.animate(
        [
          { transform: "translateY(-" + probe.dataset.distance + "px)" },
          { transform: "translateY(0)" },
        ],
        { duration: 2000, easing: "ease-in-out", fill: "forwards" },
      );
  };
  $("natural").onclick = () => {
    slice = false;
    show();
  };
  $("cut").onclick = () => {
    slice = true;
    show();
  };
  $("transparent").onclick = () => {
    transparent = !transparent;
    $("transparent").textContent = transparent ? "顯示牙齦" : "透視牙根";
    show();
  };
  $("straight").onclick = () => model.reset();
  function update() {
    const a = face(selected, j)[p],
      d = a.al - a.pd,
      { quadrant } = selected;
    $("pSites").innerHTML =
      "<div><small>PD / AL</small>" +
      sitesAcross(quadrant, 0)
        .map((ix) => "<small>" + siteName(0, ix) + "</small>")
        .join("") +
      "</div>" +
      [0, 1]
        .map(
          (k) =>
            "<div><b>" +
            sideName(k) +
            "</b>" +
            sitesAcross(quadrant, k)
              .map((ix) => {
                const v = face(selected, k)[ix];
                return (
                  '<button data-pick="' +
                  k +
                  ix +
                  '" aria-pressed="' +
                  (k === j && p === ix) +
                  '" ' +
                  (v.pd == null || v.al == null ? "disabled" : "") +
                  ">" +
                  (v.pd == null ? "–" : v.pd + " / " + (v.al ?? "–")) +
                  "</button>"
                );
              })
              .join("") +
            "</div>",
        )
        .join("");
    $("pSites")
      .querySelectorAll("button")
      .forEach(
        (b) =>
          (b.onclick = () => {
            [j, p] = [...b.dataset.pick].map(Number);
            update();
          }),
      );
    $("pReading").innerHTML =
      `<h3>${selected.tooth} 號牙 · ${sideName(j)}${siteName(j, p)}</h3>
 <div><span>探診深度 PD</span><strong>${a.pd} mm</strong></div>
 <div><span>附連喪失 AL</span><strong>${a.al} mm</strong></div>
 <div><span>探診出血</span><strong>${a.bop == null ? "未記錄" : a.bop ? "有" : "無"}</strong></div>
 <p>從牙齦邊緣到探診底的距離為 ${a.pd} mm。以牙冠和牙根的交界（CEJ）為基準，${d === 0 ? "估計齦緣與交界齊平。" : "估計齦緣朝牙" + (d > 0 ? "根" : "冠") + "方向 " + Math.abs(d) + " mm。"}</p>`;
    show();
  }
  $("pTooth").onchange = () => {
    selected = measured.find((t) => t.tooth === +$("pTooth").value);
    const entries = [...face(selected, 0), ...face(selected, 1)];
    const idx = entries.reduce(
      (best, a, k) =>
        a.pd != null && a.al != null && (best < 0 || a.pd > entries[best].pd)
          ? k
          : best,
      -1,
    );
    j = +(idx >= 3);
    p = idx % 3;
    update();
  };
  // Open on the deepest pocket, for that is what there is to explain.
  const deepest = (t) =>
    Math.max(
      ...[...face(t, 0), ...face(t, 1)]
        .filter((a) => a.pd != null && a.al != null)
        .map((a) => a.pd),
    );
  $("pTooth").value = String(
    measured.reduce((best, t) => (deepest(t) > deepest(best) ? t : best)).tooth,
  );
  $("pTooth").onchange();
}
