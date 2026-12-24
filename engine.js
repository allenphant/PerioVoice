import { positions, sideName, siteName } from "./names.js";
import { canonical } from "./words.js";
import { allows, defaults, kinds, labels, scaleOf } from "./scales.js";
export const sides = ["buccal", "lingual"],
  sites = ["mesial", "mid", "distal"];
export function init(q) {
  return {
    q,
    phase: 0,
    h: [],
    teeth: Array.from({ length: 8 }, (_, i) => ({
      quadrant: q,
      tooth: 10 * q + i + 1,
      is_missing: false,
      mobility: null,
      mobility_scale: defaults.mobility,
      furcation: null,
      furcation_scale: defaults.furcation,
      measurements: Object.fromEntries(
        sides.map((k, j) => [
          k,
          (j ? [...sites].reverse() : sites).map((site) => ({
            site,
            pd: null,
            al: null,
            bop: null,
          })),
        ]),
      ),
    })),
  };
}
export const route = (s) => s.teeth.filter((t) => !t.is_missing);
export function cursor(s) {
  let r = route(s),
    n = s.h.length;
  if (!r.length || n >= r.length * 6) return null;
  let j = +(s.phase >= 2),
    i = Math.floor(n / 3);
  return {
    t: r[j ? 2 * r.length - 1 - i : Math.min(i, r.length - 1)],
    j,
    p: n % 3,
    wait: !j && n === 3 * r.length,
  };
}
export const face = (t, j) => t.measurements[sides[j]];
export const fi = (t) => t.tooth % 10 >= 6 || [14, 24].includes(t.tooth);
function check(ok, msg) {
  if (!ok) throw Error(msg);
}
export function setGrade(t, kind, value) {
  t[kind] = value;
  // An old file's 0 stops being in doubt once someone records a grade.
  const left = t.unsure?.filter((k) => k !== kind);
  if (left?.length) t.unsure = left;
  else delete t.unsure;
}
// Present teeth that still have no grade. Furcation only counts where it applies.
export const ungraded = (s, kind) =>
  route(s).filter((t) => t[kind] === null && (kind === "mobility" || fi(t)));
export function restNormal(s, kind) {
  for (const t of ungraded(s, kind)) setGrade(t, kind, 0);
  return s;
}
// Empty the tooth but keep the scales the rest of the chart uses.
export function clearTooth(s, i, missing) {
  const { mobility_scale, furcation_scale } = s.teeth[i];
  s.teeth[i] = Object.assign(init(s.q).teeth[i], {
    mobility_scale,
    furcation_scale,
    is_missing: missing,
  });
}
// Fullwidth digits mark values typed as PD/AL with a slash, one character each.
const full = (str) =>
    str.replace(/[0-9]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0)),
  half = (str) =>
    str.replace(/[０-９]/g, (c) =>
      String.fromCharCode(c.charCodeAt(0) - 0xfee0),
    );
