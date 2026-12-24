import {
  overview,
  readRecord,
  rows,
  audit,
  standard,
  standardLoss,
} from "./record.js";
import { clinical } from "./clinical.js";
import { fullCase, lab } from "./sample.js";
import { present, example } from "./patient.js";
import { panorama } from "./panorama.js";
import {
  capture,
  stopCapture,
  resetAudio,
  timestamp,
  segment,
} from "./audio.js";
import { replaceFace } from "./engine.js";
import { question } from "./ask.js";
import { engines } from "./speech.js";
import { TONES, isMuted, mute, play, unlock } from "./sound.js";
import {
  ENTER,
  SPACE,
  askText,
  keyName,
  isBlank,
  miscount,
  pauseTone,
  PAUSES,
  nextOpen,
  nextUnrecorded,
  press,
  received,
  restNotBleeding,
  sameKey,
  startIn,
  startTone,
  stopTone,
  startsInner,
  turning,
  unchecked,
  unrecorded,
  usableKey,
} from "./flow.js";
import {
  createIcons,
  Box,
  CircleHelp,
  Download,
  RotateCcw,
  Plus,
  Minus,
  AudioLines,
  Mic,
  ArrowRight,
  Undo2,
  CornerDownLeft,
  Play,
  Table2,
} from "lucide";
import { model } from "./model.js";
import {
  parse,
  face,
  fi,
  arrange,
  clearTooth,
  cursor,
  examined,
  faces,
  isSkipped,
  legs,
  sideFull,
  setLoose,
  looseOf,
  loss,
  orderOf,
  phase,
  quadrants,
  reportOf,
  route,
  setGrade,
  setSite,
  setSkipped,
  shownFace,
  toothOf,
  unitOf,
} from "./engine.js";
import { isRoute } from "./routes.js";
import { wayDialog, wayName } from "./ways.js";
import { kinds } from "./scales.js";
import { digitCount } from "./digits.js";
import { spokenWrap } from "./words.js";
import { odd } from "./limits.js";
import {
  positions as pos,
  sitesAcross,
  teethAcross,
  movesLeft,
} from "./names.js";
import {
  preferred,
  fresh,
  gradeHeading,
  gradeText,
  gradeFields,
  doubts,
  scaleDialog,
  restDialog,
} from "./grades.js";
createIcons({
  icons: {
    Box,
    CircleHelp,
    Download,
    RotateCcw,
    Plus,
    Minus,
    AudioLines,
    Mic,
    ArrowRight,
    Undo2,
    CornerDownLeft,
    Play,
    Table2,
  },
});
const $ = (id) => document.getElementById(id),
  input = $("words"),
  modal = $("modal"),
  preview = $("preview");
let all = fresh(),
  q = 1,
  undo = [],
  draft,
  rec;
// all holds the four quadrants, or one section when the route covers the whole
// mouth. q is the quadrant on screen either way.
const whole = () => all.length === 1,
  part = () => (whole() ? 0 : q - 1),
  state = () => all[part()],
  names = ["右上", "左上", "左下", "右下"],
  side = ["外側", "內側"];
const area = (i = part()) => (whole() ? "全口" : names[i]);
const quadrantOf = (n) => Math.floor(n / 10);
const pairText = (t, a) =>
  a.pd == null
    ? "·"
    : reportOf(state()) === "pd"
      ? a.pd + (a.margin_mm === null ? "" : edgeText(a))
      : a.pd + "/" + a.al;
// Words, not signs: programs disagree on whether receding is plus or minus.
const edgeText = (a) =>
  a.cej === "hidden"
    ? "看不到"
    : a.margin_mm === null
      ? "–"
      : a.margin_mm > 0
        ? "退" + a.margin_mm
        : a.margin_mm < 0
          ? "蓋" + -a.margin_mm
          : "平";
function pickTooth(n) {
  if (live && !rec) {
    const match = live.spans.findLast((a) => a.n === n);
    if (match) return correct(n, match.j);
  }
  if (!idle()) return;
  q = Math.floor(n / 10);
  render();
  detail(toothOf(state(), n));
}
const arch = model($("scene"), pickTooth);
let thresholds = [4, 6];
const paintClinical = clinical($("clinical"), pickTooth, (a, b) => {
  thresholds = [a, b];
  render();
});
const paintPan = panorama($("pan"), pickTooth);
if (arch.unavailable)
  $("views").querySelector('[data-view="radio"]').textContent = "牙根圖";
$("plus").onclick = () => arch.zoom(1.2);
$("minus").onclick = () => arch.zoom(0.83);
$("reset").onclick = arch.reset;
document
  .querySelectorAll(".wave")
  .forEach(
    (w) =>
      (w.innerHTML = [
        6, 13, 8, 20, 12, 28, 16, 42, 23, 14, 34, 20, 11, 25, 14, 7,
      ]
        .map(
          (h, i) =>
            '<div style="height:' +
            h +
            "px;animation-delay:-" +
            i * 0.13 +
            's"></div>',
        )
        .join("")),
  );
function idle() {
  if (rec || input.value.trim()) {
    let notice = $("pending");
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "pending";
      notice.className = "warn";
      notice.role = "status";
      preview.prepend(notice);
    }
    notice.textContent = rec
      ? "請先停止錄音。"
      : "還有草稿，請先確認寫入或取消。";
    preview.scrollTop = 0;
    let hint = $("pendingHint");
    if (!hint) {
      hint = document.createElement("button");
      hint.id = "pendingHint";
      document.body.append(hint);
      hint.onclick = () => {
        (rec ? $("mic") : preview).scrollIntoView({ block: "center" });
        hint.remove();
      };
    }
    hint.textContent = rec ? "錄音中 · 回到麥克風" : "草稿尚未確認 · 前往核對";
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => hint.remove(), 4500);
    return false;
  }
  return true;
}
function commit(next) {
  undo.push({ q, s: state() });
  all[part()] = next;
  clear();
}
function clear() {
  cancelWrite();
  $("restDone").textContent = "";
  $("pendingHint")?.remove();
  document.querySelector(".right").classList.remove("spoken");
  showBreak();
  resetAudio();
  live = null;
  flagged.clear();
  missed.clear();
  lastValues.clear();
  input.value = "";
  draft = null;
  preview.replaceChildren();
  showReading(false);
  render();
}
function change(fn) {
  let s = structuredClone(state());
  fn(s);
  modal.close();
  commit(s);
}
function dialog(html) {
  modal.innerHTML = html + '<button id="close">關閉</button>';
  $("close").onclick = () => modal.close();
  modal.showModal();
}
function detail(t) {
  let n = t.tooth;
  const filled = examined(t);
  dialog(
    "<h2>" +
      n +
      " 號牙 · " +
      names[quadrantOf(n) - 1] +
      (t.is_implant ? " · 植體" : "") +
      "</h2>" +
      (t.is_missing
        ? "已標記缺牙"
        : '<div id="grades"></div><button class="solid" id="save">儲存分級</button>') +
      '<div class="row"><button id="missing">' +
      (t.is_missing
        ? "恢復牙位"
        : filled
          ? "標記缺牙，清掉這顆的資料"
          : "標記缺牙") +
      "</button>" +
      (t.is_missing
        ? ""
        : '<button id="implant">' +
          (t.is_implant ? "改回自然牙" : "標成植體") +
          "</button>") +
      "</div>" +
      [0, 1]
        .filter((j) => isSkipped(t, j))
        .map(
          (j) =>
            '<button data-unskip="' +
            j +
            '">' +
            side[j] +
            "已留白，改回要報</button>",
        )
        .join(""),
  );
  if (!t.is_missing) {
    let table = document.createElement("table");
    table.style.minWidth = "0";
    table.innerHTML =
      "<tr><th>位點</th><th>PD</th><th>" +
      (t.is_implant && t.report === "pair" ? "第二個數字" : "AL") +
      "</th><th>BOP</th></tr>" +
      [0, 1]
        .map((j) =>
          face(t, j)
            .map(
              (a, p) =>
                "<tr><td>" +
                side[j] +
                pos[j ? 2 - p : p] +
                "</td><td>" +
                (a.pd ?? "–") +
                (a.margin_mm === null && !a.cej ? "" : " " + edgeText(a)) +
                "</td><td>" +
                ((t.is_implant ? a.al : loss(t, a)) ?? "–") +
                "</td><td>" +
                (a.bop == null ? "–" : a.bop ? "出血" : "未出血") +
                (a.pus ? "、溢膿" : "") +
                "</td></tr>",
            )
            .join(""),
        )
        .join("");
    modal.querySelector("h2").after(table);
    const picture = arch.profiles?.(n);
    if (picture) {
      let card = document.createElement("section");
      card.className = "profile";
      card.innerHTML =
        "<b>" +
        n +
        " · 牙根示意</b><div><span>頰唇側</span><span>鄰接面</span></div>";
      card.lastChild.before(picture);
      table.before(card);
    }
  }
  $("missing").onclick = () => change((s) => clearTooth(s, n, !t.is_missing));
  modal
    .querySelectorAll("[data-unskip]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          change((s) => setSkipped(toothOf(s, n), +b.dataset.unskip, false))),
    );
  if (t.is_missing) return;
  $("implant").onclick = () =>
    change((s) => {
      const tooth = toothOf(s, n);
      tooth.is_implant = !t.is_implant;
      // An implant has no furcation.
      if (tooth.is_implant) setGrade(tooth, "furcation", null);
    });
  const picked = gradeFields($("grades"), t);
  $("save").onclick = () => {
    const grades = picked();
    change((s) => {
      for (const [kind, grade] of Object.entries(grades))
        setGrade(toothOf(s, n), kind, grade);
    });
  };
}
// Any site can be filled or corrected here. Nothing else moves.
function edit(n, j, p, bop) {
  let t = toothOf(state(), n),
    a = face(t, j)[p];
  if (bop)
    return change(
      (s) =>
        (face(toothOf(s, n), j)[p].bop =
          // Bleeding can show late, so it replaces 未出血 with one tap.
          a.bop ? null : true),
    );
  const pd = t.report === "pd",
    number = (id, label) =>
      label +
      ' <input type="number" required min="0" max="19" id="' +
      id +
      '" value="' +
      (a[id] ?? "") +
      '">',
    edge = (v, label) =>
      '<option value="' +
      v +
      '"' +
      (String(a.cej ?? a.margin_mm ?? "") === String(v) ? " selected" : "") +
      ">" +
      label +
      "</option>",
    far = Array.from({ length: 15 }, (_, i) => i + 1);
  dialog(
    "<h2>" +
      n +
      " " +
      side[j] +
      pos[j ? 2 - p : p] +
      '（mm）</h2><form><div class="row">' +
      number("pd", "PD") +
      (pd
        ? '牙齦邊緣 <select id="edge">' +
          edge("", "沒量") +
          edge(0, "和 CEJ 齊平") +
          far.map((v) => edge(v, "退縮 " + v)).join("") +
          far.map((v) => edge(-v, "蓋過 " + v)).join("") +
          edge("hidden", "看不到 CEJ") +
          "</select>"
        : number("al", t.is_implant ? "第二個數字" : "AL")) +
      '</div><label><input type="checkbox" id="pus"' +
      (a.pus ? " checked" : "") +
      '/> 溢膿</label><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>',
  );
  let asked = "";
  $("pd").focus();
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const value = { pd: +$("pd").value, al: pd ? null : +$("al").value },
      rim = pd ? $("edge").value : "",
      margin_mm = rim === "" || rim === "hidden" ? null : +rim,
      cej = rim === "hidden" ? "hidden" : null,
      key = [value.pd, value.al, rim].join();
    if (margin_mm !== null && value.pd + margin_mm < 0) {
      $("second").textContent = "算出來 AL 會小於 0，有一個量錯了，請重量。";
      return;
    }
    const next = { ...t, measurements: structuredClone(t.measurements) };
    Object.assign(face(next, j)[p], value, { margin_mm, cej });
    const doubt = odd(shownFace(next, j), p);
    if (doubt && asked !== key) {
      asked = key;
      $("second").textContent =
        doubt + "，數值少見。確定的話再按一次就會記錄。";
      return;
    }
    const pus = $("pus").checked || (a.pus === null ? null : false);
    change((s) => {
      const tooth = toothOf(s, n);
      setSite(s, tooth, j, p, value);
      Object.assign(face(tooth, j)[p], { margin_mm, cej, pus });
    });
  };
}
let live = null,
  picked = null,
  doubt = false;
