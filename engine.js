import { positions, sideName, siteName } from "./names.js";
import {
  full,
  half,
  settle,
  spell,
  sureTooth,
  likelyDepth,
  unlikelyDepth,
  value,
} from "./words.js";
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
// Names the marked sites of side j, or "" when there are none.
export const maybeText = (list, j) =>
  list
    .filter((a) => a.j === j)
    .map(
      (a) =>
        "先看 " +
        a.n +
        " " +
        sideName(a.j) +
        siteName(a.j, a.p) +
        "，那一點可能是 " +
        a.tooth +
        " 號牙。",
    )
    .join("");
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
const T = "[1-4][1-8]",
  SITE = "(近心|正中|遠心)",
  pairsOf = (str) => str.match(/../g);
const re = (source) => RegExp("^" + source);
const grammar = {
  bleedingTeeth: re("((?:" + T + ")+)(未)?出血"),
  sites: re("((?:" + T + ")+)(外側|內側)((?:近心|正中|遠心)+|都)(未)?出血"),
  sideless: re("(" + T + ")((?:近心|正中|遠心)+|都)(未)?出血"),
  bleeding: re("(外側|內側)?((?:近心|正中|遠心)+|都)?(未)?出血"),
  missing: re("((?:" + T + ")+)缺牙"),
  grade: re("((?:" + T + ")+)([MF])([0-9dx①-⑩])"),
  furcationSide: re("(?:" + T + ")*(?:外側|內側|近心|正中|遠心)F"),
  rest: re("其餘([MF])0"),
  restDry: re("其餘未出血"),
  wrap: re("繞回"),
  // "不對" with new numbers right behind it reads the last side again.
  back: re("(?:R|不對(?=[0-9①-⑩]))"),
  depth: re("([0-9①-⑩])([0-9①-⑩])"),
};
// Where the text in front of an unread phrase stopped, and that text without the
// face it broke off in.
function stopped(state, before) {
  let head;
  try {
    head = parse(state, before, true);
  } catch (error) {
    head = error.prefix;
  }
  const { s, marked, source, spans, tail } = head,
    c = cursor(s),
    single = /^[0-9①-⑩]$/.test(tail),
    done = marked.slice(0, source.length - tail.length);
  if (!c || c.wait) return { single, redo: spell(done) };
  const at = { n: c.t.tooth, j: c.j, p: c.p },
    first = spans.find((a) => a.n === at.n && a.j === at.j);
  return {
    at,
    single,
    redo:
      spell(c.p && first ? marked.slice(0, first.offset) : done) +
      // The first pairs of this face were stored earlier. Step back over them.
      (c.p && first?.p !== 0 ? " 重來" : ""),
  };
}
export function parse(state, raw, inner = false) {
  let s = structuredClone(state),
    log = [],
    warn = [],
    spans = [],
    source = "",
    marked = "",
    str = "",
    asks = [],
    aside = [],
    breaks = [],
    broken = [],
    maybeTooth = [];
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
  // Bleeding said first in a batch belongs to the last site already stored.
  const before = s.h.at(-1);
  let last = before ? face(tooth(before.n), before.j)[before.p] : null,
    // The side a bare "遠心出血" is about. One named with its tooth needs no
    // numbers yet.
    side = before ? { n: before.n, j: before.j } : null;
  // A tooth said with 號, or right before a side or a grade, is certain. A bare
  // pair that names a present tooth, such as 16, could be PD 1 and AL 6 as well.
  const certain = (at) => /^[₀-₉]{2}/.test(marked.slice(at));
  // Listed with 、 in front of a tooth, though still a common depth.
  const listed = (at) => /^[٠-٩]{2}/.test(marked.slice(at));
  const toothLike = (at) =>
    certain(at) ||
    (!/^[０-９]{2}/.test(marked.slice(at)) &&
      route(s).some((t) => String(t.tooth) === source.slice(at, at + 2)));
  const openSite = () => {
    const c = cursor(s);
    return c && !c.wait ? { n: c.t.tooth, j: c.j, p: c.p } : null;
  };
  // Sites still open on this side.
  const room = () => {
    const c = cursor(s);
    return c && !c.wait ? route(s).length * 3 * (c.j + 1) - s.h.length : 0;
  };
  const measured = (n) => {
    const t = tooth(n);
    return [...face(t, 0), ...face(t, 1)].some((a) => a.pd != null);
  };
  // Whether a pair in front of 出血 could look back at a tooth that was already
  // measured. Nobody does that with a face half read.
  const lookBack = (at) => {
    const c = openSite();
    return (
      !!c &&
      !spans.some((a) => a.n === c.n && a.j === c.j) &&
      toothLike(at) &&
      measured(source.slice(at, at + 2))
    );
  };
  // Such a tooth may have shifted the numbers behind it. Look there first when
  // side j then has one pair too many.
  const suspect = (j) => maybeText(maybeTooth, j);
  // Offer complete commands to pick from. The phrase stays out of the chart.
  const choose = (at, length, label, note, options) => {
    asks.push({
      label,
      note,
      items: [],
      offset: at,
      end: at + length,
      choices: options.map(([label, phrase]) => ({
        label,
        text: spell(marked.slice(0, at) + phrase + marked.slice(at + length)),
      })),
    });
    log.push(label + " 待確認");
  };
  // Teeth named in front of a command, and how many of the first ones could also
  // be the depths read just before it.
  const teethIn = (at, m) => {
    const teeth = pairsOf(m[1]).map((n, i) => ({ n: +n, at: at + i * 2 })),
      sure = teeth.findIndex((t) => certain(t.at));
    return {
      teeth,
      doubtful: !openSite() ? 0 : sure < 0 ? teeth.length - 1 : sure,
    };
  };
  // Nobody lists teeth back and forth, so 34 34 33 before a tooth are depths.
  const inOrder = (list) => {
    const steps = list.slice(1).map((n, i) => Math.sign(n - list[i]));
    return steps.every((step) => step && step === steps[0]);
  };
  // Every number is a tooth here, or it just completes a side as its last depths.
  const areTeeth = (at, m) => {
    const { teeth, doubtful } = teethIn(at, m),
      p = openSite()?.p;
    return (
      teeth.every((t) => toothLike(t.at)) &&
      inOrder(teeth.map((t) => t.n)) &&
      !(
        p &&
        doubtful &&
        (p + doubtful) % 3 === 0 &&
        teeth
          .slice(0, doubtful)
          .every((t) => !listed(t.at) && !unlikelyDepth(t.n))
      )
    );
  };
  // Which teeth a phrase such as 16、17動搖度二 is about. Asks and returns none
  // when that is not certain.
  const named = (at, m, rest) => {
    const { teeth, doubtful } = teethIn(at, m);
    if (!doubtful) return teeth.map((t) => t.n);
    const end = m[0].slice(m[1].length),
      say = (list) => list.map((t) => t.n).join("、");
    choose(
      at,
      m[0].length,
      say(teeth) + rest,
      say(teeth.slice(0, doubtful)) + " 是牙號，還是深度？",
      Array.from({ length: doubtful + 1 }, (_, cut) => [
        (cut
          ? "深度 " +
            teeth
              .slice(0, cut)
              .map((t) => [...String(t.n)].join("/"))
              .join(" ") +
            "，"
          : "") +
          say(teeth.slice(cut)) +
          " 號" +
          rest,
        teeth
          .map((t, i) => (i < cut ? full : sureTooth)(String(t.n)))
          .join("") + end,
      ]),
    );
    return [];
  };
  const siteWords = (words) =>
    words === "都" ? positions : words.match(RegExp(SITE, "g"));
  // Whether these sites all have numbers once the next pair is filled in.
  const filledBy = (words) => {
    const c = openSite();
    return (
      !!c &&
      siteWords(words).every((word) =>
        [0, 1, 2].slice(0, c.p + 1).some((p) => siteName(c.j, p) === word),
      )
    );
  };
  const bleed = (n, j, words, no, said = true) => {
    const t = present(n);
    for (const word of siteWords(words))
      face(t, j).find((a) => a.site === sites[positions.indexOf(word)]).bop =
        !no;
    log.push(
      n +
        " " +
        sideName(j) +
        (words === "都" ? "三點" : words) +
        " " +
        no +
        "出血",
    );
    side = { n, j, said };
  };
  // "16出血" and "16、17出血" can list teeth or give PD/AL. Only the user knows.
  // "16號出血" is a tooth for sure, but still needs its sites. "34出血" is how the
  // SOP reports a depth that bled, so a likely depth is stored without asking.
  const unclear = (offset) => {
    const m = str.match(grammar.bleedingTeeth);
    if (!m) return null;
    const items = pairsOf(m[1]).map((n, i) => ({
      n: +n,
      offset: offset + i * 2,
      depth: null,
    }));
    if (!items.every((a) => toothLike(a.offset))) return null;
    // Depths said in a row, as in 34 35 34出血. Only the last can be a tooth.
    if (!inOrder(items.map((a) => a.n))) items.splice(0, items.length - 1);
    if (
      room() >= pairsOf(m[1]).length &&
      items.every((a) => !certain(a.offset) && likelyDepth(a.n)) &&
      !(items.length > 1 && listed(offset) && items.every((a) => measured(a.n)))
    )
      return null;
    return {
      items,
      no: !!m[2],
      label: items.map((a) => a.n).join("、") + (m[2] ?? "") + "出血",
      offset: items[0].offset,
      end: offset + m[0].length,
    };
  };
  try {
    for (const [, a, b] of raw
      .replaceAll("／", "/")
      .replace(/[０-９]/g, half)
      .matchAll(/(\d+)\s*\/\s*(\d+)/g))
      check(
        [a, b].every((v) => /^(?:1[0-9]|[0-9])$/.test(v)),
        "PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。",
      );
    ({ marked, asks, aside, breaks } = settle(raw, s));
    for (const ask of asks)
      if (ask.before !== undefined && !inner) {
        const { at, redo } = stopped(state, ask.before);
        ask.at = at;
        ask.choices.unshift({
          label: at ? "從這一面重報" : "從這裡重報",
          text: redo,
        });
      }
    // Talk in the middle of a face may have been a pair, such as 試試 for 四四.
    // Two syllables right between numbers may be one between two faces as well.
    if (!inner)
      for (const { before, tight } of breaks) {
        const { at, single } = stopped(state, before);
        if (at && (at.p || single || tight)) broken.push(at.n + "-" + at.j);
      }
    str = source = half(marked);
    while (str) {
      let m;
      const at = source.length - str.length;
      if (at >= (asks.at(-1)?.end ?? 0)) {
        const found = unclear(at);
        if (found) {
          for (const item of found.items) present(item.n);
          asks.push(found);
        }
      }
      const ask = asks.at(-1),
        item = ask?.items.find((a) => a.offset === at);
      // The site it would fill as a depth, if one is still open.
      if (item && !certain(at)) item.depth = openSite();
      if (item && !item.depth) {
        m = [str.slice(0, ask.end - at)];
        log.push(ask.label + " 待確認");
      } else if ((m = str.match(grammar.missing))) {
        check(s.phase === 0, "開始測量後無法宣告缺牙");
        for (let n of pairsOf(m[1])) {
          const t = tooth(n);
          check(
            kinds.every((kind) => t[kind] === null) &&
              ![...face(t, 0), ...face(t, 1)].some((a) => a.bop != null),
            n + " 已有檢查資料，請先核對缺牙狀態。",
          );
          t.is_missing = true;
          log.push(n + " 缺牙");
        }
      } else if ((m = str.match(grammar.grade)) && areTeeth(at, m)) {
        const kind = m[2] === "F" ? "furcation" : "mobility",
          grade = m[3] === "d" ? "D" : m[3] === "x" ? null : value(m[3]),
          rest = labels[kind] + " " + (grade ?? "未記");
        for (const n of named(at, m, rest)) {
          const t = present(n),
            scale = scaleOf(kind, t[kind + "_scale"]);
          check(kind === "mobility" || fi(t), n + " 未開放根叉紀錄");
          check(
            grade === null || allows(kind, t[kind + "_scale"], grade),
            labels[kind] +
              "目前用「" +
              scale.name +
              "」，只能記 " +
              scale.grades[0][0] +
              " 到 " +
              scale.grades.at(-1)[0],
          );
          setGrade(t, kind, grade);
          log.push(n + " " + rest);
        }
      } else if (str.match(grammar.furcationSide)) {
        throw Error(
          "目前每顆牙只能記一個根叉分級，還不能分位置。請說「16 根叉二」這種說法。",
        );
      } else if ((m = str.match(grammar.rest))) {
        const kind = m[1] === "F" ? "furcation" : "mobility",
          n = ungraded(s, kind).length;
        restNormal(s, kind);
        log.push(labels[kind] + "其餘正常 " + n + " 顆");
      } else if ((m = str.match(grammar.sites)) && areTeeth(at, m)) {
        const j = +(m[2] === "內側"),
          no = m[4] ?? "";
        for (const n of named(at, m, m[2] + m[3] + no + "出血"))
          bleed(n, j, m[3], no);
      } else if ((m = str.match(grammar.restDry))) {
        // Only sites that were measured. The rest stay unrecorded.
        const rest = route(s)
          .flatMap((t) => [...face(t, 0), ...face(t, 1)])
          .filter((a) => a.pd != null && a.bop == null);
        check(rest.length, "沒有已量測而未記出血的位點");
        for (const a of rest) a.bop = false;
        log.push("其餘 " + rest.length + " 點未出血");
      } else if (
        (m = str.match(grammar.sideless)) &&
        toothLike(at) &&
        // Usually this is the last depth of a side and then where it bled.
        (certain(at) || unlikelyDepth(+m[1]) || !filledBy(m[2]) || lookBack(at))
      ) {
        const n = present(m[1]).tooth,
          rest = m[2] + (m[3] ?? "") + "出血",
          open = !certain(at) && filledBy(m[2]),
          wait = cursor(s)?.wait,
          // One pair too many fills a side early. Its real last depths then end
          // up here and look like a tooth.
          extra =
            !openSite() &&
            spans.length > 0 &&
            !certain(at) &&
            !unlikelyDepth(n);
        // While the outer side is full and the inner one is empty, only the outer
        // side can have bled.
        if (wait && !extra) bleed(n, 0, m[2], m[3] ?? "");
        else
          choose(
            at,
            m[0].length,
            n + rest,
            (wait ? suspect(0) : "") +
              (extra || lookBack(at)
                ? n + " 是牙號，還是" + (extra ? "最後一點的" : "") + "深度？"
                : n + " 是哪一側？"),
            [
              ...(wait ? [0] : [0, 1]).map((j) => [
                n + " 號 " + sideName(j) + rest,
                sureTooth(String(n)) + sideName(j) + rest,
              ]),
              ...(open
                ? [
                    [
                      "深度 " + [...String(n)].join("/") + "，再記" + rest,
                      full(String(n)) + rest,
                    ],
                  ]
                : []),
              ...(extra
                ? [["是深度，可能前面多報了一組，先不收這句", ""]]
                : []),
            ],
          );
      } else if ((m = str.match(grammar.bleeding))) {
        const no = m[3] ?? "";
        if (m[1] || m[2]) {
          const words = m[2];
          check(side && words, "請說出牙號和位點，例如「16 外側近心出血」");
          const j = m[1] ? +(m[1] === "內側") : side.j,
            t = present(side.n),
            empty = siteWords(words).filter(
              (word) =>
                face(t, j).find(
                  (a) => a.site === sites[positions.indexOf(word)],
                ).pd === null,
            );
          if (empty.length && !side.said) {
            const label = side.n + " " + sideName(j) + empty.join("、");
            choose(
              at,
              m[0].length,
              m[0],
              label + "還沒有數字，可能漏報了一組。",
              [["先不收「" + m[0] + "」", ""]],
            );
          } else bleed(side.n, j, words, no, side.said);
        } else {
          check(last, "請指定出血位點或接在數值對後方");
          const a = spans.length ? s.h.at(-1) : before;
          last.bop = !no;
          log.push(
            (spans.length ? "" : "前一批最後一點 ") +
              a.n +
              " " +
              sideName(a.j) +
              siteName(a.j, a.p) +
              " " +
              no +
              "出血",
          );
        }
      } else if ((m = str.match(grammar.wrap))) {
        check(s.phase === 1 && s.h.length % 3 === 0, "請先完成外側三個位點");
        check(
          s.h.length === route(s).length * 3,
          "尚有外側未填，請確認缺牙或補齊數值",
        );
        s.phase = 2;
        log.push("繞回 " + cursor(s).t.tooth + " " + sideName(1));
      } else if ((m = str.match(grammar.back))) {
        check(s.h.length, "沒有可回退的紀錄");
        let a = s.h.at(-1);
        s.phase = a.j + 1;
        do {
          let b = s.h.pop();
          const gone = spans.pop();
          if (gone && maybeTooth.at(-1)?.offset === gone.offset)
            maybeTooth.pop();
          Object.assign(face(tooth(b.n), b.j)[b.p], {
            pd: null,
            al: null,
            bop: null,
          });
        } while (s.h.length % 3);
        // Back to an empty chart, where missing teeth can be declared again.
        if (!s.h.length) s.phase = 0;
        log.push("重填 " + a.n + " " + sideName(a.j));
        last = side = null;
      } else if (!certain(at) && (m = str.match(grammar.depth))) {
        let c = cursor(s);
        check(c, suspect(1) + "本象限已完成，請切換象限或補註");
        check(!c.wait, suspect(0) + "外側已完成，請先說「繞回」");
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
        side = { n, j };
        // The text writes it as a tooth instead. The numbers behind it move up.
        if (!item && /^..未?出血/.test(str) && lookBack(at))
          maybeTooth.push({
            n,
            j,
            p,
            offset: at,
            tooth: +source.slice(at, at + 2),
            text: spell(
              marked.slice(0, at) +
                sureTooth(source.slice(at, at + 2)) +
                marked.slice(at + 2),
            ),
          });
        spans.push({ n, j, p, offset: at });
        s.h.push({ n, j, p });
        s.phase = j + 1;
        if (!cursor(s)) s.phase = 3;
        log.push(
          n +
            " " +
            sideName(j)[0] +
            siteName(j, p).replace(/心|正/, "") +
            " " +
            last.pd +
            "/" +
            last.al,
        );
      } else {
        if (certain(at)) present(source.slice(at, at + 2));
        throw Error(
          str.startsWith("不對")
            ? "「不對」後面請接這一面新的數字"
            : certain(at)
              ? source.slice(at, at + 2) +
                " 號要做什麼？例如「16 外側近心出血」「16 動搖度二」"
              : "無法解析「" +
                spell(str.slice(0, 10)).trim() +
                "」，請確認 PD／AL 成對及口令",
        );
      }
      str = str.slice(m[0].length);
      if (!/出血$/.test(m[0]) && !spans.length) last = side = null;
    }
    check(log.length || aside.length || asks.length, "請輸入口令");
    // Depth is only a placeholder in the prefix. Nothing is returned to commit.
    check(
      !asks.length,
      asks[0]?.note ??
        "「" + asks[0]?.label + "」可能是牙號，也可能是 PD／AL，請先確認。",
    );
  } catch (error) {
    error.prefix = {
      s,
      log,
      warn,
      asks,
      aside,
      broken,
      maybeTooth,
      source,
      marked,
      spans,
      tail: str,
    };
    throw error;
  }
  return {
    s,
    log,
    warn,
    asks,
    aside,
    broken,
    maybeTooth,
    source,
    marked,
    spans,
    tail: "",
  };
}

// Write the user's answer into the command. places[i] lists the sites, such as
// "外側近心", when item i is a tooth. Items without places are depths.
export function answer(result, asks, places = []) {
  const text = result.marked.split("");
  for (const { items, no, offset, end } of [...asks].reverse()) {
    if (!items.length) continue;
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
  return spell(text.join(""));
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
  return spell(updated);
}