export function parse(state, raw) {
  let s = structuredClone(state),
    log = [],
    warn = [],
    asks = [];
  // Bleeding said first in a batch belongs to the last site already stored.
  const before = s.h.at(-1);
  let last = before ? face(tooth(before.n), before.j)[before.p] : null;
  const wide = (n) => String.fromCharCode(0x2460 + Number(n) - 10);
  const value = (c) =>
    c.charCodeAt(0) >= 0x2460 ? c.charCodeAt(0) - 0x2460 + 10 : Number(c);
  raw = canonical(
    raw.replace(/[０-９／]/g, (c) =>
      String.fromCharCode(c.charCodeAt(0) - 0xfee0),
    ),
  );
  for (const [, a, b] of raw.matchAll(/(\d+)\s*\/\s*(\d+)/g)) {
    check(
      [a, b].every((v) => /^(?:1[0-9]|[0-9])$/.test(v)),
      "PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。",
    );
  }
  const marked = raw
    .replace(
      /(1[0-9]|[0-9])\s*\/\s*(1[0-9]|[0-9])/g,
      (_, a, b) =>
        (a >= 10 ? wide(a) : full(a)) + (b >= 10 ? wide(b) : full(b)),
    )
    .replace(/動搖度?|动摇度?|mobility|搖|摇/g, "M")
    .replace(/根叉|分叉|根岔|fi/g, "F")
    .replace(/绕回|繞迴/g, "繞回")
    .replace(/重来/g, "重來")
    .replace(/上[一1]颗|上1顆/g, "上一顆")
    .replace(/上一顆|重來/g, "R")
    .replace(
      /零|〇|一|二|兩|三|四|五|六|七|八|九|幺/g,
      (c) => "0012234567891"["零〇一二兩三四五六七八九幺".indexOf(c)],
    )
    .replace(/十([0-9]?)/g, (_, d) => wide(10 + Number(d)))
    .replace(/([MF])正常/g, (_, c) => c + "0")
    .replace(/([MF][0-9d①-⑩])[度級级]/g, "$1")
    .replace(/[嗯恩呃啊，。\s、,；;！!？?]/g, "");
  function tooth(n) {
    let t = s.teeth.find((t) => t.tooth === +n);
    check(t, "請確認目前象限與牙位 " + n);
    return t;
  }
  const present = (n) => {
    let t = tooth(n);
    check(!t.is_missing, n + " 已標記缺牙");
    return t;
  };
  const source = half(marked),
    spans = [];
  let str = source;
  // A bare pair that names a present tooth, such as 16. With a slash it is a depth.
  const toothLike = (at) =>
    !/^[０-９]{2}/.test(marked.slice(at)) &&
    route(s).some((t) => String(t.tooth) === source.slice(at, at + 2));
  // "16出血" and "16、17出血" can list teeth or give PD/AL. Only the user knows.
  // "16號出血" is a tooth for sure, but still needs its sites.
  const unclear = (offset) => {
    const m = str.match(/^((?:[1-4][1-8])+)(號牙?)?(未)?出血/);
    if (!m) return null;
    const items = m[1]
      .match(/../g)
      .map((n, i) => ({ n: +n, offset: offset + i * 2, depth: null }));
    return items.every((a) => toothLike(a.offset))
      ? {
          items,
          no: !!m[3],
          sure: !!m[2],
          label:
            items.map((a) => a.n).join("、") +
            (m[2] ? " 號" : "") +
            (m[3] ?? "") +
            "出血",
          offset,
          end: offset + m[0].length,
        }
      : null;
  };
  try {
    while (str) {
      let m;
      const at = source.length - str.length;
      if (at >= (asks.at(-1)?.end ?? 0)) {
        const found = unclear(at);
        if (found) asks.push(found);
      }
      const ask = asks.at(-1),
        item = ask?.items.find((a) => a.offset === at),
        open = cursor(s);
      // The site it would fill as a depth, if one is still open.
      if (item && open && !open.wait && !ask.sure)
        item.depth = { n: open.t.tooth, j: open.j, p: open.p };
      if (item && !item.depth) {
        m = [str.slice(0, ask.end - at)];
        log.push(ask.label + " 待確認");
      } else if ((m = str.match(/^((?:[1-4][1-8])+)缺牙/))) {
        check(s.phase === 0, "開始測量後無法宣告缺牙");
        for (let n of m[1].match(/../g)) {
          const t = tooth(n);
          check(
            kinds.every((kind) => t[kind] === null) &&
              ![...face(t, 0), ...face(t, 1)].some((a) => a.bop != null),
            n + " 已有檢查資料，請先核對缺牙狀態。",
          );
          t.is_missing = true;
          log.push(n + " 缺牙");
        }
      } else if ((m = str.match(/^([1-4][1-8])([MF])([0-9d①-⑩])/))) {
        const t = present(m[1]),
          kind = m[2] === "F" ? "furcation" : "mobility",
          scale = scaleOf(kind, t[kind + "_scale"]),
          grade = m[3] === "d" ? "D" : value(m[3]);
        check(kind === "mobility" || fi(t), "此牙位未開放根叉紀錄");
        check(
          allows(kind, t[kind + "_scale"], grade),
          labels[kind] +
            "目前用「" +
            scale.name +
            "」，只能記 " +
            scale.grades[0][0] +
            " 到 " +
            scale.grades.at(-1)[0],
        );
        setGrade(t, kind, grade);
        log.push(m[1] + " " + labels[kind] + " " + grade + (scale.unit ?? ""));
      } else if (
        (m = str.match(/^(?:(\d\d)(外側|內側)(近心|正中|遠心))?(未)?出血/))
      ) {
        let a = m[1]
          ? face(present(m[1]), +(m[2] === "內側")).find(
              (x) => x.site === sites[positions.indexOf(m[3])],
            )
          : last;
        check(a, "請指定出血位點或接在數值對後方");
        const earlier = !m[1] && before && !spans.length;
        a.bop = !m[4];
        const pair = m[1] && spans.at(-1);
        if (pair?.offset === at - 2 && toothLike(at - 2)) {
          const n = source.slice(at - 2, at);
          warn.push(
            n +
              " 記成 PD " +
              n[0] +
              "／AL " +
              n[1] +
              "，若是牙號請改成 " +
              n +
              " 加位點再說出血",
          );
        }
        log.push(
          (m[1]
            ? m[1] + " " + sideName(s.q, +(m[2] === "內側")) + m[3] + " "
            : earlier
              ? "前一批最後一點 " +
                before.n +
                " " +
                sideName(s.q, before.j) +
                siteName(before.j, before.p) +
                " "
              : "") +
            (m[4] ?? "") +
            "出血",
        );
      } else if ((m = str.match(/^繞回/))) {
        check(s.phase === 1 && s.h.length % 3 === 0, "請先完成頰側三個位點");
        check(
          s.h.length === route(s).length * 3,
          "尚有頰側未填，請確認缺牙或補齊數值",
        );
        s.phase = 2;
        log.push("繞回 " + cursor(s).t.tooth + " " + sideName(s.q, 1));
      } else if ((m = str.match(/^R/))) {
        check(s.h.length, "沒有可回退的紀錄");
        let a = s.h.at(-1);
        s.phase = a.j + 1;
        do {
          let b = s.h.pop();
          if (spans.length) spans.pop();
          Object.assign(face(tooth(b.n), b.j)[b.p], {
            pd: null,
            al: null,
            bop: null,
          });
        } while (s.h.length % 3);
        // Back to an empty chart, where missing teeth can be declared again.
        if (!s.h.length) s.phase = 0;
        log.push("重填 " + a.n + " " + sideName(s.q, a.j));
        last = null;
      } else if ((m = str.match(/^([0-9①-⑩])([0-9①-⑩])/))) {
        let c = cursor(s);
        check(c, "本象限已完成，請切換象限或補註");
        check(!c.wait, "頰側已完成，請先說「繞回」");
        let { t, j, p } = c,
          n = t.tooth,
          prev = s.h.at(-1)?.n ?? s.q * 10;
        if (!p && Math.abs(n - prev) > 1)
          warn.push(
            s.teeth
              .filter(
                (t) =>
                  t.tooth > Math.min(n, prev) && t.tooth < Math.max(n, prev),
              )
              .map((t) => t.tooth)
              .join("、") +
              " 缺牙，請確認本組屬於 " +
              n,
          );
        last = face(t, j)[p];
        last.pd = value(m[1]);
        last.al = value(m[2]);
        spans.push({ n, j, p, offset: source.length - str.length });
        s.h.push({ n, j, p });
        s.phase = j + 1;
        if (!cursor(s)) s.phase = 3;
        log.push(
          n +
            " " +
            sideName(s.q, j)[0] +
            siteName(j, p).replace(/心|正/, "") +
            " " +
            last.pd +
            "/" +
            last.al,
        );
      } else
        throw Error(
          str.startsWith("號")
            ? "請確認目前象限與牙位，並說出位點，例如「16 號頰側近心出血」"
            : "無法解析「" + str.slice(0, 10) + "」，請確認 PD／AL 成對及口令",
        );
      str = str.slice(m[0].length);
      if (!/出血$/.test(m[0]) && !spans.length) last = null;
    }
    check(log.length, "請輸入口令");
    // Depth is only a placeholder in the prefix. Nothing is returned to commit.
    check(
      !asks.length,
      "「" + asks[0]?.label + "」可能是牙號，也可能是 PD／AL，請先確認。",
    );
  } catch (error) {
    error.prefix = { s, log, warn, asks, source, marked, spans, tail: str };
    throw error;
  }
  return { s, log, warn, asks, source, marked, spans, tail: "" };
}