let view = "pano",
  metric = "pd";
const layerState = () =>
  Object.fromEntries(
    Array.from($("layers").querySelectorAll("input"), (el) => [
      el.id,
      el.checked,
    ]),
  );
$("layers").onchange = () => render();
for (const button of $("views").children)
  button.onclick = () => {
    if (view === button.dataset.view) arch.reset();
    view = button.dataset.view;
    const expanded = view === "pano" || !!arch.unavailable;
    $("stage").classList.toggle("expanded", expanded);
    $("pan").hidden = !expanded;
    if (location.protocol !== "file:") {
      try {
        history.replaceState(null, "", "#" + view);
      } catch {}
    }
    for (const b of $("views").children)
      b.setAttribute("aria-pressed", b === button);
    $("stage").classList.toggle(
      "xray",
      view === "wire" || view === "radio" || view === "dots",
    );
    $("scale").hidden = view === "solid";
    $("layers").hidden = view !== "layers";
    $("sketch").hidden =
      view !== "layers" && view !== "radio" && view !== "dots";
    document.querySelector(".legend").hidden = view !== "solid";
    render();
  };
$("metric").onchange = (e) => {
  metric = e.target.value;
  render();
};
function presentationAvailable() {
  $("present").hidden =
    !!rec ||
    !!input.value.trim() ||
    // The page explains AL, so it needs at least one.
    !all.some((s) =>
      route(s).some((t) => faces(t).some((a) => loss(t, a) !== null)),
    );
}
$("present").onclick = () => {
  if (idle()) present(all, arch);
};
function render() {
  syncTab();
  presentationAvailable();
  const now = all.slice();
  if (live) now[part()] = live.s;
  // Charts draw four quadrants. s is the section being read.
  const shown = quadrants(now),
    page = shown[q - 1],
    pd = reportOf(now[0]) === "pd";
  let s = now[part()],
    c = cursor(s),
    n = c?.t.tooth,
    total = now.reduce((v, a) => v + route(a).length * 6, 0),
    done = now.reduce((v, a) => v + a.h.length, 0);
  $("progress").innerHTML =
    (live ? "含草稿 <b>" : "全口進度 <b>") +
    done +
    " / " +
    total +
    ' 位點</b><div class="track"><div style="width:' +
    (total ? (done / total) * 100 : 0) +
    '%"></div></div>';
  $("quadrants").innerHTML = names
    .map(
      (a, i) =>
        '<button class="' +
        (q === i + 1 ? "chosen" : "") +
        '">' +
        a +
        " Q" +
        (i + 1) +
        "</button>",
    )
    .join("");
  Array.from($("quadrants").children).forEach(
    (b, i) =>
      (b.onclick = () => {
        if (idle()) {
          q = picked = i + 1;
          clear();
          render();
        }
      }),
  );
  $("arch").textContent = q < 3 ? "上顎" : "下顎";
  $("clinical").hidden = view !== "pano";
  const [low, high] = view === "pano" && metric === "pd" ? thresholds : [4, 6];
  $("range1").textContent = "0–" + (low - 1);
  $("range2").textContent = low === high - 1 ? low : low + "–" + (high - 1);
  $("range3").textContent = "≥" + high;
  if (view === "pano" || arch.unavailable) {
    const last = live?.spans.at(-1);
    const focus =
      last && (!c || c.j === last.j)
        ? last
        : !c && entry === "sample" && !page.teeth[5].is_missing
          ? { n: q * 10 + 6, j: 0 }
          : null;
    if (view === "pano")
      paintClinical(
        page,
        focus?.n ?? n ?? page.h.at(-1)?.n ?? q * 10 + 1,
        focus?.j ?? c?.j ?? page.h.at(-1)?.j ?? 0,
        c,
        !!live,
      );
    paintPan(
      shown,
      q,
      c,
      focus,
      metric,
      view,
      layerState(),
      arch.unavailable,
      low,
      high,
    );
  } else arch.update(q, shown, n, view, metric, layerState());
  const gaps = c?.gaps ?? [];
  $("target").innerHTML = c
    ? "<strong>" +
      n +
      "</strong><div><b>" +
      (live && !c.wait ? "下一點 · " : "") +
      names[quadrantOf(n) - 1] +
      " · " +
      side[c.j] +
      " · " +
      (gaps.length
        ? "還有 " + gaps.length + " 面沒報"
        : c.wait
          ? "等待繞回"
          : pos[c.j ? 2 - c.p : c.p]) +
      "</b><br><small>" +
      (gaps.length
        ? [...new Set(gaps.map((f) => f.t.tooth + " " + side[f.j]))].join(
            "、",
          ) +
          "。說「跳到 " +
          gaps[0].t.tooth +
          "」回去報"
        : c.wait
          ? "說「繞回」切換至" + legs(s)[c.leg + 1].name
          : phase(s) === 0
            ? "可先宣告缺牙，或直接報數"
            : c.order.map((p) => pos[c.j ? 2 - p : p]).join(" → ") +
              (pd ? "　只報 PD" : "　PD / AL") +
              " · 綠框" +
              (movesLeft(quadrantOf(n), c.j, c.order) ? "往左 ←" : "往右 →") +
              " · 每面說完接「下一顆」") +
      "</small></div>" +
      heardLast() +
      '<div class="sp"></div><button id="info">' +
      (phase(s) ? "牙位詳情" : "設定缺牙") +
      "</button>"
    : "<b>" +
      (whole() ? "全口" : "本象限") +
      "已完成 · 可補註" +
      (whole() ? "" : "或切換象限") +
      "</b>" +
      heardLast();
  $("way").textContent = "報法：" + wayName(now);
  $("way").disabled = !!rec;
  if (live && view === "pano" && live.spans.length) {
    const label = document.querySelector("#magnify .readings b");
    if (label) label.prepend("草稿 · ");
  }
  if (c)
    $("info").onclick = () => {
      if (!idle()) return;
      if (phase(s)) return detail(toothOf(state(), n));
      dialog(
        "<h2>設定缺牙 · " +
          names[q - 1] +
          '</h2>選取缺牙牙位<div class="opts">' +
          teethAcross(page)
            .map(
              (t) =>
                '<button data-tooth="' +
                t.tooth +
                '" class="' +
                (t.is_missing ? "solid" : "") +
                '">' +
                t.tooth +
                "</button>",
            )
            .join("") +
          '</div><button id="save">套用</button>',
      );
      let opts = [...modal.querySelectorAll(".opts button")];
      opts.forEach((b) => (b.onclick = () => b.classList.toggle("solid")));
      $("save").onclick = () =>
        change((a) =>
          opts.forEach((b) => {
            const n = +b.dataset.tooth,
              gone = b.classList.contains("solid");
            if (gone !== toothOf(a, n).is_missing) clearTooth(a, n, gone);
          }),
        );
    };
  $("undo").disabled = !undo.length || !!rec || !!input.value.trim();
  $("back").disabled = !s.h.length;
  paintRest();
  $("wrap").disabled = !turning(s);
  $("qname").textContent = names[q - 1] + " Q" + q;
  const cols = (fn) => teethAcross(page).map(fn).join("");
  let html =
    '<tr><th colspan="2">牙位 FDI</th>' +
    cols(
      (t) =>
        '<th colspan="3" class="' +
        (t.tooth === n ? "current" : "") +
        '" data-i="' +
        (t.tooth % 10) +
        '">' +
        t.tooth +
        (t.is_missing ? " 缺牙" : t.is_implant ? " 植體" : "") +
        "</th>",
    ) +
    "</tr>";
  const lines = ["pd", ...(pd ? ["margin_mm"] : []), "al", "bop"];
  if (page.teeth.some((t) => faces(t).some((a) => a.pus !== null)))
    lines.push("pus");
  const heading = { margin_mm: "邊緣", pus: "溢膿" };
  const cellText = (t, j, p, k) => {
    const a = face(t, j)[p];
    if (k === "margin_mm") return a.pd === null ? "–" : edgeText(a);
    if (k === "bop" || k === "pus")
      return a[k] ? "●" : a[k] === false ? "−" : "○";
    // The second number of an implant is kept, but it is not an AL.
    if (k === "al" && t.is_implant && !pd) {
      const kept = face(toothOf(s, t.tooth), j)[p].al;
      return kept === null ? "–" : "(" + kept + ")";
    }
    return a[k] ?? "–";
  };
  for (let j of [0, 1]) {
    html +=
      '<tr><th rowspan="' +
      (lines.length + 1) +
      '">' +
      side[j] +
      "</th><th>位點</th>" +
      cols(() =>
        sitesAcross(q, j)
          .map((p) => "<th>" + pos[j ? 2 - p : p] + "</th>")
          .join(""),
      ) +
      "</tr>";
    for (let k of lines)
      html +=
        "<tr><th>" +
        (heading[k] ?? k.toUpperCase()) +
        "</th>" +
        cols((t) =>
          t.is_missing
            ? '<td colspan="3">×</td>'
            : sitesAcross(q, j)
                .map((p) => {
                  const a = face(t, j)[p],
                    doubt = k === "pd" || k === "al" ? odd(face(t, j), p) : "",
                    here =
                      c && !c.wait && t.tooth === n && j === c.j && p === c.p;
                  return (
                    '<td class="' +
                    (here ? "cursor" : "") +
                    '"><button class="' +
                    ((k === "bop" || k === "pus") && a[k]
                      ? "red"
                      : a[k] != null
                        ? "filled"
                        : "") +
                    (doubt
                      ? ' odd" title="請再確認：' + doubt
                      : k === "al" && t.is_implant && !pd
                        ? '" title="植體的第二個數字，不是 AL'
                        : "") +
                    '" data-edit="' +
                    [t.tooth, j, p, +(k === "bop")].join() +
                    '">' +
                    cellText(t, j, p, k) +
                    "</button></td>"
                  );
                })
                .join(""),
        ) +
        "</tr>";
  }
  for (let k of kinds)
    html +=
      '<tr><th colspan="2">' +
      gradeHeading(page, k) +
      "</th>" +
      cols(
        (t) =>
          '<td colspan="3"><button data-i="' +
          (t.tooth % 10) +
          '"' +
          gradeText(t, k) +
          "</button></td>",
      ) +
      "</tr>";
  const grid = $("grid"),
    previous = grid.scrollLeft;
  grid.innerHTML = "<table>" + html + "</table>";
  const cell = grid.querySelector("td.cursor");
  if (cell && (live || !previous || grid.dataset.q !== String(q))) {
    const x =
      cell.getBoundingClientRect().left -
      grid.getBoundingClientRect().left +
      grid.scrollLeft;
    grid.scrollLeft = x - grid.clientWidth / 2;
  } else grid.scrollLeft = previous;
  grid.dataset.q = String(q);
  $("grid")
    .querySelectorAll("[data-i]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          idle() && detail(toothOf(state(), q * 10 + +b.dataset.i))),
    );
  $("grid")
    .querySelectorAll("[data-edit]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          idle() && edit(...b.dataset.edit.split(",").map(Number))),
    );
  $("qname").textContent += live ? " · 未寫入" : s.unchecked ? " · 未核對" : "";
  paintStream();
  const said = pd ? "三二三" : "三四 三四 五六";
  let examples = {
    0: [q + "4、" + q + "8缺牙", said, "下一顆"],
    1: [said, "下一顆", pd ? "退縮一二一" : "遠心出血", "重來"],
    3: [q + "7動搖度二", q + "6根叉一"],
  };
  examples = examples[phase(s) === 2 ? 1 : phase(s)];
  $("quick").innerHTML = examples
    .map((x) => "<button>" + x + "</button>")
    .join("");
  for (let b of $("quick").children)
    b.onclick = () => {
      if (!rec) load(input.value + " " + b.textContent);
    };
}
// The latest value in the draft, large enough to check from an arm's length.
function heardLast() {
  const last = live?.spans.at(-1);
  if (!last) return "";
  const { n, j, p } = last,
    t = toothOf(live.s, n),
    values = shownFace(t, j),
    a = face(t, j)[p],
    maybe = live.maybeTooth.find((a) => a.n === n && a.j === j && a.p === p);
  return (
    '<div class="got' +
    (odd(values, p) || maybe ? " odd" : "") +
    '"><small>剛收到 ' +
    n +
    " " +
    side[j] +
    pos[j ? 2 - p : p] +
    "</small><b>" +
    pairText(t, a) +
    (a.bop ? '<i class="red">●</i>' : "") +
    "</b>" +
    (maybe ? "<small>也可能是 " + maybe.tooth + " 號牙</small>" : "") +
    "</div>"
  );
}
function load(str) {
  if (rec && input.value === str.trim()) return;
  input.value = str.trim();
  review();
}
function review() {
  $("mic").setAttribute("aria-label", rec ? "停止報數" : "開始語音");
  $("pendingHint")?.remove();
  preview.replaceChildren();
  draft = null;
  live = null;
  doubt = false;
  cancelWrite();
  if (!input.value.trim()) {
    if (!rec) showReading(false);
    render();
    return;
  }
  const line = (str, cls = "") => {
    // Passing a tooth the user marked as missing is expected, not a doubt. Nor
    // is resting before a face is finished.
    // Talk put aside blocks the key, see press(), but is no error either.
    if (cls && cls !== "aside" && !/缺牙，請確認本組屬於|^本面尚差/.test(str))
      doubt = true;
    preview.append(
      Object.assign(document.createElement("div"), {
        textContent: str,
        className: cls,
      }),
    );
  };
  try {
    live = draft = parse(state(), input.value);
    timeReading();
    line(draft.log.join("　"));
    const unit = unitOf(state()) === 1 ? " 個數字" : " 組";
    if (draft.s.h.length > state().h.length) {
      const c = cursor(draft.s);
      line(
        "本批新增 " +
          (draft.s.h.length - state().h.length) +
          " 點 · " +
          (!c
            ? (whole() ? "全口" : "本象限") + "完成"
            : c.wait
              ? c.gaps.length
                ? "還有 " + c.gaps.length + " 面沒報"
                : side[c.j] + "完成"
              : "下一點 " +
                c.t.tooth +
                " " +
                side[c.j] +
                pos[c.j ? 2 - c.p : c.p]),
      );
      if (c && !c.wait && c.left < 3)
        line("本面尚差 " + c.left + unit + "，請確認有無漏報。", "warn");
    }
    draft.warn.forEach((w) => line(w, "warn"));
    if (draft.early.length)
      line(
        draft.early.join("、") + "還沒有深度就先記了，前面可能漏報，請核對。",
        "warn",
      );
    for (const { n, j, p } of draft.spans) {
      const t = toothOf(draft.s, n),
        values = shownFace(t, j),
        a = face(t, j)[p],
        reason = odd(values, p);
      if (reason)
        line(
          "請再確認 " +
            n +
            " " +
            side[j] +
            pos[j ? 2 - p : p] +
            " " +
            pairText(t, a) +
            "：" +
            reason +
            "。沒錯就直接寫入。",
          "warn",
        );
    }
    if (
      unitOf(state()) === 2 &&
      draft.spans.some(({ offset }) =>
        /^1[0-9]/.test(draft.marked.slice(offset, offset + 2)),
      )
    )
      line("請核對分組，兩位數請用 10/11 或「十、十一」。", "warn");
  } catch (e) {
    live = e.prefix || null;
    timeReading();
    doubt = true;
    if (!rec && live?.asks.length)
      preview.append(
        question(live, (text) => {
          lastValues.clear();
          load(text);
        }),
      );
    else
      line(
        rec && (live?.tail?.length === 1 || (live?.asks.length && !settled()))
          ? "等待下一碼…"
          : e.message,
        "warn",
      );
  }
  if (live && !live.asks.length)
    for (const { n, j, p, tooth, text } of live.maybeTooth) {
      line(
        n +
          " " +
          side[j] +
          pos[j ? 2 - p : p] +
          " 先記成深度，也可能是 " +
          tooth +
          " 號牙。沒錯就直接寫入。",
        "warn",
      );
      if (rec) continue;
      const swap = document.createElement("button");
      swap.className = "swap";
      swap.textContent = "改成 " + tooth + " 號牙";
      swap.onclick = () => {
        lastValues.clear();
        load(text);
        showDraft();
      };
      preview.append(swap);
    }
  if (live?.aside.length)
    line(
      "放旁邊沒有記錄：" + live.aside.map((a) => "「" + a + "」").join("、"),
      "aside",
    );
  // Offline speech can mishear the tooth number, and nothing else checks it.
  const jumps = live?.log.filter((a) => /^跳到 \d/.test(a)) ?? [];
  if (jumps.length && engines[mode.value].fewWords)
    line("離線語音聽到「" + jumps.join("、") + "」，請核對牙號。", "warn");
  // With the whole mouth in one section, the chart follows the numbers.
  if (whole() && live) {
    const n = live.spans.at(-1)?.n ?? cursor(live.s)?.t.tooth;
    if (n) q = quadrantOf(n);
  }
  render();
  if (!rec && draft && flagged.size)
    line("語音曾修訂已完成的牙面，請先核對橘框。", "warn");
  if (!rec && live?.broken.length)
    line("橘框旁有聽不懂的話，可能少了一組，請先核對。", "warn");
  if (!rec && live && missed.size)
    line(
      "橘框內有一碼拖得較長，可能是重複的數字少聽到一次。漏碼會讓後面的牙位一起錯開，請先核對。",
      "warn",
    );
  let row = document.createElement("div");
  row.className = "row";
  preview.append(row);
  // Only talk that was put aside leaves nothing to store.
  if (draft?.log.length) {
    let b = document.createElement("button");
    b.className = "solid";
    b.textContent = "確認寫入";
    b.disabled = !!rec;
    b.onclick = () => confirmDraft();
    row.append(b);
    if (turning(draft.s) && !rec) {
      const wrap = document.createElement("button");
      wrap.textContent = "接續繞回";
      wrap.onclick = () => load(input.value + " 繞回 ");
      row.append(wrap);
    }
  }
  let b = document.createElement("button");
  b.textContent = "取消";
  b.disabled = !!rec;
  b.onclick = clear;
  row.append(b);
  preview.scrollTop = preview.scrollHeight;
}
input.oninput = review;
input.onkeydown = (e) => {
  if (e.key === "Enter" && !e.isComposing) review();
};
$("send").onclick = review;
$("undo").onclick = () => {
  if (idle()) {
    let a = undo.pop();
    if (!a) return;
    q = a.q;
    if (a.all) all = a.all;
    else all[part()] = a.s;
    clear();
    render();
  }
};
$("wrap").onclick = () => {
  if (idle()) load("繞回");
};
$("back").onclick = () => {
  if (idle()) load("上一顆");
};
$("sample").onclick = () => {
  if (!idle()) return;
  if (!route(state()).length) {
    dialog("<h2>本象限全數缺牙</h2>請切換象限。");
    return;
  }
  const s = state(),
    pd = unitOf(s) === 1,
    a = pd ? "三二三" : "三四 三四 五六",
    b = pd ? "四三四" : "四五 三四 三三",
    c = cursor(s);
  if (!phase(s) && !s.teeth.some((t) => t.is_missing))
    load(q + "4、" + q + "8缺牙 " + (whole() ? a : a + "出血"));
  else if (!c) load((route(s).at(-1)?.tooth ?? q + "7") + "動搖度二");
  else if (turning(s)) load("繞回 " + b);
  else if (c.wait) load("跳到" + c.gaps[0].t.tooth + "號" + side[c.gaps[0].j]);
  else {
    // The rest of this side, starting inside a face when one was begun.
    const rest = legs(s)[c.leg].faces,
      open = rest
        .slice(rest.findIndex((f) => f.t === c.t))
        .filter((f) => face(f.t, f.j).every((v) => v.pd === null)).length,
      words = c.j ? b : a;
    load(
      [
        c.left < 3
          ? pd
            ? [...words].slice(-c.left).join("")
            : words.split(" ").slice(-c.left).join(" ")
          : "",
        ...Array(open).fill(words),
      ]
        .filter(Boolean)
        .join(pd ? " " : " 下一顆 "),
    );
  }
};
// 其餘未出血 in a draft waits until bleeding had time to show, then it is written.
let writeTimer;
function cancelWrite() {
  clearInterval(writeTimer);
  writeTimer = null;
}
// Write the draft and stay on this quadrant, where bleeding may still show. The
// next press goes on. A key press does not prove that anyone read the draft.
function confirmDraft(byKey = false) {
  if (rec || !draft || writeTimer) return;
  if (!draft.log.length) {
    clear();
    return say("剛才沒有要記錄的內容");
  }
  if (/其[餘余]未出血/.test(draft.source) && bleedingWait()) {
    const tick = () => {
      if (bleedingWait())
        return say("出血會晚幾秒出現，" + bleedingWait() + " 秒後自動寫入");
      cancelWrite();
      confirmDraft(byKey);
    };
    writeTimer = setInterval(tick, 250);
    return tick();
  }
  const finished = cursor(state()) && !cursor(draft.s);
  if (byKey) draft.s.unchecked = true;
  picked = null;
  commit(draft.s);
  play("saved");
  if (finished) sayNext(area() + "已寫入。");
}
function sayNext(done) {
  const next = nextOpen(all, q);
  say(
    done +
      (next
        ? "再按一下，從" + names[next - 1] + "開始"
        : all.some((s) => unrecorded(s).length)
          ? "全口都量完了，請在表格點有出血的位置，再按「其餘未出血」"
          : "全口都量完了"),
  );
}
// Bleeding can take seconds to show. Count from the last value of a quadrant.
const BLEEDING = 10000;
let measured = {},
  restTimer;
