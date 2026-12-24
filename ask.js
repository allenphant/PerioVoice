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
const list = (items) =>
  items
    .map((a) => where(a.depth) + " " + [...String(a.n)].join("/"))
    .join("、");

// Ask what the first unclear phrase means, then send the settled command.
// In "16、17出血" the last number is asked first. If it is a tooth, the number
// before it may be one too, so that is asked next.
export function question(result, send) {
  const { asks } = result,
    [ask] = asks,
    { items } = ask,
    word = (ask.no ? "未" : "") + "出血",
    all = asks.flatMap((a) => a.items),
    places = [],
    box = document.createElement("section");
  box.className = "ask";
  const show = (i) => {
    const { n, depth } = items[i],
      last = i === items.length - 1,
      before = items.slice(0, i).map((a) => a.n);
    box.replaceChildren();
    add(
      box,
      "b",
      last
        ? "「" + ask.label + "」的 " + n + " 是深度，還是 " + n + " 號牙？"
        : "前面的 " + n + " 是深度，還是 " + n + " 號牙？",
    );
    if (last && asks.length > 1)
      add(box, "small", "共 " + asks.length + " 處要確認，先看第一處。");
    if (before.length)
      add(
        box,
        "small",
        n + " 選牙號的話，會接著問前面的 " + before.join("、") + "。",
      );
    if (depth) {
      add(
        box,
        "button",
        (i ? "都是深度，記成 " : "深度，記成 ") + list(items.slice(0, i + 1)),
      ).onclick = () => send(answer(result, [ask], places));
      if (last && asks.length > 1 && all.every((a) => a.depth)) {
        add(box, "button", "全部 " + asks.length + " 處都是深度").onclick =
          () => send(answer(result, asks));
        add(box, "small", list(all));
      }
    }
    add(box, "span", n + " 號牙，請點選" + word + "的位點，可複選");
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
    const save = add(box, "button", "記為 " + n + " 號牙" + word);
    save.disabled = true;
    save.onclick = () => {
      places[i] = [...picked];
      if (i) show(i - 1);
      else send(answer(result, [ask], places));
    };
  };
  show(items.length - 1);
  return box;
}