// Turn normalized text back into commands, keeping slashes that settle a depth.
function spell(marked, q) {
  return half(
    marked.replace(/[MF][0-9d０-９①-⑩]|[0-9０-９①-⑩]{2}/g, (m) =>
      /^[０-９①-⑩]{2}$/.test(m) && /[０-９]/.test(m)
        ? " " +
          [...m]
            .map((c) => (c >= "①" && c <= "⑩" ? c.charCodeAt(0) - 0x2456 : c))
            .join("/") +
          " "
        : m,
    ),
  )
    .replace(
      /[①-⑩]/g,
      (c) =>
        " 十" + " 一二三四五六七八九"[c.charCodeAt(0) - 0x2460].trim() + " ",
    )
    .replace(/([外內])側/g, (_, c) => sideName(q, +(c === "內")))
    .replaceAll("R", " 重來 ")
    .replaceAll("M", "動搖度")
    .replaceAll("F", "根叉");
}

// Write the user's answer into the command. places[i] lists the sites, such as
// "外側近心", when item i is a tooth. Items without places are depths.
export function answer(result, asks, places = []) {
  const text = result.marked.split("");
  for (const { items, no, offset, end } of [...asks].reverse()) {
    const word = (no ? "未" : "") + "出血";
    text.splice(
      offset,
      end - offset,
      ...items.map(
        ({ n }, i) =>
          places[i]?.map((at) => " " + n + at + word + " ").join("") ??
          full(String(n)),
      ),
      places[items.length - 1] ? "" : word,
    );
  }
  return spell(text.join(""), result.s.q);
}

