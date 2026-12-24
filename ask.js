import { answer } from "./engine.js";
const side = ["外側", "內側"],
  pos = ["近心", "正中", "遠心"];
const add = (parent, tag, textContent, className = "") => {
  const node = Object.assign(document.createElement(tag), {
    textContent,
    className,
  });
  parent.append(node);
  return node;
};
const where = ({ n, j, p }) => n + " " + side[j] + pos[j ? 2 - p : p];
const pair = (n) => [...String(n)].join("/");

// Ask what the first unclear phrase means, then send the settled command.
export function question(result, send) {
  const { asks } = result,
    [ask] = asks,
    word = ask.no ? "未出血" : "出血",
    depths = asks.filter((a) => a.depth),
    box = document.createElement("section");
  box.className = "ask";
  add(box, "b", "「" + ask.text + "」是深度，還是 " + ask.n + " 號牙？");
  if (asks.length > 1)
    add(box, "small", "共 " + asks.length + " 處要確認，先看第一處。");
  if (ask.depth) {
    const [pd, al] = String(ask.n);
    add(
      box,
      "button",
      "深度 PD " + pd + "、AL " + al + "，記在 " + where(ask.depth),
    ).onclick = () => send(answer(result, [ask]));
    if (depths.length > 1) {
      add(box, "button", "這 " + depths.length + " 處都是深度").onclick = () =>
        send(answer(result, depths));
      add(
        box,
        "small",
        depths.map((a) => where(a.depth) + " " + pair(a.n)).join("、"),
      );
    }
  }
  add(box, "span", ask.n + " 號牙，請點選" + word + "的位點，可複選");
  const picked = new Set(),
    grid = add(box, "div", "", "askSites");
  for (const j of side)
    for (const p of pos) {
      const b = add(grid, "button", j + p);
      b.setAttribute("aria-pressed", false);
      b.onclick = () => {
        if (!picked.delete(j + p)) picked.add(j + p);
        b.setAttribute("aria-pressed", picked.has(j + p));
        save.disabled = !picked.size;
      };
    }
  const save = add(box, "button", "記為 " + ask.n + " 號牙" + word);
  save.disabled = true;
  save.onclick = () => send(answer(result, [ask], [...picked]));
  return box;
}
