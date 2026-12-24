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
import { prepare, listen } from "./offline.js";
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
  init,
  parse,
  face,
  fi,
  cursor,
  route,
  setGrade,
  clearTooth,
} from "./engine.js";
import { kinds } from "./scales.js";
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
const state = () => all[q - 1],
  names = ["右上", "左上", "左下", "右下"],
  side = ["外側", "內側"];
function pickTooth(n) {
  if (live && !rec) {
    const match = live.spans.findLast((a) => a.n === n);
    if (match) return correct(n, match.j);
  }
  if (!idle()) return;
  q = Math.floor(n / 10);
  render();
  detail(state().teeth[(n % 10) - 1]);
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
      : "本象限還有草稿，請先確認寫入或取消。";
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
  all[q - 1] = next;
  clear();
}
function clear() {
  $("pendingHint")?.remove();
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
  dialog(
    "<h2>" +
      n +
      " 號牙 · " +
      names[q - 1] +
      "</h2>" +
      (t.is_missing
        ? "已標記缺牙"
        : '<div id="grades"></div><button class="solid" id="save">儲存分級</button>') +
      (state().phase === 0
        ? '<button id="missing">' +
          (t.is_missing ? "恢復牙位" : "標記缺牙") +
          "</button>"
        : "<p>測量開始後，缺牙設定已鎖定。</p>"),
  );
  if (!t.is_missing) {
    let table = document.createElement("table");
    table.style.minWidth = "0";
    table.innerHTML =
      "<tr><th>位點</th><th>PD</th><th>AL</th><th>BOP</th></tr>" +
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
                "</td><td>" +
                (a.al ?? "–") +
                "</td><td>" +
                (a.bop == null ? "–" : a.bop ? "出血" : "未出血") +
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
  if ($("missing"))
    $("missing").onclick = () =>
      change((s) => clearTooth(s, (n % 10) - 1, !t.is_missing));
  if (t.is_missing) return;
  const picked = gradeFields($("grades"), t);
  $("save").onclick = () => {
    const grades = picked();
    change((s) => {
      for (const [kind, grade] of Object.entries(grades))
        setGrade(s.teeth[(n % 10) - 1], kind, grade);
    });
  };
}
function edit(i, j, p, bop) {
  let t = state().teeth[i],
    a = face(t, j)[p],
    c = cursor(state());
  if (bop)
    return change(
      (s) =>
        (face(s.teeth[i], j)[p].bop =
          a.bop === null ? true : a.bop ? false : null),
    );
  if (a.pd === null && (!c || c.wait || c.t !== t || c.j !== j || c.p !== p)) {
    dialog(
      "<h2>尚未到達此位點</h2>請依綠框順序輸入，或於外側完成後說「繞回」。",
    );
    return;
  }
  dialog(
    "<h2>" +
      t.tooth +
      " " +
      side[j] +
      pos[j ? 2 - p : p] +
      '（mm）</h2><form><div class="row">' +
      ["pd", "al"]
        .map(
          (k) =>
            k.toUpperCase() +
            ' <input type="number" required min="0" max="19" id="' +
            k +
            '" value="' +
            (a[k] ?? "") +
            '">',
        )
        .join("") +
      '</div><p id="second" class="warn" role="status"></p><button class="solid">確認</button></form>',
  );
  let asked = "";
  $("pd").focus();
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    let pd = +$("pd").value,
      al = +$("al").value;
    const doubt = odd(
      face(t, j).map((v, k) => (k === p ? { pd, al } : v)),
      p,
    );
    if (doubt && asked !== pd + "/" + al) {
      asked = pd + "/" + al;
      $("second").textContent =
        doubt + "，數值少見。確定的話再按一次就會記錄。";
      return;
    }
    if (a.pd === null) {
      modal.close();
      load(pd + "/" + al);
      return;
    }
    change((s) => Object.assign(face(s.teeth[i], j)[p], { pd, al }));
  };
}
let live = null;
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
    !!rec || !!input.value.trim() || !all.some((s) => s.h.length);
}
$("present").onclick = () => {
  if (idle()) present(all, arch);
};
function render() {
  syncTab();
  presentationAvailable();
  const shown = all.slice();
  if (live) shown[q - 1] = live.s;
  let s = shown[q - 1],
    c = cursor(s),
    n = c?.t.tooth,
    total = shown.reduce((v, a) => v + route(a).length * 6, 0),
    done = shown.reduce((v, a) => v + a.h.length, 0);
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
          q = i + 1;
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
        : !c && entry === "sample" && !s.teeth[5].is_missing
          ? { n: q * 10 + 6, j: 0 }
          : null;
    if (view === "pano")
      paintClinical(
        s,
        focus?.n ?? n ?? s.h.at(-1)?.n ?? q * 10 + 1,
        focus?.j ?? c?.j ?? s.h.at(-1)?.j ?? 0,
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
  $("target").innerHTML = c
    ? "<strong>" +
      n +
      "</strong><div><b>" +
      (live && !c.wait ? "下一點 · " : "") +
      names[q - 1] +
      " · " +
      side[c.j] +
      " · " +
      (c.wait ? "等待繞回" : pos[c.j ? 2 - c.p : c.p]) +
      "</b><br><small>" +
      (s.phase === 0
        ? "可先宣告缺牙，或直接報數"
        : c.wait
          ? "說「繞回」切換至" + side[1]
          : (c.j ? "遠心 → 正中 → 近心" : "近心 → 正中 → 遠心") +
            "　PD / AL · 綠框" +
            (movesLeft(q, c.j) ? "往左 ←" : "往右 →")) +
      "</small></div>" +
      heardLast() +
      '<div class="sp"></div><button id="info">' +
      (s.phase ? "牙位詳情" : "設定缺牙") +
      "</button>"
    : "<b>本象限已完成 · 可補註或切換象限</b>" + heardLast();
  if (live && view === "pano" && live.spans.length) {
    const label = document.querySelector("#magnify .readings b");
    if (label) label.prepend("草稿 · ");
  }
  if (c)
    $("info").onclick = () => {
      if (!idle()) return;
      if (s.phase) return detail(c.t);
      dialog(
        "<h2>設定缺牙 · " +
          names[q - 1] +
          '</h2>選取缺牙牙位<div class="opts">' +
          teethAcross(s)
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
            const i = (b.dataset.tooth % 10) - 1;
            if (b.classList.contains("solid")) clearTooth(a, i, true);
            else a.teeth[i].is_missing = false;
          }),
        );
    };
  $("undo").disabled = !undo.length || !!rec || !!input.value.trim();
  $("back").disabled = !s.h.length;
  $("wrap").disabled = !c?.wait;
  $("qname").textContent = names[q - 1] + " Q" + q;
  const cols = (fn) => teethAcross(s).map(fn).join("");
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
        (t.is_missing ? " 缺牙" : "") +
        "</th>",
    ) +
    "</tr>";
  for (let j of [0, 1]) {
    html +=
      '<tr><th rowspan="4">' +
      side[j] +
      "</th><th>位點</th>" +
      cols(() =>
        sitesAcross(q, j)
          .map((p) => "<th>" + pos[j ? 2 - p : p] + "</th>")
          .join(""),
      ) +
      "</tr>";
    for (let k of ["pd", "al", "bop"])
      html +=
        "<tr><th>" +
        k.toUpperCase() +
        "</th>" +
        cols((t) =>
          t.is_missing
            ? '<td colspan="3">×</td>'
            : sitesAcross(q, j)
                .map((p) => [face(t, j)[p], p])
                .map(
                  ([a, p]) =>
                    '<td class="' +
                    (t === c?.t && !c.wait && j === c.j && p === c.p
                      ? "cursor"
                      : "") +
                    '"><button class="' +
                    (k === "bop" && a.bop
                      ? "red"
                      : a[k] != null
                        ? "filled"
                        : "") +
                    (k !== "bop" && odd(face(t, j), p)
                      ? ' odd" title="請再確認：' + odd(face(t, j), p)
                      : "") +
                    '" data-edit="' +
                    [(t.tooth % 10) - 1, j, p, +(k === "bop")].join() +
                    '">' +
                    (k === "bop"
                      ? a.bop
                        ? "●"
                        : a.bop === false
                          ? "−"
                          : "○"
                      : (a[k] ?? "–")) +
                    "</button></td>",
                )
                .join(""),
        ) +
        "</tr>";
  }
  for (let k of kinds)
    html +=
      '<tr><th colspan="2">' +
      gradeHeading(s, k) +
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
      (b) => (b.onclick = () => idle() && detail(s.teeth[b.dataset.i - 1])),
    );
  $("grid")
    .querySelectorAll("[data-edit]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          idle() && edit(...b.dataset.edit.split(",").map(Number))),
    );
  $("qname").textContent += live ? " · 未寫入" : "";
  paintStream();
  let examples =
    s.phase === 0
      ? [q + "4、" + q + "8缺牙", "三四 三四 五六", "三四出血"]
      : s.phase === 3
        ? [q + "7動搖度二", q + "6根叉一"]
        : ["三四 三四 五六", "三四出血", "重來"];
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
    values = face(live.s.teeth[(n % 10) - 1], j),
    a = values[p];
  return (
    '<div class="got' +
    (odd(values, p) ? " odd" : "") +
    '"><small>剛收到 ' +
    n +
    " " +
    side[j] +
    pos[j ? 2 - p : p] +
    "</small><b>" +
    a.pd +
    "/" +
    a.al +
    (a.bop ? '<i class="red">●</i>' : "") +
    "</b></div>"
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
  if (!input.value.trim()) {
    if (!rec) showReading(false);
    render();
    return;
  }
  const line = (str, cls = "") =>
    preview.append(
      Object.assign(document.createElement("div"), {
        textContent: str,
        className: cls,
      }),
    );
  try {
    live = draft = parse(state(), input.value);
    line(draft.log.join("　"));
    if (draft.s.h.length > state().h.length) {
      const c = cursor(draft.s);
      line(
        "本批新增 " +
          (draft.s.h.length - state().h.length) +
          " 點 · " +
          (!c
            ? "本象限完成"
            : c.wait
              ? side[0] + "完成"
              : "下一點 " +
                c.t.tooth +
                " " +
                side[c.j] +
                pos[c.j ? 2 - c.p : c.p]),
      );
      if (c && !c.wait && c.p)
        line("本面尚差 " + (3 - c.p) + " 組，請確認有無漏報。", "warn");
    }
    draft.warn.forEach((w) => line(w, "warn"));
    for (const { n, j, p } of draft.spans) {
      const values = face(draft.s.teeth[(n % 10) - 1], j),
        a = values[p],
        doubt = odd(values, p);
      if (doubt)
        line(
          "請再確認 " +
            n +
            " " +
            side[j] +
            pos[j ? 2 - p : p] +
            " " +
            a.pd +
            "/" +
            a.al +
            "：" +
            doubt +
            "。沒錯就直接寫入。",
          "warn",
        );
    }
    if (
      draft.spans.some(({ offset }) =>
        /^1[0-9]/.test(draft.marked.slice(offset, offset + 2)),
      )
    )
      line("請核對分組，兩位數請用 10/11 或「十、十一」。", "warn");
  } catch (e) {
    live = e.prefix || null;
    if (!rec && live?.asks.length)
      preview.append(
        question(live, (text) => {
          lastValues.clear();
          load(text);
        }),
      );
    else
      line(rec && live?.tail?.length === 1 ? "等待下一碼…" : e.message, "warn");
  }
  if (live?.aside.length)
    line(
      "放旁邊沒有記錄：" + live.aside.map((a) => "「" + a + "」").join("、"),
      "aside",
    );
  render();
  if (!rec && draft && flagged.size)
    line("語音曾修訂已完成的牙面，請先核對橘框。", "warn");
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
    b.onclick = () => {
      if (!rec && draft) commit(draft.s);
    };
    row.append(b);
    if (cursor(draft.s)?.wait && !rec) {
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
    all[q - 1] = a.s;
    if (a.all) all = a.all;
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
  let s = state(),
    a = "三四 三四 五六",
    b = "四五 三四 三三";
  if (!s.phase && !s.teeth.some((t) => t.is_missing))
    load(q + "4、" + q + "8缺牙 " + a + "出血");
  else if (!cursor(s)) load((route(s).at(-1)?.tooth ?? q + "7") + "動搖度二");
  else if (cursor(s).wait) load("繞回 " + b);
  else
    load(
      Array.from(
        { length: route(s).length * (s.phase === 2 ? 6 : 3) - s.h.length },
        (_, i) => (s.phase === 2 ? b : a).split(" ")[i % 3],
      ).join(" "),
    );
};
const mode = $("asr"),
  notice = document.querySelector(".privacy");
const webNotice = notice.textContent;
let ready = false;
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
  if (!matchMedia("(max-width:930px)").matches) return;
  requestAnimationFrame(() => {
    if ($("voice").classList.contains("live") !== active) return;
    document
      .querySelector(active ? ".panels" : ".right")
      .scrollIntoView({ block: "start" });
  });
}
function voiceHint() {
  const local = mode.value === "local";
  notice.textContent = local
    ? "只唸 0–9 單碼，口令與兩位數請手填 · 限模擬資料"
    : webNotice;
  $("speak").textContent =
    local && !ready ? "點麥克風載入離線包（約 50 MB）" : "點擊麥克風開始報數";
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
// Turn positions in the spoken digits into the tooth faces they were read as.
function markMissed(spoken, suspects) {
  if (!live) return;
  const before = missed.size,
    start = live.source.length - spoken.length;
  for (const i of suspects) {
    const a = live.spans.find(
      ({ offset }) => start + i >= offset && start + i < offset + 2,
    );
    if (a) missed.add(a.n + "-" + a.j);
  }
  if (missed.size !== before) paintStream();
}
async function localMic() {
  showReading(true);
  const button = $("mic");
  button.disabled = mode.disabled = true;
  if (!ready) {
    $("speak").textContent = "正在載入中文模型…";
    try {
      await prepare();
      ready = true;
      $("speak").textContent = "離線模型就緒，再點一次開始報數";
    } catch {
      showReading(false);
      $("speak").textContent = "模型載入失敗，請確認網路與裝置空間";
    } finally {
      mode.disabled = button.disabled = false;
    }
    return;
  }
  const base = input.value;
  input.disabled = true;
  rec = { stop() {} };
  presentationAvailable();
  review();
  function done(error) {
    stopCapture();
    rec = null;
    mode.disabled = input.disabled = button.disabled = false;
    recordingLayout(false);
    $("status").textContent = "● 待命中";
    $("speak").textContent = error || "請逐點核對離線辨識結果";
    review();
  }
  try {
    $("speak").textContent = "正在啟動麥克風…";
    const session = await listen(
      (t, suspects) => {
        load(base + " " + t);
        markMissed(t, suspects);
      },
      done,
      capture,
    );
    if (!rec) {
      session.stop();
      return;
    }
    rec = {
      stop() {
        button.disabled = true;
        $("speak").textContent = "正在處理剩餘語音…";
        session.stop();
      },
    };
    button.disabled = false;
    recordingLayout(true);
    $("status").textContent = "● 聆聽中";
    $("speak").textContent = "離線報數中，再點一次停止";
  } catch {
    done("無法使用離線語音，請確認麥克風權限");
  }
}
$("mic").onclick = () => {
  if (rec) {
    rec.stop();
    return;
  }
  if (mode.value === "local") return localMic();
  let SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    $("speak").textContent = "瀏覽器不支援語音，請使用文字或範例";
    return;
  }
  showReading(true);
  const r = (rec = new SR()),
    base = input.value;
  mode.disabled = true;
  presentationAvailable();
  r.lang = "zh-TW";
  r.continuous = true;
  r.interimResults = true;
  let err = "",
    finalText = base;
  r.onresult = (e) => {
    if (rec !== r) return;
    const parts = Array.from(e.results);
    finalText =
      base +
      " " +
      parts
        .filter((x) => x.isFinal)
        .map((x) => x[0].transcript)
        .join(" ");
    load(base + " " + parts.map((x) => x[0].transcript).join(" "));
  };
  r.onerror = (e) => (err = "語音未完成（" + e.error + "），請核對或改用文字");
  r.onend = () => {
    if (rec !== r) return;
    stopCapture();
    mode.disabled = false;
    if (!input.value.trim()) err = err || "沒有收到語音，請重試或改用文字。";
    if (input.value !== finalText.trim())
      err = err || "保留未定稿語音，請逐點核對";
    else input.value = finalText.trim();
    rec = null;
    input.disabled = false;
    recordingLayout(false);
    $("status").textContent = "●　待命中";
    $("speak").textContent = err || "點擊麥克風開始報數";
    review();
  };
  input.disabled = true;
  recordingLayout(true);
  $("speak").textContent = "再次點擊停止，核對後寫入";
  $("status").textContent = "●　聆聽中";
  review();
  try {
    r.start();
    navigator.mediaDevices
      ?.getUserMedia({ audio: true })
      .then((stream) => {
        if (rec === r) capture(stream, true);
        else stream.getTracks().forEach((t) => t.stop());
      })
      .catch(() => {
        $("speak").textContent = "無法回放，仍可進行辨識";
      });
  } catch {
    err = "無法啟動語音，請改用手動輸入";
    r.onend();
  }
};
// Changing the scale touches every quadrant, so its undo step keeps them all.
$("scales").onclick = () => {
  if (idle())
    scaleDialog(dialog, all, (next) => {
      undo.push({ q, s: state(), all });
      all = next;
      modal.close();
      clear();
    });
};
$("rest").onclick = () => {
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
    "<h2>操作指南 · SOP v3.0</h2><p>確認寫入後，按「患者展示」以唯讀方式查看已量測的牙面。每顆牙先顯示探診深度最深的已測點，點其他格即可切換。選「牙根透視」看牙根，點同一按鈕可回正。點雲由牙面等高線上的點組成。象限判讀表顯示 PD 數字、獨立 BOP 與 AL 藍線。AL 向下遞增，缺測處斷線。可左右滑動並切換內外側，PD 門檻同步調整全口展開的 PD 彩點及判讀表，僅供視覺提示。M、FI 是單牙級別，紀錄表的「分級標準」寫出每一級的意思，也可以換標準。沒檢查的動搖度和根叉是「未記」，0 代表檢查過而且正常，都檢查完可按「其餘正常」一次補上。全口展開依 FDI 排列上下顎，報數時放大最近一顆。全站的牙位都像面對患者，左邊是患者的右側。報數順序由綠框的移動表示，畫面不會跟著改排列。只有即時草稿的小卡照報的順序排，方便和聽到的話對照。橘色虛框是少見的數值，請再確認一次，不會擋下寫入。<br/>「試看逐牙報數」模擬逐點即時更新。停止後點草稿上的牙位可回放與重錄，錄音在確認、取消或重整時清除。回放依辨識回傳時間粗估。若漏碼，請核對重錄取代的碼數，避免後面錯位。</p><p>線框、X 光感、分層可切換 PD／AL，以毫米區間著色，僅為量測分布示意。紅圈表示出血，× 表示缺牙。點牙位核對數值。</p><p>瀏覽器語音可能送至雲端。離線數字模式首次需連線載入約 50 MB，僅支援逐碼念 0–9，請分外側、內側錄音。口令及 10 以上數值請手填。若瀏覽器清除快取，需重新連線載入。</p><p>連按「範例演示」和「確認寫入」，逐步體驗缺牙、外側、繞回、內側與補註。每次只處理目前象限。</p><p>先說「一四、一八缺牙」。每點先 PD 後 AL，每面三組。可分批說「三四 三四 五六」。10–19 請說「十、十一」或打 10/11。阿拉伯數字連寫預設逐碼拆解，務必核對。</p><p>外側由門牙向後，完成後說「繞回」。內側反向回門牙。「重來」或「上一顆」清除最近一面，未滿三點則重填當面。可按復原。</p><p>「三四出血」或「一六外側近心出血」。外側也可以說頰側、唇側或 buccal，內側也可以說顎側、舌側、palatal 或 lingual，出血也可以說 BOP，沒出血可以說「未出血」。新的一批先說「出血」，會記在前一批最後一點。報完一面可以說「遠心出血」或「都出血」。「不對」後面接新的數字，等於重報最近一面。閒話會放旁邊，不記錄。若數字剛好是目前象限的牙號，例如 Q1 的「一六出血」，會先問是牙號還是深度。打 1/6出血 則直接記為深度。表格 BOP 點選循環 ○ 未記、● 出血、− 未出血。點牙齒可改分級。例「一七動搖度二」「一六根叉一」。FI 暫開放大臼齒與 14、24。</p><p>Chrome / Edge 語音服務依裝置而異，請勿使用真實病患資料。</p>",
  );