// Rebuild only the selected face. Keep commands and BOP in the original order.
export function replaceFace(result, n, j, raw, consume) {
  const entries = result.spans.filter((a) => a.n === n && a.j === j);
  check(
    entries.length && entries[0].p === 0,
    "此面從先前批次開始，請改用表格更正",
  );
  check(!raw.includes("出血"), "請只報三組 PD／AL");
  const fresh = parse(init(1), raw);
  check(
    fresh.spans.length === 3 &&
      fresh.log.length === 3 &&
      /^[0-9①-⑩]{6}$/.test(fresh.source),
    "請只報三組 PD／AL",
  );
  const start = entries[0].offset,
    text = result.source,
    values = full(fresh.source);
  let updated = result.marked;
  if (consume !== entries.length * 2) {
    check(
      /^[0-9①-⑩]+$/.test(text.slice(start, start + consume)) &&
        start + consume <= text.length,
      "範圍跨越指令，請直接修正口令",
    );
    updated = updated.slice(0, start) + values + updated.slice(start + consume);
  } else {
    for (let i = entries.length - 1; i >= 0; i--) {
      const off = entries[i].offset;
      updated =
        updated.slice(0, off) +
        values.slice(i * 2, i === entries.length - 1 ? 6 : i * 2 + 2) +
        updated.slice(off + 2);
    }
  }
  return spell(updated, result.s.q);
}
