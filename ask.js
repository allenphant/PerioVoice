import { answer } from "./engine.js";
import { sideName, siteName, sitesAcross } from "./names.js";
const add = (parent, tag, textContent, className = "") => {
  const node = Object.assign(document.createElement(tag), {
    textContent,
    className,
  });
  parent.append(node);
  return node;
};
const quadrant = (n) => Math.floor(n / 10);
const where = ({ n, j, p }) => n + " " + sideName(j) + siteName(j, p);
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
    word = (ask.no ? "未" : "") + (ask.what ?? "出血"),
    all = asks.flatMap((a) => a.items),
    places = [],
    box = document.createElement("section");
  box.className = "ask";
  // Questions about the wording come with ready commands to pick from.
  if (ask.choices) {
    add(box, "b", ask.note);
    if (ask.at)
      add(box, "small", "停在 " + ask.at.n + " " + sideName(ask.at.j));
    else if (ask.label) add(box, "small", "聽到的是「" + ask.label + "」");
    for (const { label, text } of ask.choices)
      add(box, "button", label).onclick = () => send(text);
    return box;
  }
  const show = (i) => {
    const { n, depth } = items[i],
      last = i === items.length - 1,
      before = items.slice(0, i).map((a) => a.n);
    box.replaceChildren();
    add(
      box,
      "b",
      last && !depth
        ? n + " 號牙哪裡" + word + "？"
        : last
          ? "「" + ask.label + "」的 " + n + " 是深度，還是 " + n + " 號牙？"
          : "前面的 " + n + " 是深度，還是 " + n + " 號牙？",
    );
    if (last && asks.length > 1)
      add(box, "small", "共 " + asks.length + " 處要確認，先看第一處。");
    if (before.length)
      add(
        box,
        "small",
        (depth ? n + " 選牙號的話，" : "") +
          "會接著問前面的 " +
          before.join("、") +
          "。",
      );
    if (depth) {
      add(
        box,
        "button",
        (i ? "都是深度，記成 " : "深度，記成 ") + list(items.slice(0, i + 1)),
      ).onclick = () => send(answer(result, [ask], places));
      if (
        last &&
        asks.length > 1 &&
        asks.every((a) => a.items.length) &&
        all.every((a) => a.depth)
      ) {
        add(box, "button", "全部 " + asks.length + " 處都是深度").onclick =
          () => send(answer(result, asks));
        add(box, "small", list(all));
      }
    }
    add(box, "span", n + " 號牙，請點選" + word + "的位點，可複選");
    const picked = new Set(),
      grid = add(box, "div", "", "askSites");
    for (const j of [0, 1])
      for (const p of sitesAcross(quadrant(n), j)) {
        const site = sideName(j) + siteName(j, p),
          b = add(grid, "button", site);
        b.setAttribute("aria-pressed", false);
        b.onclick = () => {
          if (!picked.delete(site)) picked.add(site);
          b.setAttribute("aria-pressed", picked.has(site));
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