function timeReading() {
  const count = live?.s.h.length ?? 0;
  if (count > state().h.length && measured[part()]?.count !== count)
    measured[part()] = { count, at: performance.now() };
}
const bleedingWait = () =>
  measured[part()]
    ? Math.max(
        0,
        Math.ceil((measured[part()].at + BLEEDING - performance.now()) / 1000),
      )
    : 0;
function cancelRest() {
  clearInterval(restTimer);
  restTimer = null;
}
function paintRest() {
  const open = unrecorded(state()).length,
    busy = !!rec || !!input.value.trim();
  if (busy || !open) cancelRest();
  $("rest").disabled = busy || !open;
  $("rest").textContent = restTimer
    ? "等 " + bleedingWait() + " 秒再補，點一下取消"
    : open
      ? "其餘 " + open + " 點未出血"
      : "其餘未出血";
}
function fillRest() {
  const s = structuredClone(state()),
    count = restNotBleeding(s),
    name = area();
  if (!count) return;
  commit(s);
  play("saved");
  picked = null;
  const done = name + "其餘 " + count + " 點記為未出血，可按復原。";
  // The microphone, where messages appear, is off screen beside the chart.
  $("restDone").textContent = done;
  if (!cursor(s) && nextOpen(all, q)) return sayNext(done);
  // With nothing left to measure, show the next chart that needs bleeding.
  if (!cursor(s)) q = nextUnrecorded(all, q) ?? q;
  render();
  say(done);
}
$("rest").onclick = () => {
  if (restTimer) {
    cancelRest();
    return paintRest();
  }
  if (!idle()) return;
  unlock();
  if (!bleedingWait()) return fillRest();
  const from = q;
  restTimer = setInterval(() => {
    if (q !== from) cancelRest();
    else if (!bleedingWait()) {
      cancelRest();
      return fillRest();
    }
    paintRest();
  }, 250);
  paintRest();
};
const mode = $("asr"),
  notice = document.querySelector(".privacy");