function paintStream() {
  const spans = live?.spans || [],
    keys = [...new Set(spans.map((a) => a.n + "-" + a.j))];
  $("stream").hidden = !live;
  $("faces").replaceChildren();
  if (!live) return;
  const c = cursor(live.s);
  const last = spans.at(-1);
  const partial = last && last.p !== 2;
  $("streamLabel").textContent =
    "即時草稿 · " + keys.length + " 面 · " + (rec ? "辨識中" : "點牙位核對");
  $("suspect").textContent = live.tail
    ? "核對 " + (last?.n ?? c?.t.tooth ?? "") + " 附近"
    : partial
      ? "尚差 " + (2 - last.p) + " 組"
      : live.warn.length
        ? "請看下方提醒"
        : "PD / AL";
  if (live.asks.length)
    $("suspect").textContent =
      "「" + live.asks[0].label + "」" + (rec ? "停止後" : "") + "待確認";
  if (rec && last)
    timestamp(keys.filter((key) => !heard.has(key) || key === keys.at(-1)));
  if (rec) keys.forEach((k) => heard.add(k));
  let doubtful = false;
  for (const key of keys) {
    const [n, j] = key.split("-").map(Number),
      b = document.createElement("button");
    const values = face(live.s.teeth[(n % 10) - 1], j);
    const signature = values.map((a) => a.pd + "/" + a.al).join(" ");
    if (rec && values.every((a) => a.pd != null)) {
      if (lastValues.has(key) && lastValues.get(key) !== signature)
        flagged.add(key);
      lastValues.set(key, signature);
    }
    if (flagged.has(key) || missed.has(key)) {
      b.className = "revised";
      $("suspect").textContent = missed.has(key)
        ? "可能漏碼，請核對橘框"
        : "辨識有變動，請核對橘框";
    }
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
      (j ? "遠 → 近" : "近 → 遠") +
      "</small><span>" +
      values
        .map((a) =>
          a.pd == null ? "·" : a.pd + "/" + a.al + (a.bop ? "●" : ""),
        )
        .join("　") +
      "</span>";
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
  if (!entries.length || entries[0].p !== 0)
    return dialog("<h2>跨批次位點</h2>請核對原文，確認後點表格修正。");
  const start = entries[0].offset;
  const count =
    entries.length * 2 +
    (entries.at(-1).offset + 2 === live.source.length - 1 &&
    /^[0-9]$/.test(live.tail)
      ? 1
      : 0);
  const values = face(live.s.teeth[(n % 10) - 1], j)
    .map((a) => (a.pd == null ? "–" : a.pd + "/" + a.al))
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
      '</select> 碼</label> <small id="range"></small><input id="fix" placeholder="重新報三組，例如 34 34 56" aria-label="重填數值"><div class="row"><button id="redo">重錄這一面</button><button id="replace" class="solid">更新草稿</button></div><div id="issue" class="warn"></div>',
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
    ended = false;
  function finish(msg) {
    session = null;
    if (ended) return;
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
    try {
      if (mode.value === "local") {
        $("redo").disabled = true;
        await prepare();
        if (ended) return;
        session = await listen(update, finish);
        if (ended) session.stop();
        else $("redo").disabled = false;
      } else {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        session = new SR();
        session.lang = "zh-TW";
        session.interimResults = true;
        session.continuous = true;
        session.onresult = (e) =>
          update(Array.from(e.results, (x) => x[0].transcript).join(" "));
        session.onerror = () => {
          if (!ended) $("issue").textContent = "辨識未完成，請手動修正";
        };
        session.onend = () => finish();
        session.start();
      }
    } catch {
      if (!ended) $("redo").disabled = false;
      finish("無法啟動重錄，請手動修正");
    }
  };
}
$("simulate").onclick = () => {
  if (!idle()) return;
  const c = cursor(state());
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
  ].slice(0, route(state()).length * (c.j ? 6 : 3) - state().h.length);
  let i = 0;
  const end = () => {
    recordingLayout(false);
    clearInterval(timer);
    rec = null;
    mode.disabled = input.disabled = false;
    $("status").textContent = "● 待命中";
    voiceHint();
    review();
  };
  // The demo reads its own numbers, so the practice text would mislead.
  showReading(false);
  rec = { stop: end };
  presentationAvailable();
  recordingLayout(true);
  mode.disabled = input.disabled = true;
  $("status").textContent = "示範中";
  $("speak").textContent = "模擬報數 · 點麥克風停止";
  const timer = setInterval(() => {
    load(values.slice(0, ++i).join(" "));
    if (i === values.length) end();
  }, 650);
};
$("mic").addEventListener(
  "click",
  () => {
    heard.clear();
  },
  true,
);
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
    : JSON.stringify({ data, q, wrapped: all.map((s) => s.phase === 2) });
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
function jump() {
  modal.querySelectorAll("[data-jump]").forEach(
    (b) =>
      (b.onclick = () => {
        q = +b.dataset.jump;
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
      const imported = readRecord(JSON.parse(raw), [], preferred());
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
      $("acceptFile").onclick = () =>
        resetTo(imported, imported.find((s) => cursor(s))?.q ?? 1);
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
    const restored = readRecord(old.data, old.wrapped, preferred());
    const a = overview(restored);
    if (!Number.isInteger(old.q) || old.q < 1 || old.q > 4) throw Error();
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
