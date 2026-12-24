// How a chart is read aloud: the route through the mouth and what is said at each
// site. SOP v3.0 is the default. Both choices are remembered on this device.
import { arrange, reportOf } from "./chart.js";
import { isRoute, routes } from "./routes.js";
const storeKey = "perio.way";
export const reports = {
  pair: {
    name: "每點報 PD、AL",
    note: "SOP v3.0 的報法，一面六個數字。AL 照報的存。",
  },
  pd: {
    name: "每點只報 PD",
    note: "一面三個數字。有退縮才加報，例如「三二三 退縮一二一」，AL 由程式算。沒報牙齦邊緣時 AL 留空。",
  },
};
export function preferredWay() {
  const way = { route: "sop", report: "pair" };
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey)) ?? {};
    if (isRoute(saved.route)) way.route = saved.route;
    if (Object.hasOwn(reports, saved.report)) way.report = saved.report;
  } catch {}
  return way;
}
export const wayName = (all) =>
  routes[all[0].route].name + "，" + reports[reportOf(all[0])].name;
export function wayDialog(dialog, all, done) {
  const now = { route: all[0].route, report: reportOf(all[0]) },
    locked = all.some((s) => s.h.length);
  const options = (kind, list) =>
    Object.entries(list)
      .map(
        ([key, { name, note }]) =>
          '<label class="way"><input type="radio" name="' +
          kind +
          '" value="' +
          key +
          '"' +
          (key === now[kind] ? " checked" : "") +
          (kind === "report" && locked ? " disabled" : "") +
          "/><span><b>" +
          name +
          "</b><small>" +
          note +
          "</small></span></label>",
      )
      .join("");
  dialog(
    "<h2>報法</h2><p>預設照 SOP v3.0。其他選項由 AI 提出，還沒有牙醫確認。</p><h3>順序</h3>" +
      options("route", routes) +
      "<p>換順序不會動到已經記好的數字。</p><h3>每點報什麼</h3>" +
      options("report", reports) +
      (locked
        ? "<p>這份紀錄已經有數字，中途不能換。同一串數字在兩種報法裡意思不同。</p>"
        : "") +
      '<button class="solid" id="useWay">套用</button>',
  );
  const box = document.getElementById("modal"),
    chosen = (kind) => box.querySelector('[name="' + kind + '"]:checked').value;
  document.getElementById("useWay").onclick = () => {
    const way = { route: chosen("route"), report: chosen("report") };
    try {
      localStorage.setItem(storeKey, JSON.stringify(way));
    } catch {}
    if (way.route === now.route && way.report === now.report)
      return box.close();
    const next = structuredClone(all);
    if (way.report !== now.report)
      for (const t of next.flatMap((s) => s.teeth)) t.report = way.report;
    done(arrange(next, way.route));
  };
}