const webNotice = notice.textContent;
if (location.protocol === "file:") mode.options[1].disabled = true;
if (
  "serviceWorker" in navigator &&
  location.protocol !== "file:" &&
  import.meta.env.PROD
)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
function recordingLayout(active) {
  $("voice").classList.toggle("live", active);
  $("mic").setAttribute("aria-label", active ? "停止報數" : "開始語音");
  const narrow = matchMedia("(max-width:930px)").matches;
  if (!narrow && !active) return;
  requestAnimationFrame(() => {
    if ($("voice").classList.contains("live") !== active) return;
    // A key can start this from anywhere on a wide page. Leave the page alone
    // when the current value and the microphone already show.
    const shown = [$("target"), $("mic")].every((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      return top >= 0 && bottom <= innerHeight;
    });
    if (!narrow && shown) return;
    document
      .querySelector(narrow && active ? ".panels" : ".right")
      .scrollIntoView({ block: "start" });
  });
}
function voiceHint() {
  const local = mode.value === "local";
  notice.textContent = local
    ? "只唸 0–9 單碼，口令與兩位數請手填 · 限模擬資料"
    : webNotice;
  $("speak").textContent =
    local && !engines.local.ready()
      ? "點麥克風載入離線包（約 50 MB）"
      : "點擊麥克風開始報數";
}
try {
  if (
    location.protocol !== "file:" &&
    localStorage.getItem("perio.engine") === "local"
  ) {
    mode.value = "local";
    voiceHint();
  }
} catch {}
if (document.documentElement.hasAttribute("data-local-only")) {
  mode.options[0].disabled = true;
  mode.value = "local";
  voiceHint();
}
mode.onchange = () => {
  try {
    localStorage.setItem("perio.engine", mode.value);
  } catch {}
  voiceHint();
};
// Text to read aloud when trying the microphone. It appears on a microphone
// press and stays beside the draft for comparison. Turning it off is remembered,
// so real charting keeps an uncluttered screen.
let practice = true,
  reading = false;
