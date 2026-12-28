// Turns a command into changes on the chart. Nothing is stored when any part of
// it is unclear: parse() throws, and error.prefix shows how far it got.
import { maybeText, positions, sideName, siteName } from "./names.js";
import {
  full,
  half,
  readings,
  settle,
  spell,
  sureTooth,
  unlikelyDepth,
  value,
  written,
} from "./words.js";
import { allows, labels, scaleOf } from "./scales.js";
import {
  clearFace,
  clearTooth,
  cursor,
  entrances,
  examined,
  face,
  faceKey,
  faces,
  fi,
  goTo,
  init,
  isSkipped,
  lateOf,
  legs,
  loss,
  looseOf,
  orderOf,
  restNormal,
  reportOf,
  route,
  setEntrance,
  setGrade,
  setLate,
  setLoose,
  setReport,
  setSite,
  setSkipped,
  sites,
  toothOf,
  ungraded,
  unitOf,
} from "./chart.js";
export * from "./chart.js";
function check(ok, msg) {
  if (!ok) throw Error(msg);
}
const T = "[1-4][1-8]",
  SITE = "(?:近心|正中|遠心)",
  D = "[0-9①-⑩⑴-⑽]",
  pairsOf = (str) => str.match(/../g);
const re = (source) => RegExp("^" + source);
const grammar = {
  signTeeth: re("((?:" + T + ")+)(未)?(出血|溢膿)"),
  sites: re("((?:" + T + ")+)(外側|內側)(" + SITE + "+|都)(未)?(出血|溢膿)"),
  sideless: re("(" + T + ")(" + SITE + "+|都)(未)?(出血|溢膿)"),
  sign: re("(外側|內側)?(" + SITE + "+|都)?(未)?(出血|溢膿)"),
  missing: re("((?:" + T + ")+)缺牙"),
  implant: re("((?:" + T + ")+)植體"),
  grade: re("((?:" + T + ")+)([MF])([0-9dx①-⑩])"),
  entrance: re(
    "(" + T + ")?(外側|內側近心|內側遠心|內側|近心|遠心)F([0-9x①-⑩])",
  ),
  rest: re("其餘([MF])0"),
  restDry: re("其餘未(出血|溢膿)"),
  next: re("下顆"),
  wrap: re("(繞回|換內側|換外側|換[上下]顎)"),
  // "不對" with new numbers right behind it reads the last side again.
  notMissing: re("不對(?=((?:" + T + ")+)缺牙)"),
  back: re("(?:R|重報|不對(?=[0-9①-⑩⑴-⑽]))"),
  again: re("(從)?(" + T + ")(外側|內側)?重報"),
  jump: re("跳到(" + T + ")(外側|內側)?"),
  skip: re("(" + T + ")?(外側|內側)?跳過"),
  clear: re("(" + T + ")清空"),
  change: re("(" + T + ")?(外側|內側)?(" + SITE + ")?改(" + D + "+)"),
  margin: re("(" + T + ")?(外側|內側)?(" + SITE + ")?(退縮|蓋過)(" + D + "+)"),
  // A sign among the numbers of a margin, or in front of any number.
  signed: re(
    "(?:(?:" +
      T +
      ")?(?:外側|內側)?(?:" +
      SITE +
      ")?(?:退縮|蓋過)" +
      D +
      "*)?[⊖⊕⊟⊞](?:" +
      D +
      "|[⊖⊕⊟⊞])*",
  ),
  noMargin: re("(" + T + ")?(外側|內側)?(" + SITE + ")?無退縮"),
};
const MISSING = RegExp("^(?:" + T + ")+缺牙");
const RESTART = RegExp("從(" + T + ")(外側|內側)?重報");
// 重來 right after a stop, with less than one more face said in between.
const RETRY = RegExp(
  "^(?:" + D + "\\s*(?=下顆))?(?:下顆)?((?:" + D + "|\\s)*)(?:下顆)?\\s*R",
);
const heard = /[0-9①-⑩]/,
  digit = /[0-9①-⑩⑴-⑽]/,
  sideOf = (word) => +(word === "內側"),
  siteOf = (word) => sites[positions.indexOf(word)];

