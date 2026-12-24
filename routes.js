// The orders in which a mouth can be read. A route only says where the next
// number goes. The chart looks the same whichever route filled it.
import { sideName } from "./names.js";
const upper = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28],
  lower = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
export const routes = {
  sop: {
    name: "SOP v3.0 分象限",
    note: "一次一個象限，外側從門牙往後，繞回後內側回到門牙。",
  },
  arch: {
    name: "全顎，下顎先外側",
    note: "上顎外側 18 到 28，內側回來。下顎外側 48 到 38，內側回來。",
  },
  archInner: {
    name: "全顎，下顎先內側",
    note: "上顎外側 18 到 28，內側回來。下顎內側 48 到 38，外側回來。",
  },
};
export const isRoute = (key) => Object.hasOwn(routes, key);
// Sites are read in the direction of travel. Away from the midline that is
// 近心 to 遠心. The inner side is stored from 遠心, so its indexes run the other
// way.
function leg(teeth, j, jaw) {
  return {
    j,
    jaw,
    name: (jaw ?? "") + sideName(j),
    list: teeth.map((n, i) => {
      const before = teeth[i - 1],
        after = teeth[i + 1],
        away =
          after && Math.floor(after / 10) === Math.floor(n / 10)
            ? after > n
            : n > before;
      return { n, order: away !== !!j ? [0, 1, 2] : [2, 1, 0] };
    }),
  };
}
const back = (list) => [...list].reverse();
const cache = new Map();
export function legsOf(key, q) {
  const id = key + q;
  if (!cache.has(id)) {
    const own = Array.from({ length: 8 }, (_, i) => q * 10 + i + 1);
    cache.set(
      id,
      key === "sop"
        ? [leg(own, 0), leg(back(own), 1)]
        : [
            leg(upper, 0, "上顎"),
            leg(back(upper), 1, "上顎"),
            leg(lower, +(key === "archInner"), "下顎"),
            leg(back(lower), +(key !== "archInner"), "下顎"),
          ],
    );
  }
  return cache.get(id);
}