try {
  practice = localStorage.getItem("perio.practice") !== "off";
} catch {}
for (const text of ["三四五五二二", "五五三四一一"])
  $("readingText").append(
    Object.assign(document.createElement("span"), { textContent: text }),
  );
function showReading(active) {
  const top = $("mic").getBoundingClientRect().top;
  reading = active;
  $("reading").hidden = !practice || !reading;
  $("readingOn").hidden = practice;
  // The panel sits above the microphone. Keep the button under the finger.
  scrollBy(0, $("mic").getBoundingClientRect().top - top);
}
function setPractice(on) {
  practice = on;
  try {
    localStorage.setItem("perio.practice", on ? "on" : "off");
  } catch {}
  showReading(on || reading);
}
$("readingOff").onclick = () => setPractice(false);
$("readingOn").onclick = () => setPractice(true);
showReading(false);
// Turn the numbers of spoken digits into the tooth faces they were read as. kept
// holds the other marks. A face that was read again since then has none, and
// neither has one whose count was already checked: a lost number would have shown.
function markMissed(spoken, suspects, kept) {
  if (!live) return;
  const before = [...missed].join(),
    digits = [...live.source.matchAll(/[0-9]/g)].map((m) => m.index),
    first = digits.length - digitCount(spoken);
  missed = new Set(kept);
  for (const i of suspects) {
    const a = live.spans.find(
      ({ offset }) =>
        digits[first + i] >= offset &&
        digits[first + i] < offset + unitOf(live.s),
    );
    const key = a && a.n + "-" + a.j;
    if (live.loose.includes(key)) missed.add(key);
  }
  if ([...missed].join() !== before) paintStream();
}
const say = (text) => ($("speak").textContent = text);
// What the listener has heard in this recording.
let announced = new Set(),
  pauses = [],
  endedAt = 0,
  wake;
function startListening() {
  heard.clear();
  announced = new Set(received(live));
  recordingLayout(true);
  // A screen that turns off can stop the microphone.
  wake = navigator.wakeLock?.request("screen").catch(() => {});
}
function stopListening() {
  pauses.forEach(clearTimeout);
  stopCapture();
  rec = null;
  $("nextFace").hidden = true;
  endedAt = performance.now();
  mode.disabled = input.disabled = $("mic").disabled = false;
  recordingLayout(false);
  $("status").textContent = "● 待命中";
  wake?.then((lock) => lock?.release());
  wake = null;
}
// Partial results change while someone speaks. Wait for them to settle, then
// sound once for every face, and once when the count does not fit.
const SETTLE = 300;
function hear() {
  pauses.forEach(clearTimeout);
  pauses = [SETTLE, PAUSES.unsaid, PAUSES.odd, PAUSES.short].map((ms) =>
    setTimeout(() => {
      if (!rec) return;
      const fresh = [...new Set(received(live))].filter(
        (k) => !announced.has(k),
      );
      fresh.forEach((k) => announced.add(k));
      if (fresh.length) play("face", fresh.length);
      const problem = pauseTone(live, ms);
      if (!problem) return;
      if (!announced.has(problem.id)) {
        announced.add(problem.id);
        play(problem.tone);
        review();
      }
      $("suspect").textContent = problem.text;
    }, ms),
  );
}
// On a phone the draft sits far below the microphone. After speaking, move it
// up next to it and make sure that its buttons can be reached.
function showDraft() {
  if (!preview.childElementCount) return;
  document.querySelector(".right").classList.add("spoken");
  requestAnimationFrame(() =>
    preview.scrollIntoView({ block: live?.asks.length ? "start" : "nearest" }),
  );
}
function showBreak(message) {
  const box = $("broken");
  box.hidden = !message;
  box.replaceChildren();
  if (!message) return;
  const last = live?.spans.at(-1),
    c = live && cursor(live.s);
  for (const [tag, text] of [
    ["b", "語音中斷：" + message],
    [
      "span",
      (last
        ? "最後收到 " +
          last.n +
          " " +
          side[last.j] +
          "第 " +
          (last.step + 1) +
          (unitOf(state()) === 1 ? " 個數字。" : " 組。")
        : "這次還沒有收到數字。") +
        (c && !c.wait
          ? "請從 " +
            c.t.tooth +
            " " +
            side[c.j] +
            pos[c.j ? 2 - c.p : c.p] +
            "繼續。"
          : ""),
    ],
  ])
    box.append(
      Object.assign(document.createElement(tag), { textContent: text }),
    );
}
async function loadEngine(engine) {
  const button = $("mic");
  button.disabled = mode.disabled = true;
  say("正在載入中文模型…");
  try {
    await engine.load();
    say("離線模型就緒，再點一次開始報數");
    play("saved");
  } catch {
    showReading(false);
    say("模型載入失敗，請確認網路與裝置空間");
    play("count");
  } finally {
    mode.disabled = button.disabled = false;
  }
}
// The one way to start reading, whichever engine is chosen.
async function begin() {
  const engine = engines[mode.value],
    button = $("mic");
  if (button.disabled) return;
  unlock();
  showBreak();
  if (!engine.available()) {
    say("瀏覽器不支援語音，請使用文字或範例");
    play("count");
    return;
  }
  showReading(true);
  if (!engine.ready()) return loadEngine(engine);
  const typed = input.value;
  if (!typed.trim()) {
    const next = startIn(all, q, { picked, fewWords: engine.fewWords });
    if (next !== q) {
      q = next;
      clear();
      showReading(true);
    }
  }
  const inner = startsInner(state(), typed, draft),
    base = inner ? typed + " 繞回" : typed;
  const kept = new Set(missed);
  let said = "",
    cancelled = false,
    over = false;
  mode.disabled = input.disabled = button.disabled = true;
  rec = { stop: () => (cancelled = true) };
  presentationAvailable();
  load(base);
  review();
  say("正在啟動麥克風…");
  function finish(note, broken) {
    if (over) return;
    over = true;
    stopListening();
    if (!said) input.value = typed;
    review();
    if (broken) {
      showBreak(note);
      play("alarm");
    } else play(stopTone({ said, draft, doubt }));
    if (!broken) showDraft();
    say(
      note ||
        (!said
          ? "沒有收到語音，請重試或改用文字。"
          : engine.fewWords
            ? "請逐點核對離線辨識結果"
            : "請核對後寫入"),
    );
  }
  try {
    const session = await engine.start({
      text(text, suspects) {
        // Offline speech repeats its text for every block of silence.
        const changed = said !== text.trim();
        said = text.trim();
        // Someone may still say the command that this press already gave.
        if (inner) text = text.replace(spokenWrap, "");
        load(base + " " + text);
        markMissed(text, suspects, kept);
        if (changed) hear();
      },
      ended: (note) => finish(note),
      broken: (message) => finish(message, true),
      paused(planned) {
        if (!planned) play("lost");
        // Android may not let playback recording and recognition share the
        // microphone. If nothing was heard, go on without playback.
        if (!said && /Android/i.test(navigator.userAgent)) stopCapture();
        $("status").textContent = "● 接回中";
        say("語音停了一下，請等提示音再繼續");
        // Numbers may be lost here, so an unfinished face needs a look.
        const c = live && cursor(live.s);
        if (c && !c.wait && (c.left < 3 || live.tail))
          for (const list of [kept, missed]) list.add(c.t.tooth + "-" + c.j);
        paintStream();
      },
      resumed() {
        play("ready");
        $("status").textContent = "● 聆聽中";
        say("已接回，請繼續報數");
      },
      capture,
    });
    if (over) return;
    rec = {
      stop() {
        button.disabled = true;
        say("正在處理剩餘語音…");
        $("nextFace").hidden = true;
        session.stop();
      },
      mark: session.mark,
    };
    if (cancelled) return rec.stop();
    button.disabled = false;
    startListening();
    $("nextFace").hidden = !rec.mark;
    $("status").textContent = "● 聆聽中";
    say(
      engine.fewWords ? "離線報數中，再點一次停止" : "再次點擊停止，核對後寫入",
    );
    play(startTone(inner));
  } catch {
    finish("無法啟動語音，請確認麥克風權限", true);
  }
}
$("mic").onclick = () => (rec ? rec.stop() : begin());