export function parse(state, raw) {
  let s = structuredClone(state),
    log = [],
    warn = [],
    early = [],
    spans = [],
    source = "",
    marked = "",
    starts = new Set(),
    talk = new Set(),
    commas = new Set(),
    unread = new Map(),
    str = "",
    asks = [],
    aside = [],
    broken = [],
    maybeTooth = [],
    // Faces that nothing confirms any more, see keepDoubt().
    late = [];
  // Words that were already carried out ahead of their turn, by their offset.
  const done = new Map();
  const unit = unitOf(s),
    pd = unit === 1;
  const tooth = (n) => {
    const t = toothOf(s, n);
    check(t, "請確認目前象限與牙位 " + n);
    return t;
  };
  const present = (n) => {
    let t = tooth(n);
    check(!t.is_missing, n + " 已標記缺牙");
    return t;
  };
  const name = (n, j) => n + " " + sideName(j);
  // Bleeding said first in a batch belongs to the last site already stored.
  const before = s.h.at(-1);
  let last = before ? face(tooth(before.n), before.j)[before.p] : null,
    // The side a bare "遠心出血" is about. One named with its tooth needs no
    // numbers yet.
    side = before ? { n: before.n, j: before.j } : null,
    // The tooth a bare "遠心根叉一" is about.
    graded = null,
    // The words just before this one showed that the count fits. moved means the
    // user chose where to go on, so passing over other teeth is no surprise.
    settledHere = false,
    moved = false;
  // Whether the last stretch of words held whole faces but began inside one. The
  // section keeps it, because every face may be a recording of its own.
  const straddle = (on) => {
    if (on) s.straddled = true;
    else delete s.straddled;
  };
  // A tooth said with 號, or right before a side or a grade, is certain. A bare
  // pair that names a present tooth, such as 16, could be PD 1 and AL 6 as well.
  const certain = (at) => /^[₀-₉]{2}/.test(marked.slice(at));
  // Listed with 、 in front of a tooth, though still a common depth.
  const listed = (at) => /^[٠-٩]{2}/.test(marked.slice(at));
  const settledPair = (at) => /^[０-９]{2}/.test(marked.slice(at));
  const toothLike = (at) =>
    certain(at) ||
    (!settledPair(at) &&
      route(s).some((t) => String(t.tooth) === source.slice(at, at + 2)));
  const openSite = () => {
    const c = cursor(s);
    return c && !c.wait
      ? { n: c.t.tooth, j: c.j, p: c.p, step: 3 - c.left }
      : null;
  };
  // Text for a command, keeping where the words began.
  const say = (from, to = marked.length) =>
    spell(
      Array.from(
        marked.slice(from, to),
        (c, i) => (i && starts.has(from + i) ? " " : "") + c,
      ).join(""),
      unit,
    );
  // What is still unread. Parts that were not understood have their own text.
  const after = (at) =>
    [...unread.entries()]
      .filter(([offset]) => offset >= at)
      .reduce(
        (text, [offset, list], i, all) =>
          text +
          list.map((a) => " " + a.said).join("") +
          " " +
          say(offset, all[i + 1]?.[0]),
        say(
          at,
          [...unread.keys()].find((offset) => offset >= at),
        ),
      );
  // Everything read before a place, as a command of its own. 不對 needs numbers
  // behind it, so without them it turns into 重來, which clears the same face.
  const upTo = (at) => {
    const text = say(0, at);
    return MISSING.test(source.slice(at))
      ? text
      : text.replace(/不對\s*$/, " 重來 ");
  };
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
        text: upTo(at) + " " + spell(phrase, unit) + " " + after(at + length),
      })),
    });
    log.push(label + " 待確認");
  };
  const stepOf = (n, j) => {
    const list = legs(s)[s.leg].faces;
    return list.findIndex((f) => f.t.tooth === n && f.j === j);
  };
  // The text up to a face, and the command that reads the face again.
  const redo = (n, j, at) => {
    const first = spans.find((a) => a.n === n && a.j === j),
      f = face(tooth(n), j),
      stored = first ? first.stored : f.some((a) => a.pd !== null);
    return (
      upTo(first ? first.offset : at) +
      (stored ? " " + n + "號" + sideName(j) + "重報 " : " ")
    );
  };
  // Faces of this part that nothing has confirmed yet, in the order of the route.
  const looseFaces = () => {
    const keys = looseOf(s);
    return legs(s)
      [s.leg].faces.map((f) => ({ n: f.t.tooth, j: f.j }))
      .filter((f) => keys.includes(faceKey(f.n, f.j)));
  };
  // Whether the open face is the only one that can be wrong.
  const onlyThis = (c) =>
    looseFaces().every((f) => f.n === c.t.tooth && f.j === c.j);
  // The first choice after a wrong count. Any face since the last check can be
  // the one that was misread, so all of them are read again.
  const restart = (at) => {
    const list = looseFaces(),
      [first] = list,
      has = (f) => list.some((a) => a.n === f.n && a.j === f.j),
      own = spans.filter(has),
      // Written before this recording, at least in part.
      old = list.filter(
        (f) =>
          own.find((a) => a.n === f.n && a.j === f.j)?.stored ??
          !own.some((a) => a.n === f.n && a.j === f.j),
      ),
      { faces: walk } = legs(s).find((leg) =>
        leg.faces.some((f) => f.t.tooth === first.n && f.j === first.j),
      ),
      behind = walk
        .slice(walk.findIndex((f) => f.t.tooth === first.n))
        .map((f) => ({ n: f.t.tooth, j: f.j, t: f.t }))
        .filter((f) => face(f.t, f.j).some((a) => a.pd !== null)),
      again = (f) => f.n + "號" + sideName(f.j) + "重報 ";
    return {
      label: "從 " + name(first.n, first.j) + " 重報",
      text:
        upTo(own[0]?.offset ?? at) +
        " " +
        (!old.length
          ? ""
          : behind.every(has) && list.every((f) => f.j === first.j)
            ? "從" + again(first)
            : // The first one comes last, because reading goes on there.
              [...old].reverse().map(again).join("") +
              (old[0].n === first.n && old[0].j === first.j
                ? ""
                : "跳到" + first.n + "號" + sideName(first.j) + " ")),
    };
  };
  // Stop here because the numbers no longer fit the teeth. What follows stays
  // out of the chart, unless the user already said where to start again.
  const halt = (
    at,
    {
      label,
      note,
      options = [],
      // The count does not fit, so earlier faces may be wrong as well.
      range = false,
      open = false,
      partial = false,
      fill,
    },
  ) => {
    const c = openSite(),
      rest = source.slice(at),
      from = rest.match(RESTART);
    if (from) {
      const [, n, word] = from,
        i = stepOf(+n, word ? sideOf(word) : (c?.j ?? cursor(s)?.j)),
        now = c ? stepOf(c.n, c.j) : Infinity;
      if (i >= 0 && i <= now) {
        log.push("放棄後面沒對齊的內容");
        for (const offset of [...unread.keys()])
          if (offset <= at + from.index) unread.delete(offset);
        const before = looseFaces().filter((f) => {
          const k = stepOf(f.n, f.j);
          return k >= 0 && k < i;
        });
        if (range && before.length)
          warn.push(
            before.map((f) => name(f.n, f.j)).join("、") +
              " 沒有對齊過，你從 " +
              n +
              " 重報，請核對。",
          );
        return at + from.index;
      }
    }
    // Saying the last face again is enough when nothing before it is in doubt.
    const retry = rest.match(RETRY),
      doubted = looseFaces(),
      latest = s.h.at(-1);
    if (
      retry &&
      doubted.length === 1 &&
      doubted[0].n === latest.n &&
      doubted[0].j === latest.j &&
      retry[1].replace(/\s/g, "").length < 6
    ) {
      const to = at + retry[0].length - 1;
      log.push("放棄後面沒對齊的內容");
      for (const offset of [...unread.keys()])
        if (offset <= to) unread.delete(offset);
      return to;
    }
    const choices = [];
    if (range && doubted.some((f) => f.n !== c?.n || f.j !== c.j))
      choices.push(restart(at));
    else if (c)
      choices.push({ label: "從這一面重報", text: redo(c.n, c.j, at) });
    else choices.push({ label: "從這裡重報", text: upTo(at) });
    // A tooth taken for a depth is the first thing to look at.
    for (const a of c ? maybeTooth : [])
      if (a.n === c.n && a.j === c.j)
        choices.push({
          label: "前面那句是 " + a.tooth + " 號牙，不是深度",
          text: a.text,
        });
    asks.push({
      label,
      note,
      items: [],
      offset: at,
      end: at,
      halt: true,
      // Commands said since then, by someone who may not know about the stop.
      since: rest.slice(1).match(/下顆|R/g)?.length ?? 0,
      open,
      partial,
      at: c && { n: c.n, j: c.j, p: c.p },
      choices: [...choices, ...options],
    });
    // Show numbers that are still being said, without vouching for them.
    for (const v of fill ?? []) {
      const c = cursor(s);
      if (!c || c.wait) break;
      store(c, [v], at, 1);
    }
    throw Error(note);
  };
  // The tooth after this one, to go on there and leave this one empty for now.
  const following = () => {
    const c = cursor(s),
      list = legs(s)[c.leg].faces,
      i = stepOf(c.t.tooth, c.j);
    return list
      .slice(i + 1)
      .find((f) => face(f.t, f.j).every((a) => a.pd === null))?.t.tooth;
  };
  const range = () => {
    const list = looseFaces(),
      end = openSite() ?? list.at(-1),
      [first = end] = list;
    return first.n !== end.n || first.j !== end.j
      ? name(first.n, first.j) + "到 " + name(end.n, end.j)
      : name(end.n, end.j);
  };
  const lacking = (c) => (pd ? c.left + " 個數字" : c.left + " 組");
  // Numbers must end exactly at a face here. word is what made us look.
  const aligned = (at, length, word) => {
    const c = cursor(s);
    if (!c || c.wait || c.left === 3) return null;
    const n = following(),
      rest = after(at + length),
      alone = onlyThis(c);
    return halt(at, {
      label: word,
      range: true,
      note:
        name(c.t.tooth, c.j) +
        "還差 " +
        lacking(c) +
        "就說「" +
        word +
        "」。" +
        (alone ? "" : range() + " 沒有對齊，") +
        "後面的還沒存。",
      options:
        n && alone && digit.test(half(rest)) && word === "下一顆"
          ? [
              {
                label: c.t.tooth + " 先留白，後面從 " + n + " 照收",
                text: redo(c.t.tooth, c.j, at) + " 跳到" + n + "號 " + rest,
              },
            ]
          : [],
    });
  };
  // The count fits here. That says nothing about an earlier part of the route,
  // and nothing about faces that stay in doubt, see keepDoubt().
  const settleHere = () => {
    const here = looseFaces()
      .map((f) => faceKey(f.n, f.j))
      .filter((k) => !lateOf(s).includes(k));
    setLoose(
      s,
      looseOf(s).filter((k) => !here.includes(k)),
    );
    settledHere = true;
    straddle(false);
  };
  // When only the last tooth or two of a side are open, a lost face looks just the
  // same: every value behind it sits one tooth off, and 18 is what seems unread.
  // Calling that tooth missing, reading it by name or leaving it out fills the gap,
  // so from then on no count can show the loss. Only 下一顆 before that does.
  const keepDoubt = () => {
    const list = looseFaces();
    setLate(s, [...lateOf(s), ...list.map((f) => faceKey(f.n, f.j))]);
    for (const f of list)
      if (!late.some((a) => a.n === f.n && a.j === f.j)) late.push(f);
  };
  const declareMissing = (teeth) => {
    const c = cursor(s),
      reading = c && !c.wait;
    for (const n of teeth) {
      clearTooth(s, n, true);
      log.push(n + " 缺牙");
    }
    const now = cursor(s);
    if (reading && (!now || (now.wait && !now.gaps.length))) keepDoubt();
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
      step = openSite()?.step;
    return (
      teeth.every((t) => toothLike(t.at)) &&
      (!doubtful || inOrder(teeth.map((t) => t.n))) &&
      !(
        step &&
        doubtful &&
        (step + doubtful) % 3 === 0 &&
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
      join = (list) => list.map((t) => t.n).join("、");
    choose(
      at,
      m[0].length,
      join(teeth) + rest,
      join(teeth.slice(0, doubtful)) + " 是牙號，還是深度？",
      Array.from({ length: doubtful + 1 }, (_, cut) => [
        (cut
          ? "深度 " +
            teeth
              .slice(0, cut)
              .map((t) => [...String(t.n)].join("/"))
              .join(" ") +
            "，"
          : "") +
          join(teeth.slice(cut)) +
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
  const siteAt = (t, j, word) =>
    face(t, j).find((a) => a.site === siteOf(word));
  // Whether these sites all have numbers once the next pair is filled in.
  const filledBy = (words) => {
    const c = openSite();
    return (
      !!c &&
      siteWords(words).every(
        (word) =>
          siteName(c.j, c.p) === word ||
          siteAt(tooth(c.n), c.j, word).pd !== null,
      )
    );
  };
  const KEY = { 出血: "bop", 溢膿: "pus" };
  const sign = (n, j, words, no, what, said = true) => {
    const t = present(n),
      empty = siteWords(words).filter((w) => siteAt(t, j, w).pd === null);
    for (const word of siteWords(words)) siteAt(t, j, word)[KEY[what]] = !no;
    if (empty.length && !no) early.push(name(n, j) + empty.join("、"));
    log.push(name(n, j) + (words === "都" ? "三點" : words) + " " + no + what);
    side = { n, j, said };
  };
  // "三四出血" is how the SOP says that the site just read bled. While a site is
  // open, an everyday depth is taken as one, even where 34 is a tooth too.
  // Someone may look back at a tooth that was measured, but only between faces or
  // with the first words of a recording.
  const measured = (n) =>
    route(s).some((t) => t.tooth === n && faces(t).some((a) => a.pd !== null));
  const looksBack = (n) =>
    (!spans.length || openSite()?.step === 0) && measured(n);
  const everyday = (n) => {
    const pd = Math.floor(n / 10);
    return pd >= 2 && (n % 10) - pd <= 3;
  };
  // "16出血" and "16、17出血" can list teeth or give PD/AL. Only the user knows.
  // "16號出血" is a tooth for sure, but still needs its sites.
  const unclear = (offset) => {
    const m = str.match(grammar.signTeeth);
    if (!m) return null;
    const teeth = pairsOf(m[1]),
      end = offset + 2 * teeth.length - 2;
    const listed = teeth.every((_, i) => !i || commas.has(offset + 2 * i)),
      open = !pd && !certain(end) && openSite();
    // Depths read one after another are not a list. A list has 、 in between, or
    // it goes from tooth to tooth with no other number in front.
    if (
      !listed &&
      (!inOrder(teeth) || digit.test(source[offset - 1] ?? "") || open?.step)
    )
      return null;
    if (
      open &&
      everyday(+teeth.at(-1)) &&
      !(teeth.length > 1 && listed && teeth.every((n) => measured(+n)))
    )
      return null;
    const items = pairsOf(m[1]).map((n, i) => ({
      n: +n,
      offset: offset + i * 2,
      depth: null,
    }));
    return items.every((a) => toothLike(a.offset))
      ? {
          items,
          no: !!m[2],
          what: m[3],
          label: items.map((a) => a.n).join("、") + (m[2] ?? "") + m[3],
          offset,
          end: offset + m[0].length,
        }
      : null;
  };
  // Digits said together, up to a pause or another word.
  const wordAt = (at) => {
    let from = at,
      to = at;
    while (from > 0 && !starts.has(from) && digit.test(source[from - 1]))
      from--;
    while (to < source.length && digit.test(source[to]))
      if (++to !== at && starts.has(to)) break;
    return { from, to };
  };
  const store = (c, values, at, size) => {
    const { t, j, p, left } = c,
      n = t.tooth;
    if (left === 3) {
      // Teeth passed on the way here. Nothing is passed right after a jump.
      const list = legsWithMissing(c.leg),
        here = list.indexOf(n),
        prev = s.h.at(-1),
        from = moved
          ? here - 1
          : prev && prev.j === j && list.includes(prev.n)
            ? list.indexOf(prev.n)
            : c.leg && !s.at
              ? here - 1
              : s.at
                ? list.indexOf(s.at) - 1
                : -1;
      const passed = list.slice(from + 1, here),
        gone = passed.filter((n) => tooth(n).is_missing),
        full = passed.filter((n) => !tooth(n).is_missing);
      if (gone.length)
        warn.push(gone.join("、") + " 缺牙，請確認本組屬於 " + n);
      if (full.length)
        warn.push(
          full.join("、") + " 之前已經報過，這組記到 " + n + "，請核對",
        );
    }
    moved = false;
    const stored = left < 3 && !spans.some((a) => a.n === n && a.j === j);
    last = face(t, j)[p];
    setSite(s, t, j, p, { pd: values[0], al: values[1] });
    setLoose(s, [...looseOf(s), faceKey(n, j)]);
    side = { n, j };
    spans.push({
      n,
      j,
      p,
      step: 3 - left,
      done: left === 1,
      offset: at,
      size,
      stored,
    });
    settledHere = false;
    log.push(
      n +
        " " +
        sideName(j)[0] +
        siteName(j, p).replace(/心|正/, "") +
        " " +
        values.join("/"),
    );
  };
  const legsWithMissing = (leg) => {
    // Order of teeth in this part, missing ones included.
    const missing = s.teeth.filter((t) => t.is_missing);
    for (const t of missing) t.is_missing = false;
    const list = legs(s)[leg].faces.map((f) => f.t.tooth);
    for (const t of missing) t.is_missing = true;
    return list;
  };
  // Faces up to here that still lack a value and were not left out on purpose.
  const openFaces = () => {
    const c = cursor(s);
    return c?.wait
      ? c.gaps
      : legs(s)
          .slice(0, s.leg + 1)
          .flatMap((leg) => leg.faces)
          .filter(
            (f) =>
              face(f.t, f.j).some((a) => a.pd === null) && !isSkipped(f.t, f.j),
          );
  };
  // One or two teeth at the very end of this part without any value. A wisdom tooth
  // that is not there is easily forgotten until then.
  const forgotten = (list) => {
    const walk = legs(s)[s.leg].faces,
      end = walk.slice(-list.length);
    return list.length &&
      list.length <= 2 &&
      list.length < walk.length &&
      legs(s)[s.leg + 1] &&
      list.every(
        (f, i) =>
          f.t === end[i].t &&
          f.j === end[i].j &&
          !f.t.is_implant &&
          !examined(f.t),
      )
      ? list.map((f) => f.t.tooth)
      : [];
  };
  const atTail = (t, j) =>
    forgotten(openFaces()).includes(t.tooth) && stepOf(t.tooth, j) >= 0;
  // Where reading goes on once these teeth are gone.
  const goesOn = (gone) => {
    const next = legs(s)[s.leg + 1].faces.find(
      (f) =>
        !gone.includes(f.t.tooth) && face(f.t, f.j).some((a) => a.pd === null),
    );
    return next ? "，從 " + name(next.t.tooth, next.j) + "接著報" : "，換邊";
  };
  // 一八缺牙 said once the app has stopped at 繞回, or behind the first numbers of
  // the other side when someone read on. gone are the teeth it can be about.
  const missingLater = (from, gone) => {
    const rest = source.slice(from),
      end = rest.search(/缺牙/);
    if (end < 2 || !RegExp("^(?:" + D + "|下顆)*$").test(rest.slice(0, end)))
      return null;
    const teeth = [];
    let at = end;
    while (
      at >= 2 &&
      gone.includes(+rest.slice(at - 2, at)) &&
      !teeth.includes(+rest.slice(at - 2, at)) &&
      (certain(from + at - 2) || listed(from + at - 2) || at === 2)
    ) {
      at -= 2;
      teeth.unshift(+rest.slice(at, at + 2));
    }
    return teeth.length ? { teeth, at: from + at, length: end + 2 - at } : null;
  };
  // Move on only when every face of this part is read or was left out on purpose.
  const wrap = (at, m) => {
    const stop = aligned(at, m[0].length, "繞回");
    if (stop !== null) return stop;
    const c = cursor(s);
    check(c, "這裡已經量完");
    check(s.h.length, "請先完成外側三個位點");
    let list = openFaces(),
      gone = forgotten(list);
    const from = at + m[0].length;
    for (let said, p = from; gone.length; p = said.at + said.length) {
      said = missingLater(p, gone);
      if (!said) break;
      declareMissing(said.teeth);
      done.set(said.at, said.length);
      list = openFaces();
      gone = forgotten(list);
    }
    if (gone.length) {
      // A tooth is there after all, or numbers were lost on the way. That comes
      // before the other side.
      const rest = source.slice(from),
        to =
          rest.match(grammar.jump) ?? rest.match(RegExp("^" + RESTART.source));
      if (
        to &&
        legs(s)[s.leg].faces.some(
          (f) => f.t.tooth === +to[1] && (!to[2] || sideOf(to[2]) === f.j),
        )
      ) {
        log.push("先不繞回");
        return from;
      }
    }
    const all = legs(s);
    if (list.length) {
      const where = [...new Set(list.map((f) => f.j))]
          .map(
            (j) =>
              sideName(j) +
              " " +
              list
                .filter((f) => f.j === j)
                .map((f) => f.t.tooth)
                .join("、"),
          )
          .join("，"),
        first = list[0],
        doubted = looseFaces().length ? range() : "",
        go = "跳到" + first.t.tooth + "號" + sideName(first.j);
      const names = gone.join("、"),
        again = doubted ? [restart(at)] : [];
      asks.push({
        label: "繞回",
        note: gone.length
          ? names +
            " 還沒報。缺牙請說「" +
            names +
            " 缺牙」，或點下面。" +
            (doubted &&
              names +
                " 還在的話，先看 " +
                looseFaces().at(-1).n +
                " 的數字對不對，不對就是前面漏了一面。")
          : where +
            " 還沒報完，還不能換邊。" +
            (doubted && doubted + " 沒有對齊，前面可能漏報了一面。"),
        items: [],
        offset: at,
        end: at,
        halt: true,
        // The app says this one aloud, because the answer can be spoken too.
        forgotten: gone.length ? gone : undefined,
        at: { n: first.t.tooth, j: first.j },
        choices: [
          ...(gone.length
            ? [
                {
                  label: names + " 缺牙" + goesOn(gone),
                  text:
                    upTo(at) +
                    " " +
                    spell(
                      gone.map((n) => sureTooth(String(n))).join("") + "缺牙",
                      unit,
                    ) +
                    " " +
                    say(at),
                },
              ]
            : again),
          {
            label: "回去報 " + name(first.t.tooth, first.j),
            text: upTo(at) + " " + go + " ",
          },
          {
            label: "這幾面留白，換邊",
            text:
              upTo(at) +
              " " +
              list
                .map((f) => f.t.tooth + "號" + sideName(f.j) + "跳過")
                .join(" ") +
              " " +
              say(at),
          },
          ...(gone.length ? again : []),
        ],
      });
      throw Error(asks.at(-1).note);
    }
    const next = all[s.leg + 1],
      [, word] = m;
    check(next, "這裡已經量完");
    check(
      word === "繞回" ||
        (word === "換內側" && next.j === 1) ||
        (word === "換外側" && next.j === 0) ||
        (next.jaw === word.slice(1) && next.jaw !== all[s.leg].jaw),
      "接下來是" + next.name + "，請確認要去的地方",
    );
    settleHere();
    goTo(s, s.leg + 1);
    moved = true;
    const to = cursor(s);
    log.push("繞回 " + (to ? name(to.t.tooth, to.j) : next.name));
    last = side = null;
    return null;
  };
  const target = (n, word) => {
    const t = present(n),
      all = legs(s),
      j = word ? sideOf(word) : (cursor(s)?.j ?? all[s.leg].j),
      leg = all.findIndex((a) => a.j === j && a.faces.some((f) => f.t === t));
    return { t, j, leg };
  };
  const margin = (at, m, words, values) => {
    const place = sideFor(at, m);
    if (!place) return null;
    const { n, j } = place,
      t = tooth(n);
    const list = words.map((word) => siteAt(t, j, word)),
      label = m[0].replace(RegExp(D + "+$"), "") + (values ?? "");
    if (list.some((a) => a.pd === null))
      return halt(at, {
        label,
        note: name(n, j) + "還沒有深度，先報深度才能記牙齦邊緣。",
      });
    if (values && list.some((a, i) => a.pd + values[i] < 0))
      return halt(at, {
        label,
        note: name(n, j) + "算出來 AL 會小於 0，有一個量錯了，請重量。",
        options: [
          {
            label: "先不收牙齦邊緣",
            text: upTo(at) + " " + after(at + m[0].length),
          },
        ],
      });
    list.forEach((a, i) =>
      Object.assign(
        a,
        values
          ? { margin_mm: values[i], cej: null }
          : { margin_mm: null, cej: "hidden" },
      ),
    );
    log.push(
      name(n, j) +
        words
          .map((word, i) =>
            !values
              ? word + " 看不到 CEJ"
              : word +
                (values[i] < 0 ? " 蓋 " + -values[i] : " 退 " + values[i]) +
                (t.is_implant ? "" : "，AL " + loss(t, list[i])),
          )
          .join("、"),
    );
    side = { n, j };
    return null;
  };
  // The side a correction is about. A tooth named without its side is asked.
  const sideFor = (at, m) => {
    const n = +(m[1] ?? side?.n),
      j = m[2] ? sideOf(m[2]) : n === side?.n ? side.j : undefined;
    check(n, "請先報數，或說出牙號和位置");
    present(n);
    if (j !== undefined) return { n, j };
    const rest = m[0].slice(m[1].length);
    choose(
      at,
      m[0].length,
      say(at, at + m[0].length).trim(),
      n + " 是哪一側？",
      [
        ...[0, 1].map((j) => [
          n + " 號" + sideName(j),
          sureTooth(String(n)) +
            sideName(j) +
            marked.slice(at + m[1].length, at + m[1].length + rest.length),
        ]),
      ],
    );
    return null;
  };
  // The order in which a side was read, as site names.
  const readOrder = (n, j) => orderOf(s, n, j).map((p) => siteName(j, p));

  try {
    if (!pd)
      for (const [, a, b] of raw
        .replaceAll("／", "/")
        .replace(/[０-９]/g, half)
        .matchAll(/(\d+)\s*\/\s*(\d+)/g))
        check(
          [a, b].every((v) => /^(?:1[0-9]|[0-9])$/.test(v)),
          "PD、AL 限 0–19，斜線數值請分組，例如 3/4 10/11。",
        );
    ({ marked, starts, commas, talk, unread, asks, aside } = settle(
      raw,
      s,
      unit,
    ));
    str = source = half(marked);
    for (;;) {
      let m,
        jumpTo = null;
      const at = source.length - str.length;
      // Part of a pair may already be read when something else comes between.
      const inside = !pd && digit.test(str[0] ?? "") && !certain(at);
      for (const offset of inside ? [at, at + 1] : [at]) {
        const c = openSite(),
          half = offset > at;
        if (talk.delete(offset) && c && (c.step || half))
          // Talk inside a face may have been a pair, such as 試試 for 四四.
          broken.push(c.n + "-" + c.j);
        const holes = unread.get(offset);
        if (!holes || jumpTo !== null) continue;
        const [hole, ...rest] = holes;
        if (hole.talk && !half) {
          aside.push(hole.talk);
          // Inside a face, or two syllables tight between numbers like 試試 for
          // 四四, it may have been a pair.
          if (c && (c.step || hole.tight)) broken.push(c.n + "-" + c.j);
          if (rest.length) unread.set(offset, rest);
          else unread.delete(offset);
          jumpTo = at;
          continue;
        }
        jumpTo = halt(at, {
          ...hole,
          label: half ? hole.lead + hole.stretch : hole.label,
          options: hole.choices,
        });
      }
      if (jumpTo !== null) {
        str = source.slice(jumpTo);
        continue;
      }
      if (done.has(at)) {
        str = str.slice(done.get(at));
        done.delete(at);
        continue;
      }
      if (!str) break;
      const go = (to) => {
        if (to === null) return false;
        str = source.slice(to);
        return true;
      };
      if (at >= (asks.at(-1)?.end ?? 0) && (!pd || certain(at))) {
        const found = unclear(at);
        if (found) {
          for (const item of found.items) present(item.n);
          asks.push(found);
        }
      }
      const ask = asks.at(-1),
        item = ask?.items.find((a) => a.offset === at);
      // The site it would fill as a depth, if one is still open.
      if (item && !certain(at)) {
        const c = openSite();
        item.depth = c && { n: c.n, j: c.j, p: c.p };
      }
      const bare = pd && digit.test(str[0]) && !certain(at);
      if (item && !item.depth) {
        m = [str.slice(0, ask.end - at)];
        log.push(ask.label + " 待確認");
      } else if (bare) {
        // PD alone: a word of digits must fill whole sides, or finish this one.
        const { to } = wordAt(at),
          c = cursor(s),
          chunk = marked.slice(at, to),
          follows = source.slice(to).match(/^(未)?(出血|溢膿)/);
        check(c, maybeText(maybeTooth) + "本象限已完成，請切換象限或補註");
        if (c.wait) {
          m = blocked(c, at);
        } else {
          const fits = (n) => (c.left === 3 ? n % 3 === 0 : n === c.left),
            all = readings(chunk),
            fit = all.filter((a) => fits(a.length)),
            // "3 2 3 1 1 出血" ends in a tooth, because the rest is whole.
            n = source.slice(to - 2, to),
            ends =
              follows &&
              to - at >= 2 &&
              !fit.length &&
              toothLike(to - 2) &&
              readings(chunk.slice(0, -2)).filter(
                (a) => !a.length || fits(a.length),
              );
          let list = fit;
          if (ends?.length) {
            list = ends;
            if (!ends[0].length) {
              const label = n + (follows[1] ?? "") + follows[2];
              present(n);
              m = [n + follows[0]];
              asks.push({
                items: [{ n: +n, offset: at, depth: null }],
                no: !!follows[1],
                what: follows[2],
                label,
                offset: at,
                end: at + m[0].length,
              });
              log.push(label + " 待確認");
            }
          }
          if (!m) {
            const waits =
              !list.length &&
              to === source.length &&
              !unread.has(to) &&
              all.some((a) => a.length < c.left);
            if (waits) list = all.filter((a) => a.length < c.left);
            const seen = [...chunk].map(value).join(" ");
            if (list.length !== 1) {
              const jump = halt(at, {
                label: spell(chunk, 1).trim(),
                note:
                  list.length > 1
                    ? "「" + seen + "」有不同的拆法，請選一種。"
                    : c.left < 3
                      ? name(c.t.tooth, c.j) +
                        "還差 " +
                        lacking(c) +
                        "，這段的數量不對。"
                      : "「" +
                        seen +
                        "」不是三個一組，" +
                        name(c.t.tooth, c.j) +
                        " 沒有對齊。",
                // Still being said when it reaches the end.
                open: to === source.length,
                partial: to === source.length && all.length === 1,
                fill: to === source.length && all.length === 1 ? all[0] : null,

                options:
                  list.length > 1
                    ? list.slice(0, 4).map((a) => ({
                        label: written(a, 1),
                        text: upTo(at) + " " + written(a, 1) + " " + after(to),
                      }))
                    : [],
              });
              if (go(jump)) continue;
            }
            // Offsets follow the characters. A split 十 shares its character.
            let offset = at;
            for (const v of list[0]) {
              store(cursor(s), [v], offset, 1);
              offset = Math.min(offset + 1, to - 1);
            }
            m = [source.slice(at, ends?.length ? to - 2 : to)];
          }
        }
      } else if (
        (m = str.match(grammar.notMissing)) &&
        areTeeth(at + 2, [m[1] + "缺牙", m[1]])
      ) {
        // The side just read belongs to a tooth that is not there.
        const n = s.h.at(-1)?.n;
        if (pairsOf(m[1]).includes(String(n))) {
          const { j } = s.h.at(-1);
          clearFace(s, tooth(n), j);
          log.push("清掉 " + name(n, j));
          for (let i = spans.length - 1; i >= 0; i--)
            if (spans[i].n === n && spans[i].j === j) spans.splice(i, 1);
          last = side = null;
        }
      } else if ((m = str.match(grammar.missing)) && areTeeth(at, m)) {
        const teeth = named(at, m, "缺牙"),
          full = teeth.filter((n) => examined(tooth(n)));
        if (full.length)
          choose(
            at,
            m[0].length,
            teeth.join("、") + "缺牙",
            full.join("、") + " 已有檢查資料，標成缺牙會清掉。",
            [
              [
                "清掉 " + full.join("、") + " 的資料，標成缺牙",
                full.map((n) => sureTooth(String(n)) + "清空").join("") +
                  teeth.map((n) => sureTooth(String(n))).join("") +
                  "缺牙",
              ],
              ["略過「" + teeth.join("、") + "缺牙」", ""],
            ],
          );
        else declareMissing(teeth);
      } else if ((m = str.match(grammar.implant)) && areTeeth(at, m)) {
        for (const n of named(at, m, "植體")) {
          const t = present(n);
          if (t.furcation !== null)
            choose(
              at,
              m[0].length,
              n + "植體",
              n + " 已經記了根叉，植體沒有根叉。",
              [
                [
                  "清掉根叉，標成植體",
                  sureTooth(String(n)) + "Fx" + sureTooth(String(n)) + "植體",
                ],
                ["略過「" + n + "植體」", ""],
              ],
            );
          else {
            t.is_implant = true;
            delete t.unsure;
            log.push(n + " 植體");
          }
        }
      } else if ((m = str.match(grammar.clear)) && certain(at)) {
        const n = tooth(m[1]).tooth;
        clearTooth(s, n, false);
        log.push(n + " 清空");
        last = side = null;
      } else if (
        (m = str.match(grammar.entrance)) &&
        (!m[1] || toothLike(at))
      ) {
        const n = m[1] ?? graded;
        check(n, "請說出牙號，例如「16 外側根叉二」");
        const t = present(n),
          grade = m[3] === "x" ? null : value(m[3]),
          where = {
            外側: "buccal",
            內側: "lingual",
            近心: "mesial",
            遠心: "distal",
          }[m[2].slice(-2)],
          scale = scaleOf("furcation", t.furcation_scale);
        if (m[1] && openSite() && !certain(at)) named(at, m, "");
        check(fi(t), n + " 未開放根叉紀錄");
        check(!t.is_implant, n + " 是植體，沒有根叉");
        check(
          entrances(t).includes(where),
          n + " 的根叉沒有" + m[2] + "這個入口",
        );
        check(
          grade === null || allows("furcation", t.furcation_scale, grade),
          "根叉目前用「" + scale.name + "」，沒有 " + grade + " 級",
        );
        setEntrance(t, where, grade);
        graded = n;
        log.push(n + " " + m[2] + "根叉 " + (grade ?? "未記"));
      } else if ((m = str.match(grammar.grade)) && areTeeth(at, m)) {
        const kind = m[2] === "F" ? "furcation" : "mobility",
          grade = m[3] === "d" ? "D" : m[3] === "x" ? null : value(m[3]),
          rest = labels[kind] + " " + (grade ?? "未記");
        for (const n of named(at, m, rest)) {
          const t = present(n),
            scale = scaleOf(kind, t[kind + "_scale"]);
          check(kind === "mobility" || fi(t), n + " 未開放根叉紀錄");
          if (kind === "furcation" && t.is_implant) {
            choose(at, m[0].length, n + rest, n + " 是植體，沒有根叉。", [
              ["不收「" + n + rest + "」", ""],
            ]);
            continue;
          }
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
          graded = n;
          log.push(n + " " + rest);
        }
      } else if ((m = str.match(grammar.rest))) {
        const kind = m[1] === "F" ? "furcation" : "mobility",
          n = ungraded(s, kind).length;
        restNormal(s, kind);
        log.push(labels[kind] + "其餘正常 " + n + " 顆");
      } else if ((m = str.match(grammar.sites)) && areTeeth(at, m)) {
        const j = sideOf(m[2]),
          no = m[4] ?? "";
        for (const n of named(at, m, m[2] + m[3] + no + m[5]))
          sign(n, j, m[3], no, m[5]);
      } else if ((m = str.match(grammar.restDry))) {
        // Only sites that were measured. The rest stay unrecorded.
        const key = KEY[m[1]],
          rest = route(s)
            .flatMap(faces)
            .filter((a) => a.pd != null && a[key] == null);
        check(rest.length, "沒有已量測而未記" + m[1] + "的位點");
        for (const a of rest) a[key] = false;
        log.push("其餘 " + rest.length + " 點未" + m[1]);
      } else if (
        (m = str.match(grammar.sideless)) &&
        toothLike(at) &&
        // Usually this is the last depth of a side and then where it bled.
        (certain(at) ||
          unlikelyDepth(+m[1]) ||
          !filledBy(m[2]) ||
          looksBack(+m[1]))
      ) {
        // At the end of a side only one side of this tooth has numbers, so that
        // side bled. A depth right behind other numbers may be one too many.
        const t = present(m[1]),
          c = cursor(s),
          read = [0, 1].filter((j) =>
            siteWords(m[2]).every((w) => siteAt(t, j, w).pd !== null),
          ),
          loose =
            !certain(at) &&
            !unlikelyDepth(t.tooth) &&
            at > 0 &&
            digit.test(source[at - 1]);
        if ((!c || c.wait) && read.length === 1 && !loose) {
          sign(t.tooth, read[0], m[2], m[3] ?? "", m[4]);
          str = str.slice(m[0].length);
          continue;
        }
        const n = present(m[1]).tooth,
          rest = m[2] + (m[3] ?? "") + m[4],
          open = !certain(at) && filledBy(m[2]);
        choose(
          at,
          m[0].length,
          n + rest,
          c?.wait && loose
            ? "這一側已經報滿，" + n + " 是牙號，還是前面多報了一組？"
            : n + " 是哪一側？",
          [
            ...[0, 1].map((j) => [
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
          ],
        );
        if (c?.wait && loose && looseFaces().length)
          asks.at(-1).choices.unshift({
            ...restart(at),
            label: "前面多報了一組，" + restart(at).label,
          });
      } else if ((m = str.match(grammar.sign))) {
        const no = m[3] ?? "",
          what = m[4];
        if (m[1] || m[2]) {
          const words = m[2];
          check(side && words, "請說出牙號和位點，例如「16 外側近心出血」");
          const j = m[1] ? sideOf(m[1]) : side.j,
            t = present(side.n),
            empty = siteWords(words).filter(
              (word) => siteAt(t, j, word).pd === null,
            );
          if (empty.length && !side.said) {
            const label = name(side.n, j) + empty.join("、");
            const jump = halt(at, {
              label: m[0],
              range: true,
              note: label + "還沒有數字，可能漏報了一組。",
              options: [
                {
                  label: "先不收「" + m[0] + "」",
                  text: upTo(at) + " " + after(at + m[0].length),
                },
              ],
            });
            if (go(jump)) continue;
          }
          sign(side.n, j, words, no, what, side.said);
        } else {
          check(last, "請指定" + what + "位點或接在數值對後方");
          const a = spans.length ? s.h.at(-1) : before;
          last[KEY[what]] = !no;
          log.push(
            (spans.length ? "" : "前一批最後一點 ") +
              name(a.n, a.j) +
              siteName(a.j, a.p) +
              " " +
              no +
              what,
          );
        }
      } else if ((m = str.match(grammar.next))) {
        if (go(aligned(at, m[0].length, "下一顆"))) continue;
        const c = cursor(s);
        if (c && !c.wait && (settledHere || (!spans.length && !s.h.length))) {
          const n = name(c.t.tooth, c.j),
            jump = halt(at, {
              label: "下一顆",
              note: n + "還沒有數字就說「下一顆」，可能漏聽了一整面。",
              options: [
                {
                  label: n + " 留白，往下一顆",
                  text: upTo(at) + " 跳過 " + after(at + m[0].length),
                },
                {
                  label: "不收這句「下一顆」",
                  text: upTo(at) + " " + after(at + m[0].length),
                },
              ],
            });
          if (go(jump)) continue;
        }
        settleHere();
      } else if ((m = str.match(grammar.wrap))) {
        if (go(wrap(at, m))) continue;
      } else if ((m = str.match(grammar.skip)) && (!m[1] || certain(at))) {
        const c = cursor(s),
          { t, j } =
            m[1] || m[2]
              ? target(m[1] ?? c?.t.tooth, m[2])
              : { t: c?.t, j: c?.j };
        check(t && (m[1] || !c.wait), "這一側沒有要跳過的牙");
        if (face(t, j).some((a) => a.pd !== null)) {
          const n = name(t.tooth, j),
            jump = halt(at, {
              label: say(at, at + m[0].length).trim(),
              range: true,
              note: n + "已經有數字，跳過會清掉。",
              options: [
                {
                  label: "清掉 " + n + "，留白",
                  text:
                    redo(t.tooth, j, at) +
                    " " +
                    t.tooth +
                    "號" +
                    sideName(j) +
                    "跳過 " +
                    after(at + m[0].length),
                },
              ],
            });
          if (go(jump)) continue;
        }
        if (atTail(t, j)) keepDoubt();
        setSkipped(t, j, true);
        log.push(name(t.tooth, j) + " 留白");
        // Leaving out the tooth whose turn it is shows that the count fits.
        if (c && t === c.t && j === c.j) settleHere();
        settledHere = false;
        moved = true;
        last = side = null;
      } else if ((m = str.match(grammar.jump))) {
        if (go(aligned(at, m[0].length, say(at, at + m[0].length).trim())))
          continue;
        const { t, j, leg } = target(m[1], m[2]),
          n = t.tooth;
        if (face(t, j).every((a) => a.pd !== null))
          choose(at, m[0].length, "跳到 " + n, name(n, j) + "已經有數字了。", [
            ["重報 " + name(n, j), sureTooth(String(n)) + sideName(j) + "重報"],
            ["略過「跳到 " + n + "」", ""],
          ]);
        else {
          if (atTail(t, j)) keepDoubt();
          setSkipped(t, j, false);
          settleHere();
          goTo(s, leg, n);
          log.push("跳到 " + name(n, j));
          moved = true;
          settledHere = false;
          last = side = null;
        }
      } else if ((m = str.match(grammar.again)) && certain(at + !!m[1])) {
        const { t, j, leg } = target(m[2], m[3]),
          list = legs(s)[leg].faces,
          i = list.findIndex((f) => f.t === t),
          redone = m[1] ? list.slice(i) : [list[i]],
          had = redone.filter((f) => face(f.t, f.j).some((a) => a.pd !== null));
        for (const f of redone) clearFace(s, f.t, f.j);
        spans = spans.filter(
          (a) => !redone.some((f) => f.t.tooth === a.n && f.j === a.j),
        );
        goTo(s, leg, t.tooth);
        log.push(
          (m[1] ? "從 " : "") +
            name(t.tooth, j) +
            " 重報" +
            (had.length > 1 ? "，清掉 " + had.length + " 面" : ""),
        );
        straddle(false);
        moved = true;
        settledHere = false;
        last = side = null;
      } else if ((m = str.match(grammar.back))) {
        check(s.h.length, "沒有可回退的紀錄");
        const { n, j } = s.h.at(-1);
        clearFace(s, tooth(n), j);
        spans = spans.filter((a) => a.n !== n || a.j !== j);
        goTo(
          s,
          legs(s).findIndex(
            (leg) => leg.j === j && leg.faces.some((f) => f.t.tooth === n),
          ),
          n,
        );
        settledHere = false;
        straddle(false);
        moved = true;
        log.push("重填 " + name(n, j));
        last = side = null;
      } else if ((m = str.match(grammar.change)) && (!m[1] || toothLike(at))) {
        const from = at + m[0].length - m[4].length,
          to = pd ? wordAt(from).to : from + 2;
        m[0] = source.slice(at, to);
        const list = pd
          ? readings(marked.slice(from, to)).filter((a) => a.length === 1)
          : [[...m[4].slice(0, 2)].map(value)];
        check(
          list.length === 1 && list[0].length === unit,
          pd ? "請說要改成幾 mm" : "請說 PD 和 AL 兩個數字",
        );
        const place = sideFor(at, m);
        if (!place) {
          str = source.slice(to);
          continue;
        }
        const { n, j } = place,
          t = tooth(n);
        const word =
            m[3] ??
            (m[1] || m[2] || !last
              ? null
              : positions[sites.indexOf(last.site)]),
          a = word && siteAt(t, j, word);
        check(a, "請說出是近心、正中還是遠心");
        if (a.pd === null) {
          const jump = halt(at, {
            label: say(at, at + m[0].length).trim(),
            note: name(n, j) + word + "還沒有數字，不能改。",
          });
          if (go(jump)) continue;
        }
        const old = pd ? a.pd : a.pd + "/" + a.al;
        check(
          !pd || a.margin_mm === null || list[0][0] + a.margin_mm >= 0,
          name(n, j) + word + "算出來 AL 會小於 0，請重量",
        );
        Object.assign(a, { pd: list[0][0], al: pd ? null : list[0][1] });
        log.push(name(n, j) + word + " " + old + " 改成 " + list[0].join("/"));
        last = a;
        side = { n, j };
      } else if ((m = str.match(grammar.signed))) {
        // The numbers behind the last sign belong to it: one word, or up to three
        // when each number was said on its own. A site has just one.
        const sign = m[0].search(/[⊖⊕⊟⊞][^⊖⊕⊟⊞]*$/) + at + 1;
        let { to } = wordAt(sign);
        while (
          to - sign < 3 &&
          !RegExp(SITE).test(m[0]) &&
          wordAt(sign).to === sign + 1 &&
          wordAt(to).to === to + 1
        )
          to++;
        m[0] = source.slice(at, to);
        choose(
          at,
          m[0].length,
          say(at, at + m[0].length).trim(),
          "聽到正負號，各家的意思不同，所以沒有記。牙齦退到 CEJ 以下請說「退縮」，蓋過 CEJ 請說「蓋過」，後面只報數字。",
          [["先不收這段，等一下重說", ""]],
        );
      } else if (
        (m = str.match(grammar.margin) ?? str.match(grammar.noMargin)) &&
        (!m[1] || toothLike(at))
      ) {
        if (!pd)
          choose(
            at,
            m[0].length,
            say(at, at + m[0].length).trim(),
            "現在是 PD、AL 成對報，AL 已經報了，不收牙齦邊緣。",
            [["不收這段", ""]],
          );
        else if (!m[4]) {
          const jump = margin(at, m, m[3] ? [m[3]] : positions, null);
          if (go(jump)) continue;
        } else {
          const from = at + m[0].length - m[5].length,
            { to } = wordAt(from);
          m[0] = source.slice(at, to);
          const place = sideFor(at, m);
          if (!place) {
            str = source.slice(to);
            continue;
          }
          const { n, j } = place,
            words = m[3] ? [m[3]] : readOrder(n, j),
            fit = readings(marked.slice(from, to)).filter(
              (a) => a.length === words.length,
            );
          if (fit.length !== 1) {
            const digits = marked.slice(from, to),
              one = readings(digits).filter((a) => a.length === 1);
            choose(
              at,
              m[0].length,
              say(at, to).trim(),
              one.length === 1
                ? m[4] + "是哪一點？"
                : m[4] + "要三個數字，或說出是哪一點。",
              [
                ...(one.length === 1 && !m[3]
                  ? words.map((w) => [
                      w + m[4] + " " + one[0][0],
                      (m[1] ? sureTooth(m[1]) : "") +
                        (m[2] ?? "") +
                        w +
                        m[4] +
                        digits,
                    ])
                  : []),
                ["不收這段", ""],
              ],
            );
          } else {
            const jump = margin(
              at,
              m,
              words,
              fit[0].map((v) => (m[4] === "蓋過" && v ? -v : v)),
            );
            if (go(jump)) continue;
          }
        }
      } else if (certain(at)) {
        // A tooth number said on its own checks where the next numbers belong.
        const n = +str.slice(0, 2),
          follows = str.slice(2);
        present(n);
        check(
          heard.test(follows[0] ?? "") ||
            digit.test(follows[0] ?? "") ||
            /^(?:下顆|$)/.test(follows),
          n + " 號要做什麼？例如「16 外側近心出血」「16 動搖度二」",
        );
        const c = cursor(s);
        if (!follows && c?.t.tooth !== n)
          throw Error(
            n + " 號要做什麼？例如「16 外側近心出血」「16 動搖度二」",
          );
        check(c, maybeText(maybeTooth) + "本象限已完成，請切換象限或補註");
        m = [str.slice(0, 2)];
        if (c.wait) m = blocked(c, at);
        else if (c.t.tooth !== n) {
          const list = legs(s)[s.leg].faces,
            f = list.find((f) => f.t.tooth === n),
            full = f && face(f.t, f.j).every((a) => a.pd !== null),
            jump =
              aligned(at, 2, n + "號") ??
              halt(at, {
                range: true,
                label: n + "號",
                note:
                  "接下來應該是 " +
                  name(c.t.tooth, c.j) +
                  "，你說 " +
                  n +
                  "。前面可能多報或少報了一面。",
                options: !f
                  ? []
                  : [
                      {
                        label: full
                          ? "重報 " + name(n, f.j)
                          : "就從 " + n + " 開始，中間先留白",
                        text:
                          upTo(at) +
                          " " +
                          (full
                            ? n + "號" + sideName(f.j) + "重報 "
                            : "跳到" + n + "號 ") +
                          after(at + 2),
                      },
                    ],
              });
          if (go(jump)) continue;
        } else if (c.left < 3) {
          if (go(aligned(at, 2, n + "號"))) continue;
        } else settleHere();
        settledHere = false;
      } else if (!pd && digit.test(str[0]) && /^.[^0-9①-⑩]/.test(str)) {
        // Something else is said after half a pair, so a number was lost here.
        const c = cursor(s),
          n = c && !c.wait && following(),
          next = str.slice(1).match(grammar.next);
        const jump = halt(at, {
          range: true,
          label: value(str[0]) + (next ? " 下一顆" : ""),
          note:
            (c && !c.wait ? name(c.t.tooth, c.j) + "的" : "") +
            "「" +
            value(str[0]) +
            "」沒有成對，漏了一個數字。後面的還沒存。",
          options:
            next && n && onlyThis(c) && digit.test(source.slice(at + 1))
              ? [
                  {
                    label: c.t.tooth + " 先留白，後面從 " + n + " 照收",
                    text:
                      redo(c.t.tooth, c.j, at) +
                      " 跳到" +
                      n +
                      "號 " +
                      after(at + 1 + next[0].length),
                  },
                ]
              : [],
        });
        if (go(jump)) continue;
      } else if (!pd && digit.test(str[0])) {
        check(
          str.length > 1,
          "最後的「" + value(str) + "」還沒有成對，請補另一個數字",
        );
        const c = cursor(s);
        check(c, maybeText(maybeTooth) + "本象限已完成，請切換象限或補註");
        if (c.wait) m = blocked(c, at);
        else {
          // People pause between faces, but also inside one. A single stretch of
          // whole faces that begins inside a face proves nothing. Two in a row
          // do, and so does one right behind half a pair.
          const split = starts.has(at + 1),
            { to } = wordAt(at + split),
            size = to - at - split;
          const begins = split || starts.has(at) || !at,
            whole =
              begins &&
              size > 0 &&
              size % 6 === 0 &&
              heard.test(marked[at + split]) &&
              (split || c.left < 3),
            twice = whole && (split || s.straddled);
          if (begins) straddle(whole);
          if (twice) {
            const n = following(),
              tail = after(at + split),
              jump = halt(at, {
                label: short(say(at + split, to).trim()),
                range: true,
                note:
                  name(c.t.tooth, c.j) +
                  "還差 " +
                  lacking(c) +
                  "，" +
                  (split ? "" : "連續兩段") +
                  "後面卻是完整的一面，前面可能少報或多報了。",
                open: to === source.length,
                options: [
                  ...(n && onlyThis(c)
                    ? [
                        {
                          label: c.t.tooth + " 先留白，後面從 " + n + " 照收",
                          text:
                            redo(c.t.tooth, c.j, at) +
                            " 跳到" +
                            n +
                            "號 " +
                            tail,
                        },
                      ]
                    : []),
                  ...(split
                    ? []
                    : [
                        {
                          label: "沒有少，照順序收",
                          text:
                            upTo(at) +
                            " " +
                            written([...source.slice(at, to)].map(value), 2) +
                            " " +
                            after(to),
                        },
                      ]),
                ],
              });
            if (go(jump)) continue;
          }
          const n = +str.slice(0, 2),
            follows = str.slice(2).match(/^未?(?:出血|溢膿)/);
          if (follows && !settledPair(at) && everyday(n) && looksBack(n))
            maybeTooth.push({
              n: c.t.tooth,
              j: c.j,
              p: c.p,
              offset: at,
              tooth: n,
              text:
                upTo(at) +
                " " +
                n +
                "號" +
                follows[0] +
                " " +
                after(at + 2 + follows[0].length),
            });
          store(c, [value(str[0]), value(str[1])], at, 2);
          m = [str.slice(0, 2)];
        }
      } else if (unread.size) {
        // What was read belongs to the command that could not be understood.
        const hole = [...unread.values()][0][0],
          jump = halt(at, { ...hole, options: hole.choices });
        if (go(jump)) continue;
      } else
        throw Error(
          str.startsWith("不對")
            ? "「不對」後面請接這一面新的數字"
            : "無法解析「" +
                spell(str.slice(0, 10), unit).trim() +
                "」，請確認" +
                (pd ? "數字" : " PD／AL 成對") +
                "及口令",
        );
      str = str.slice(m[0].length);
      if (!/(?:出血|溢膿)$/.test(m[0]) && !spans.length) last = side = null;
    }
    if (!log.length && settledHere) {
      const c = cursor(s);
      log.push(
        "已對齊" + (c && !c.wait ? "，接著報 " + name(c.t.tooth, c.j) : ""),
      );
    }
    check(log.length || aside.length || asks.length, "請輸入口令");
    // Depth is only a placeholder in the prefix. Nothing is returned to commit.
    check(
      !asks.length,
      asks[0]?.note ??
        "「" +
          asks[0]?.label +
          "」可能是牙號，也可能是" +
          (pd ? "深度" : " PD／AL") +
          "，請先確認。",
    );
  } catch (error) {
    error.prefix = result(str);
    throw error;
  }
  return result("");

  // Numbers that arrive when this part of the route has no room left.
  function blocked(c, at) {
    if (!c.gaps.length) throw Error(sideName(c.j) + "已完成，請先說「繞回」");
    const { t, j } = c.gaps[0],
      n = name(t.tooth, j);
    asks.push({
      label: spell(str.slice(0, 2), unit).trim(),
      note: "這一側走到底了，" + n + "還空著。",
      items: [],
      offset: at,
      end: at,
      halt: true,
      at: { n: t.tooth, j },
      choices: [
        {
          label: "這些數字從 " + n + " 開始",
          text:
            upTo(at) + " 跳到" + t.tooth + "號" + sideName(j) + " " + after(at),
        },
        { label: "先不收這些數字", text: upTo(at) },
      ],
    });
    throw Error(asks.at(-1).note);
  }
  function result(tail) {
    return {
      s,
      log,
      warn,
      early,
      asks,
      aside,
      broken,
      late: late.filter((f) => lateOf(s).includes(faceKey(f.n, f.j))),
      // Depths that may have been a tooth, with the command that reads them so.
      maybeTooth: maybeTooth.filter((a) =>
        spans.some((b) => b.n === a.n && b.j === a.j && b.offset === a.offset),
      ),
      source,
      marked,
      starts,
      spans,
      // Faces not yet checked by 下一顆, a tooth number or the end of a side.
      loose: looseOf(s),
      tail,
    };
  }
}
const short = (text) => (text.length > 42 ? text.slice(0, 40) + "…" : text);

// The settled text of a result as single characters, with its pauses.
const letters = ({ marked, starts }) =>
  Array.from(marked, (c, i) => (starts?.has(i) ? " " : "") + c);
// Write the user's answer into the command. places[i] lists the sites, such as
// "外側近心", when item i is a tooth. Items without places are depths.
export function answer(result, asks, places = []) {
  const text = letters(result),
    unit = unitOf(result.s);
  for (const { items, no, what = "出血", offset, end } of [...asks].reverse()) {
    if (!items.length) continue;
    const word = (no ? "未" : "") + what;
    text.splice(
      offset,
      end - offset,
      " ",
      ...items.map(
        ({ n }, i) =>
          places[i]?.map((at) => " " + n + at + word + " ").join("") ??
          full(String(n)),
      ),
      places[items.length - 1] ? "" : word,
    );
  }
  return spell(text.join(""), unit);
}

// Rebuild only the selected face. Keep commands and BOP in the original order.
export function replaceFace(result, n, j, raw, consume) {
  const entries = result.spans.filter((a) => a.n === n && a.j === j),
    unit = unitOf(result.s),
    ask = unit === 1 ? "請只報三個 PD" : "請只報三組 PD／AL";
  check(
    entries.length && entries[0].step === 0,
    "此面從先前批次開始，請改用表格更正",
  );
  check(!/出血|溢膿/.test(raw), ask);
  const fresh = parse(setReport([init(1)], reportOf(result.s))[0], raw);
  check(fresh.spans.length === 3 && fresh.log.length === 3, ask);
  const start = entries[0].offset,
    text = letters(result),
    values = fresh.spans.map(({ n, j, p }) => {
      const a = face(toothOf(fresh.s, n), j)[p];
      return written(unit === 1 ? [a.pd] : [a.pd, a.al], unit);
    });
  if (consume !== entries.length * unit) {
    check(
      RegExp("^" + D + "+$").test(
        result.source.slice(start, start + consume),
      ) && start + consume <= result.source.length,
      "範圍跨越指令，請直接修正口令",
    );
    text.splice(
      start,
      consume,
      " " + values.join(unit === 1 ? "/" : " ") + " ",
    );
  } else if (unit === 1)
    text.splice(start, consume, " " + values.join("/") + " ");
  else
    for (let i = entries.length - 1; i >= 0; i--)
      text.splice(
        entries[i].offset,
        2,
        " " +
          values.slice(i, i === entries.length - 1 ? 3 : i + 1).join(" ") +
          " ",
      );
  return spell(text.join(""), unit);
}
