// What each mobility and furcation grade means. The same number means different
// things on different scales, so every tooth stores the scale beside the grade.
// null means "not recorded". 0 means "examined and normal".
export const scales = {
  mobility: {
    nhi: {
      name: "健保紀錄表",
      note: "健保表沒有列 0，這裡的 0 代表檢查過、不會搖。",
      grades: [
        [0, "檢查過，不會搖"],
        [1, "已會搖"],
        [2, "頰舌側水平搖動小於 1 mm"],
        [3, "頰舌側水平搖動 1 mm 以上"],
        ["D", "垂直方向可下壓"],
      ],
    },
    miller: {
      name: "Miller",
      note: "和健保表的數字不同，這裡的 3 代表垂直也會動。",
      grades: [
        [0, "檢查過，只有正常的微小晃動"],
        [1, "水平搖動增加，最多 1 mm"],
        [2, "水平搖動超過 1 mm"],
        [3, "水平和垂直都會搖"],
      ],
    },
  },
  furcation: {
    hamp: {
      name: "Hamp",
      note: "依水平探入的深度分級。",
      grades: [
        [0, "檢查過，探不進根叉"],
        [1, "水平探入小於 3 mm"],
        [2, "水平探入 3 mm 以上，沒有貫穿"],
        [3, "貫穿到另一側"],
      ],
    },
    glickman: {
      name: "Glickman",
      note: "依骨頭破壞的程度分級。",
      grades: [
        [0, "檢查過，沒有根叉病變"],
        [1, "只影響軟組織，骨頭流失輕微"],
        [2, "骨頭部分破壞，沒有貫穿"],
        [3, "貫穿，開口被牙齦蓋住"],
        [4, "貫穿，看得到開口"],
      ],
    },
    nhi: {
      name: "健保紀錄表",
      unit: "mm",
      note: "健保表記的是水平深度幾 mm，不是等級。",
      grades: Array.from({ length: 13 }, (_, i) => [
        i,
        i ? "水平探入 " + i + " mm" : "檢查過，探不進根叉",
      ]),
    },
  },
};
export const labels = { mobility: "動搖度", furcation: "根叉" };
export const kinds = Object.keys(labels);
// Used until someone picks another scale. Which one fits is a dentist's call.
export const defaults = { mobility: "nhi", furcation: "hamp" };

// Files from before the scale was stored carry grades 0–3 with no stated meaning.
const unstated = {
  name: "標準未註明",
  note: "舊檔沒有寫用哪一套標準。",
  grades: [0, 1, 2, 3].map((v) => [v, v ? "意思未註明" : "檢查過，正常"]),
};
export const scaleOf = (kind, key) => scales[kind][key] ?? unstated;
export const allows = (kind, key, value) =>
  scaleOf(kind, key).grades.some(([v]) => v === value);

// Short notes for a chart, such as M2 or FI3mm. Normal and unrecorded stay blank.
export const marks = (t) =>
  [
    t.mobility ? "M" + t.mobility : "",
    t.furcation
      ? "FI" +
        t.furcation +
        (scaleOf("furcation", t.furcation_scale).unit ?? "")
      : "",
  ].filter(Boolean);