// One key does the whole round, so a foot pedal that sends a key is enough.
// A second one stands in for 下一顆 when offline speech misses it.
const storedKey = (name, fallback) => {
  try {
    const saved = JSON.parse(localStorage.getItem(name));
    if (saved?.key) return saved;
  } catch {}
  return fallback;
};
let pedal = storedKey("perio.key", SPACE),
  marker = storedKey("perio.next", ENTER),
  pressedAt = -1000,
  markedAt = -1000,
  pointer = true;
function markNext() {
  const now = performance.now();
  if (!rec?.mark || now - markedAt < 400) return;
  markedAt = now;
  rec.mark();
}
$("nextFace").onclick = markNext;
const paintKey = () =>
  ($("handsfree").textContent =
    "按鍵與提示音（" +
    keyName(pedal) +
    "，聲音" +
    (isMuted() ? "關" : "開") +
    "）");
paintKey();
function pedalPress() {
  const now = performance.now();
  // Pedals can bounce, and a second press must not confirm an unseen draft.
  if (now - pressedAt < 400) return;
  pressedAt = now;
  const action = press({
    recording: !!rec,
    typed: input.value,
    state: state(),
    draft,
    live,
    doubt,
    fewWords: engines[mode.value].fewWords,
    more: nextOpen(all, q),
  });
  if (action === "stop") return rec.stop();
  if (action === "start") return begin();
  if (action === "confirm") return now - endedAt < 700 || confirmDraft(true);
  play("count");
  if (action === "full") return say("全口都量完了");
  say("還有提醒要看，請核對後點確認寫入");
  preview.scrollIntoView({ block: "center" });
}
addEventListener("pointerdown", () => (pointer = true), true);
addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Tab") pointer = false;
    const marking = !!rec?.mark && sameKey(marker, e);
    if (!(marking || sameKey(pedal, e)) || $("patient").open) return;
    const at = document.activeElement;
    // The same key still types in a field, and still presses a control that was
    // reached with Tab.
    if (at?.matches("input:not([type=checkbox])") && /^(.|Enter)$/.test(e.key))
      return;
    if (!pointer && at?.matches("button,a,select,input")) return;
    if (modal.open && !$("redo")) return;
    e.preventDefault();
    e.stopPropagation();
    swallow = true;
    if (e.repeat) return;
    if (marking) return markNext();
    if (modal.open) return $("redo").disabled || $("redo").click();
    pedalPress();
  },
  true,
);
// Without this the browser would also press the button that was tapped last.
let swallow = false;
addEventListener(
  "keyup",
  (e) => {
    if (swallow && (sameKey(pedal, e) || sameKey(marker, e)))
      e.preventDefault();
    swallow = false;
  },
  true,
);
$("handsfree").onclick = () => {
  if (rec) return;
  dialog(
    '<h2>按鍵與提示音</h2><p>一個鍵就能報完一個象限：按一下開始，再按一下停止。外側報完再按，會直接從內側開始。整個象限報完且沒有提醒時，再按一下就寫入，並標成「未核對」，有空時到「紀錄管理」看過。之後再按一下，會換到下一個象限開始。能當鍵盤用的腳踏板也可以。</p><div class="row"><b id="keyNow"></b><button id="learn">換一個鍵</button></div><p>離線語音沒聽到「下一顆」時，可以在報數中按第二個鍵，或點畫面上的「下一顆」，效果和用說的一樣。</p><div class="row"><b id="nextNow"></b><button id="learnNext">換第二個鍵</button></div><p id="learnNote" role="status"></p><label><input type="checkbox" id="soundOn" /> 播放提示音</label><p>關掉後，語音中斷時還是會出聲。</p><div id="tones"></div>',
  );
  const show = () => {
    $("keyNow").textContent = "目前是 " + keyName(pedal);
    $("nextNow").textContent = "「下一顆」是 " + keyName(marker);
  };
  show();
  let quit;
  const learnKey = (second) => {
    quit?.();
    $("learnNote").textContent = "請踩踏板，或按一下要用的鍵";
    const learn = (e) => {
      if (!modal.open || !$("learn")) return stop();
      if (e.key === "Escape") return stop();
      if (!usableKey(e)) return;
      e.preventDefault();
      e.stopPropagation();
      // Releasing the key must not press the focused button.
      addEventListener("keyup", (up) => up.preventDefault(), {
        capture: true,
        once: true,
      });
      if (sameKey(second ? pedal : marker, e)) {
        $("learnNote").textContent = "兩個鍵不能一樣，請換一個";
        return;
      }
      const key = { key: e.key || e.code, code: e.code || "" };
      if (second) marker = key;
      else pedal = key;
      try {
        localStorage.setItem(
          second ? "perio.next" : "perio.key",
          JSON.stringify(key),
        );
      } catch {}
      stop();
      show();
      paintKey();
      $("learnNote").textContent = "已改成 " + keyName(key);
    };
    const stop = (quit = () => {
      removeEventListener("keydown", learn, true);
      if ($("learnNote")) $("learnNote").textContent = "";
    });
    addEventListener("keydown", learn, true);
  };
  $("learn").onclick = () => learnKey(false);
  $("learnNext").onclick = () => learnKey(true);
  $("soundOn").checked = !isMuted();
  $("soundOn").onchange = () => {
    mute(!$("soundOn").checked);
    paintKey();
  };
  for (const [kind, { name }] of Object.entries(TONES)) {
    const b = document.createElement("button");
    b.textContent = "▷ " + name;
    b.onclick = () => play(kind, 1, true);
    $("tones").append(b);
  }
};
// Changing the scale touches every quadrant, so its undo step keeps them all.
$("scales").onclick = () => {
  if (idle())
    scaleDialog(dialog, all, (next) => {
      undo.push({ q, all });
      all = next;
      modal.close();
      clear();
    });
};
$("way").onclick = () => {
  if (idle())
    wayDialog(dialog, all, (next) => {
      undo.push({ q, all });
      all = next;
      if (whole()) q = quadrantOf(cursor(all[0])?.t.tooth ?? q * 10);
      modal.close();
      clear();
    });
};
$("restNormal").onclick = () => {
  if (idle())
    restDialog(dialog, state(), (s) => {
      modal.close();
      commit(s);
    });
};
$("export").onclick = () => {
  if (!idle()) return;
  dialog(
    "<h2>匯出全口 JSON</h2>" +
      audit(all) +
      '<div id="unchecked"></div>' +
      '<p class="auditNote">標準版照 SOP 的格式，不含出血紀錄和分級標準。' +
      standardLoss(all).join("") +
      '要保留請用完整版。</p><button id="std">SOP v3.0 標準版</button><button class="solid" id="full">含 BOP 完整版</button>',
  );
  jump();
  for (let id of ["std", "full"])
    $(id).onclick = () => {
      let a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob(
          [JSON.stringify(id === "std" ? standard(all) : rows(all), null, 2)],
          { type: "application/json" },
        ),
      );
      a.download =
        (entry === "sample" ? "PerioVoice-sample-" : "PerioVoice-") +
        id +
        ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      modal.close();
    };
};
$("help").onclick = () =>
  dialog(
    "<h2>操作指南 · SOP v3.0</h2><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「分級其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。橘色虛框是少見的數值，請再確認一次，不會擋下寫入。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線語音首次需連線載入約 50 MB，只聽得懂 0–9 和六個口令：「下一顆」「出血」「重來」「返回」（就是繞回）「前往一六」（就是跳到 16）「跳過」。每面說完請接「下一顆」，數量不對會響低音，說「重來」再把那一面報一次就好。沒有出血不要用說的，可能聽成出血，最後按「其餘未出血」。10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」，量到一半才發現也可以說「一二缺牙」。每點先 PD 後 AL，每面三組。每面說完接「下一顆」，數量不對時會停在那一顆，不會往後錯。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。「一一外側遠心改四四」只改一點。「跳到一六」先報別顆，「跳過」留白，「從一三重報」清掉 13 之後的同一側再報。表格任何一格都可以直接點來填。空著的牙面會在換邊時列出來。</p><p>「三六植體」標成植體，第二個數字照存但不當成 AL。「一六外側根叉二」記下入口。「一六內側遠心溢膿」和出血分開記。</p><p>「報法」按鈕可以改成全顎路線，或每點只報 PD。只報 PD 時一面三個數字，有退縮再說「退縮一二一」或「正中退縮二」，牙齦蓋過牙冠說「蓋過三三三」，AL 由程式算。沒報邊緣時 AL 留空。</p><p>麥克風也可以用空白鍵或能當鍵盤用的腳踏板控制，按「按鍵與提示音」可換鍵、試聽或關掉提示音。外側報完再按麥克風，會直接從內側開始。象限寫入後會留在原處，再按一下才換到下一個。用按鍵寫入的象限會標「未核對」，可在「紀錄管理」按「已核對」。出血只要點有出血的位點，再按「其餘未出血」補完已量的位點。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點一下記成 ● 出血，再點一下回到 ○ 未記。− 是未出血，之後才流血的話點一下就改成 ●。「其餘未出血」只補已量過的位點，最後一面量完未滿 10 秒會先等滿。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。「三四出血」是剛報的那一點，若也可能是量過的牙號會標橘框。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>",
  );
