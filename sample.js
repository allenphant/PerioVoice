import { init, parse, restNormal } from "./engine.js";
import { kinds } from "./scales.js";
import { recognizeClip } from "./offline.js";
import neural from "./bench/neural/result.json";
import synth from "./bench/result.json";

export function fullCase() {
  return [1, 2, 3, 4].map((q) => {
    const missing = [14, 28, 38, 48][q - 1];
    const nums = Array.from({ length: 8 }, (_, i) => q * 10 + i + 1).filter(
      (n) => n !== missing,
    );
    const row = (n, side) =>
      [0, 1, 2]
        .map((i) => {
          const seed = n * 7 + side * 5 + i * 2;
          const pd =
            n === 16 && !side && i === 1
              ? 6
              : n % 10 >= 6
                ? 3 + (seed % 5)
                : 2 + (seed % 3);
          const al = pd + (pd >= 6 ? 3 : seed % 2);
          return (
            pd + "/" + al + (pd >= 5 || seed % 11 === 0 ? "出血" : "未出血")
          );
        })
        .join(" ");
    const s = parse(
      init(q),
      [
        missing + "缺牙",
        ...nums.map((n) => row(n, 0)),
        "繞回",
        ...nums.reverse().map((n) => row(n, 1)),
        q === 1 ? "16根叉一 17動搖度二" : "",
      ].join(" "),
    ).s;
    // The made-up patient was fully examined, so the other teeth are normal.
    return kinds.reduce(restNormal, s);
  });
}
function edits(a, b) {
  let d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (const x of a) {
    const next = [d[0] + 1];
    for (let j = 0; j < b.length; j++)
      next.push(Math.min(d[j + 1] + 1, next[j] + 1, d[j] + +(x !== b[j])));
    d = next;
  }
  return d.at(-1);
}
export function lab() {
  const $ = (id) => document.getElementById(id);
  const clips = [neural, synth].flatMap((list, k) =>
    list.map(({ expected, file }, i) => ({
      expected,
      url: "./clips/" + (k ? "basic" : "neural") + "-" + file,
      label:
        (k ? "eSpeak NG" : "Piper") +
        " · " +
        ["重複", "加速", "長句"][i] +
        " " +
        expected.length +
        " 碼",
    })),
  );
  const panel = document.querySelector(".right");
  panel.hidden = true;
  panel.insertAdjacentHTML(
    "afterend",
    `<article class="lab" data-for="read">
 <h2>全口測資 · 模擬案例</h2>
 <p>28 顆牙，14、28、38、48 缺牙。試點 16 查看出血和根叉，或按「患者展示」查看剖面。</p>
 <hr>
 <h2>合成語音自測</h2>
 <small>獨立數字音檔，與全口案例分開。比對結果不寫入紀錄。</small>
 <select id="clip" aria-label="合成音檔">${clips.map((c) => "<option>" + c.label + "</option>").join("")}</select>
 <audio controls preload="metadata" id="player"></audio>
 <button class="solid" id="testClip">用本機 Vosk 辨識</button>
 <small>首次載入模型約 50 MB，不需麥克風。</small>
 <strong id="score" role="status"></strong>
 <small id="maybe"></small>
 <details open><summary>逐碼核對</summary><div id="truth"></div><div id="heardClip"></div></details>
 </article>`,
  );
  const select = $("clip"),
    run = $("testClip");
  select.onchange = () => {
    const c = clips[select.selectedIndex];
    $("player").src = c.url;
    $("truth").textContent = "原文　" + c.expected;
    $("heardClip").textContent = "";
    $("score").textContent = "";
    $("maybe").textContent = "";
  };
  select.onchange();
  run.onclick = async () => {
    const c = clips[select.selectedIndex];
    run.disabled = select.disabled = true;
    $("score").textContent = "載入模型並辨識中…";
    $("heardClip").textContent = "";
    $("maybe").textContent = "";
    try {
      const { text: heard, suspects } = await recognizeClip(c.url),
        text = heard.replace(/[^零一二三四五六七八九]/g, "");
      $("heardClip").textContent = "辨識　" + (text || "無輸出");
      $("score").textContent =
        "辨識 " + text.length + " 碼 · 編輯距離 " + edits(c.expected, text);
      if (suspects.length)
        $("maybe").textContent =
          "疑似漏碼，請核對：" +
          suspects
            .map((i) => "第 " + (i + 1) + " 碼「" + text[i] + "」")
            .join("、");
    } catch {
      $("score").textContent = "無法完成辨識，請確認網路與可用記憶體後重試。";
    } finally {
      run.disabled = select.disabled = false;
    }
  };
}