// Whether to show the first question. While someone speaks it waits for its tone,
// or half a command would make it flash.
const settled = () =>
  !!live?.asks.length && (!rec || announced.has(miscount(live).id));
function paintStream() {
  const spans = live?.spans || [],
    keys = [...new Set(spans.map((a) => a.n + "-" + a.j))];
  $("stream").hidden = !live;
  $("faces").replaceChildren();
  // While listening, the draft with the whole list is hidden or off screen.
  const aside = rec && live?.aside.at(-1);
  $("setAside").hidden = !aside;
  $("setAside").textContent = aside ? "沒有記錄：「" + aside + "」" : "";
  if (!live) return;
  const c = cursor(live.s);
  const last = spans.at(-1);
  const partial = last && !last.done,
    pd = unitOf(live.s) === 1;
  $("streamLabel").textContent =
    "即時草稿 · " +
    keys.length +
    " 面 · " +
    (rec ? "辨識中" : "點牙位核對") +
    (live.loose.length > 1 && !sideFull(live.s)
      ? " · " + live.loose.length + " 面還沒對齊"
      : "");
  $("suspect").textContent = live.tail
    ? "核對 " + (last?.n ?? c?.t.tooth ?? "") + " 附近"
    : partial
      ? "尚差 " + (2 - last.step) + (pd ? " 個數字" : " 組")
      : live.warn.length
        ? "請看下方提醒"
        : pd
          ? "PD"
          : "PD / AL";
  if (settled())
    $("suspect").textContent =
      askText(live.asks[0]) + (rec ? "停止後" : "") + "待確認";
  if (rec && last)
    timestamp(keys.filter((key) => !heard.has(key) || key === keys.at(-1)));
  if (rec) keys.forEach((k) => heard.add(k));
  let doubtful = false;
  for (const key of keys) {
    const [n, j] = key.split("-").map(Number),
      b = document.createElement("button");
    const t = toothOf(live.s, n),
      order = orderOf(live.s, n, j),
      values = shownFace(t, j);
    const signature = values.map((a) => a.pd + "/" + a.al).join(" ");
    if (rec && values.every((a) => a.pd != null)) {
      if (lastValues.has(key) && lastValues.get(key) !== signature)
        flagged.add(key);
      lastValues.set(key, signature);
    }
    const lost = missed.has(key) || live.broken.includes(key);
    if (flagged.has(key) || lost) {
      b.className = "revised";
      $("suspect").textContent = lost
        ? "可能漏碼，請核對橘框"
        : "辨識有變動，請核對橘框";
    }
    const maybe = live.maybeTooth.find((a) => a.n === n && a.j === j);
    if (maybe) b.classList.add("revised");
    if (values.some((_, p) => odd(values, p))) {
      b.classList.add("revised");
      doubtful = true;
    }
    // Values stay in the order they were read, to compare with what was said.
    b.innerHTML =
      "<b>" +
      n +
      " " +
      side[j] +
      "</b><small>" +
      [order[0], order[2]].map((p) => pos[j ? 2 - p : p][0]).join(" → ") +
      "</small><span>" +
      order
        .map((p) => pairText(t, face(t, j)[p]) + (values[p].bop ? "●" : ""))
        .join("　") +
      "</span>" +
      (maybe ? "<small>也可能是 " + maybe.tooth + " 號牙</small>" : "");
    b.dataset.tooth = n;
    b.disabled = !!rec;
    b.onclick = () => correct(n, j);
    $("faces").append(b);
  }
  if (
    doubtful &&
    !live.tail &&
    !live.asks.length &&
    !flagged.size &&
    !missed.size
  )
    $("suspect").textContent = "數值少見，請再確認橘框";
  $("faces").scrollLeft = $("faces").scrollWidth;
}
let heard = new Set(),
  flagged = new Set(),
  missed = new Set(),
  lastValues = new Map();
function correct(n, j) {
  const entries = live.spans.filter((a) => a.n === n && a.j === j);
  if (!entries.length || entries[0].step !== 0)
    return dialog("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");
  const start = entries[0].offset;
  const unit = unitOf(live.s),
    many = unit === 1 ? "三個數字，例如 323" : "三組，例如 34 34 56";
  const count =
    entries.length * unit +
    (unit === 2 &&
    entries.at(-1).offset + 2 === live.source.length - 1 &&
    /^[0-9]$/.test(live.tail)
      ? 1
      : 0);
  const t = toothOf(live.s, n),
    values = orderOf(live.s, n, j)
      .map((p) => pairText(t, face(t, j)[p]))
      .join("　");
  dialog(
    "<h2>" +
      n +
      " " +
      side[j] +
      " · 單面核對</h2><p>目前 " +
      values +
      '</p><div id="clip"></div><p>若漏碼，請先選這一面實際收到幾碼。剩下的數值會重新配對，請逐顆核對。</p><label>取代 <select id="consume">' +
      [1, 2, 3, 4, 5, 6, 7, 8]
        .map(
          (x) =>
            "<option " +
            (x === count ? "selected" : "") +
            ">" +
            x +
            "</option>",
        )
        .join("") +
      '</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報' +
      many +
      '" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>',
  );
  const a = segment(n + "-" + j);
  if (a) {
    $("clip").textContent = "約略片段 · 依辨識時間定位";
    $("clip").append(a);
  }
  $("consume").onchange = () => {
    $("range").textContent =
      "從 " +
      live.source.slice(start, start + +$("consume").value) +
      " 開始取代";
  };
  $("consume").onchange();
  $("replace").onclick = () => {
    try {
      const next = replaceFace(live, n, j, $("fix").value, +$("consume").value);
      flagged.delete(n + "-" + j);
      missed.delete(n + "-" + j);
      lastValues.delete(n + "-" + j);
      modal.close();
      load(next);
    } catch (e) {
      $("issue").textContent = e.message;
    }
  };
  let session,
    broke,
    ended = false;
  function finish(msg) {
    session = null;
    if (ended) return;
    $("redo").disabled = false;
    $("redo").textContent = "重錄這一面";
    $("replace").disabled = false;
    $("fix").disabled = false;
    if (msg) $("issue").textContent = msg;
  }
  modal.onclose = () => {
    ended = true;
    session?.stop();
    a?.pause();
    modal.onclose = null;
  };
  $("redo").onclick = async () => {
    if (session) {
      session.stop();
      return;
    }
    a?.pause();
    $("issue").textContent = "";
    broke = false;
    $("redo").textContent = "停止";
    $("replace").disabled = true;
    $("fix").disabled = true;
    const update = (t, suspects = []) => {
      if (ended) return;
      $("fix").value = t;
      $("issue").textContent = suspects.length
        ? "有一碼拖得較長，可能是重複的數字少聽到一次，請核對。"
        : "";
    };
    unlock();
    const engine = engines[mode.value];
    try {
      $("redo").disabled = true;
      if (!engine.available()) throw Error();
      if (!engine.ready()) await engine.load();
      if (ended) return;
      const started = await engine.start({
        text: update,
        ended: finish,
        broken(message) {
          if (!ended) play("alarm");
          broke = true;
          finish("語音中斷：" + message);
        },
        paused(planned) {
          if (!planned) play("lost");
          if (!ended) $("issue").textContent = "語音停了一下，請等提示音";
        },
        resumed() {
          play("ready");
          if (!ended) $("issue").textContent = "已接回，請繼續";
        },
      });
      if (broke) return;
      session = started;
      if (ended) return session.stop();
      $("redo").disabled = false;
      play("ready");
    } catch {
      if (!ended) $("redo").disabled = false;
      finish("無法啟動重錄，請手動修正");
    }
  };
}
$("simulate").onclick = () => {
  if (!idle()) return;
  const c = cursor(state()),
    pd = unitOf(state()) === 1;
  if (!c || c.wait) {
    dialog("<h2>請先繞回或切換象限</h2>");
    return;
  }
  let values = [
    "三四",
    "三四",
    "五六出血",
    "二三",
    "三三",
    "四五",
    "六七",
    "二三",
    "三四",
  ].slice(
    0,
    legs(state())
      [c.leg].faces.flatMap((f) => face(f.t, f.j))
      .filter((a) => a.pd === null).length,
  );
  if (pd) values = values.map((v, i) => v[0] + (i % 3 === 2 ? v.slice(2) : ""));
  let i = 0;
  const end = () => {
    clearInterval(timer);
    stopListening();
    voiceHint();
    review();
    play(stopTone({ said: true, draft, doubt }));
    showDraft();
  };
  unlock();
  // The demo reads its own numbers, so the practice text would mislead.
  showReading(false);
  rec = { stop: end };
  presentationAvailable();
  startListening();
  mode.disabled = input.disabled = true;
  $("status").textContent = "示範中";
  say("模擬報數 · 點麥克風停止");
  const timer = setInterval(() => {
    i++;
    load(
      values
        .slice(0, i)
        .map((v, k) => v + (pd ? (k % 3 === 2 ? " " : "") : " "))
        .join(""),
    );
    hear();
    if (i === values.length) end();
  }, 650);
};
const entry = location.pathname.split("/").pop().split(".")[0];
if (entry === "sample") {
  all = fullCase();
  document.querySelector("h1").textContent = "模擬測資";
  $("testLink").textContent = "新紀錄";
  $("testLink").href = "./";
  lab();
}
if (location.protocol === "file:") $("testLink").hidden = true;
const scratchKey = "perio.tab.v1." + location.pathname;
let canSave =
  entry !== "sample" && entry !== "patient" && location.protocol !== "file:";
let savedCopy = "",
  hintTimer;
function syncTab() {
  if (!canSave) return;
  const data = rows(all);
  const empty = JSON.stringify(data) === JSON.stringify(rows(fresh()));
  const value = empty
    ? ""
    : JSON.stringify({
        data,
        q,
        route: all[0].route,
        places: all.map(({ leg, at }) => ({ leg, at })),
        unchecked: all.map((s) => !!s.unchecked),
        loose: all.map(looseOf),
      });
  if (savedCopy === value) return;
  try {
    if (value) sessionStorage.setItem(scratchKey, value);
    else sessionStorage.removeItem(scratchKey);
    savedCopy = value;
    $("saved").textContent = value
      ? "已確認資料暫存於本分頁"
      : "本分頁暫存 · 限模擬資料";
  } catch {
    try {
      sessionStorage.removeItem(scratchKey);
    } catch {}
    savedCopy = "";
    $("saved").textContent = "暫存失敗，請匯出備份";
  }
}
function paintUnchecked() {
  $("unchecked").replaceChildren(
    ...unchecked(all).map((s) => {
      const row = document.createElement("div"),
        look = document.createElement("button"),
        done = document.createElement("button");
      row.className = "row warn";
      look.textContent = "去看";
      look.dataset.jump = s.q || 1;
      done.textContent = "已核對";
      done.onclick = () => {
        const from = q;
        if (!whole()) q = s.q;
        commit({ ...structuredClone(state()), unchecked: false });
        q = from;
        render();
        jump();
      };
      row.append((s.q ? names[s.q - 1] : "全口") + "還沒核對", look, done);
      return row;
    }),
  );
}
function jump() {
  if ($("unchecked")) paintUnchecked();
  modal.querySelectorAll("[data-jump]").forEach(
    (b) =>
      (b.onclick = () => {
        q = picked = +b.dataset.jump;
        modal.close();
        render();
        document.querySelector(".left").scrollIntoView({ block: "start" });
      }),
  );
}
function resetTo(data, quadrant) {
  all = data;
  q = quadrant;
  undo = [];
  modal.close();
  clear();
}
function fileDialog() {
  dialog(
    '<h2>匯入 PerioVoice JSON</h2><p>僅接受本工具的全口格式，檔案在裝置上讀取。請勿使用真實病患資料。</p><input id="recordFile" type="file" accept=".json,application/json"><div id="loadError" role="alert"></div><div id="candidate"></div>',
  );
  const picker = $("recordFile");
  picker.onchange = async () => {
    const f = picker.files[0];
    $("candidate").replaceChildren();
    $("loadError").textContent = "";
    if (!f) return;
    try {
      if (f.size > 500000) throw Error("檔案超過 500 KB。");
      const raw = await f.text();
      if (!picker.isConnected || picker.files[0] !== f) return;
      const imported = arrange(
        readRecord(JSON.parse(raw), [], preferred()),
        all[0].route,
      );
      const a = overview(imported);
      $("candidate").innerHTML =
        "<p>已測 " +
        a.done +
        " / " +
        a.total +
        " 點，缺牙 " +
        a.missing +
        " 顆，BOP 已記 " +
        a.checked +
        " 點。</p>" +
        doubts(imported) +
        '<p>匯入會取代這份紀錄與復原歷史。標準版未包含 BOP，匯入後會顯示未記。外側剛完成時請重新下達繞回。</p><button class="solid" id="acceptFile">確認取代並匯入</button>';
      for (const s of imported) s.unchecked = !isBlank(s);
      $("acceptFile").onclick = () =>
        resetTo(
          imported,
          imported.length === 1
            ? quadrantOf(cursor(imported[0])?.t.tooth ?? 11)
            : (imported.find((s) => cursor(s))?.q ?? 1),
        );
    } catch (e) {
      if (picker.isConnected && picker.files[0] === f)
        $("loadError").textContent =
          e instanceof SyntaxError
            ? "無法解析 JSON，原紀錄未變更。"
            : e.message;
    }
  };
}
function manage() {
  if (!idle()) return;
  dialog(
    "<h2>全口核對</h2>" +
      audit(all) +
      '<div id="unchecked"></div>' +
      '<div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button class="danger" id="resetChart">清空紀錄</button></div><p class="auditNote">只暫存已確認的資料。關閉分頁前請匯出完整版。共用裝置使用後請清空。</p>',
  );
  jump();
  $("saveFile").onclick = () => $("export").click();
  $("importFile").onclick = fileDialog;
  $("resetChart").onclick = () => {
    dialog(
      '<h2>清空本分頁的紀錄？</h2><p>所有象限、暫存與復原歷史將一併清除。需要保留請先匯出完整版。</p><button id="erase" class="danger">確認清空</button>',
    );
    $("erase").onclick = () => resetTo(fresh(), 1);
  };
}
function initTab() {
  if (entry === "sample" || entry === "patient") return;
  $("recordBar").hidden = false;
  $("manage").onclick = manage;
  $("toVoice").onclick = () =>
    document.querySelector(".right").scrollIntoView({ block: "start" });
  $("saved").textContent = canSave
    ? "本分頁暫存 · 限模擬資料"
    : "僅此頁，請匯出備份";
  if (!canSave) return;
  try {
    savedCopy = sessionStorage.getItem(scratchKey) || "";
    if (!savedCopy) return;
    const old = JSON.parse(savedCopy);
    const old4 = readRecord(old.data, [], preferred()),
      restored = arrange(
        old4,
        isRoute(old.route) ? old.route : "sop",
        old.places ?? old.wrapped?.map((v) => (v ? { leg: 1 } : null)),
      );
    const a = overview(restored);
    if (!Number.isInteger(old.q) || old.q < 1 || old.q > 4) throw Error();
    restored.forEach((s, i) => {
      s.unchecked = !!old.unchecked?.[i];
      setLoose(s, old.loose?.[i] ?? []);
    });
    all = restored;
    q = old.q;
    $("saved").textContent = "已復原本分頁的確認資料";
    dialog(
      "<h2>本分頁有先前紀錄</h2><p>已復原 " +
        a.done +
        " / " +
        a.total +
        " 點，停在 Q" +
        q +
        '。未確認草稿與錄音不會復原。請核對後再繼續。</p><button id="resume" class="solid">繼續這份紀錄</button><button id="reviewOld">核對或清空</button>',
    );
    $("resume").onclick = () => modal.close();
    $("reviewOld").onclick = manage;
  } catch {
    canSave = false;
    try {
      sessionStorage.removeItem(scratchKey);
    } catch {}
    $("saved").textContent = "暫存不可用，請匯出備份";
  }
}
initTab();
window.addEventListener("beforeunload", (e) => {
  if (rec || input.value.trim()) {
    e.preventDefault();
    e.returnValue = true;
  }
});

const startView = location.hash.slice(1) || entry;
const tabs = [...$("views").children];
(
  tabs.find((b) => b.dataset.view === startView) ||
  tabs.find((b) => b.dataset.view === "pano")
).click();
window.addEventListener("hashchange", () =>
  tabs.find((b) => b.dataset.view === location.hash.slice(1))?.click(),
);

if (entry === "patient") present(example(), arch, true);
