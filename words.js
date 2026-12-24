// Turns what was said or typed into the parser's own short code.
//   0-9    a heard digit            ０-９  a depth typed with a slash
//   ①-⑩    a heard 10–19            ⑴-⑽    10–19 typed with a slash
//   ₀-₉    a tooth number for sure  ٠-٩  a number listed with 、 before a tooth
//   M F R  mobility, furcation, step back
// Whatever is still unclear comes back as a question, never as a guess.
const shift = (from, to) => {
  const by = to.charCodeAt(0) - from.charCodeAt(0),
    last = String.fromCharCode(from.charCodeAt(0) + 9);
  const range = RegExp("[" + from + "-" + last + "]", "g");
  return (str) =>
    str.replace(range, (c) => String.fromCharCode(c.charCodeAt(0) + by));
};
export const full = shift("0", "０");
export const sureTooth = shift("0", "₀");
const listedTooth = shift("0", "٠");
const narrow = shift("０", "0"),
  plainTooth = shift("₀", "0"),
  plainListed = shift("٠", "0"),
  typedTens = shift("⑴", "①");
export const half = (str) => plainListed(plainTooth(narrow(str)));
const ten = (n) => String.fromCharCode(0x2460 + n - 10),
  typedTen = (n) => String.fromCharCode(0x2474 + n - 10);
export const value = (c) =>
  c >= "①" && c <= "⑩" ? c.charCodeAt(0) - 0x2460 + 10 : Number(c);

// Other ways to say the same thing. Runs top to bottom: compounds before their
// halves, negatives before positives.
const same = [
  [/(mesio|disto|mid)-?\s*(?:buccal|labial|facial)/g, "$1外側"],
  [/(mesio|disto|mid)-?\s*(?:palatal|lingual)/g, "$1內側"],
  [/(?:buccal|labial|facial)(?:\s*side)?/g, "外側"],
  [/(?:palatal|lingual)(?:\s*side)?/g, "內側"],
  // 夾側 and 鄂側 are how speech recognition may write 頰側 and 顎側.
  [/(?:頰|頬|颊|夾|唇)(?:側|侧|面)|外侧/g, "外側"],
  [/(?:顎|腭|齶|鄂|舌)(?:側|侧|面)|内侧/g, "內側"],
  [/mesi(?:al|o)|近中/g, "近心"],
  [/dist(?:al|o)|远心|遠中|远中/g, "遠心"],
  [/mid(?:dle)?|中央|中間|中间|中點/g, "正中"],
  [/((?:近心|正中|遠心)+)[\s、,，]*(外側|內側)/g, "$2$1"],
  [
    /(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,
    "未出血",
  ],
  [
    /(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,
    "出血",
  ],
  [/(?:三點|三個點|三个点|整面|全部|全)都?(?=未?出血)/g, "都"],
  [/missing|缺失/g, "缺牙"],
  [/(?:mobility|動搖度?|动摇度?|搖動度?|摇动度?|搖度|摇度|搖|摇)/g, "動搖度"],
  [/furcation(?:\s*involvement)?|根分叉|根分岔|根岔|分叉|分岔|fi/g, "根叉"],
  [
    /(動搖度|根叉)\s*(?:class|grade|degree)?\s*(one|two|three)/g,
    (_, a, b) => a + { one: 1, two: 2, three: 3 }[b],
  ],
  [/(動搖度|根叉)\s*(?:class|grade|degree)/g, "$1"],
  [/(?:其他|其它|其余|剩下)的?/g, "其餘"],
  [/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g, "不對"],
  [/绕回|繞迴|換(?:到)?內側|换内侧|換側|換邊|換面/g, "繞回"],
  [/重来/g, "重來"],
  [/上[一1][颗顆]/g, "上一顆"],
  [/号/g, "號"],
  // "16 和 17" lists teeth just as "16、17" does.
  [
    /(?<=[0-9一二三四五六七八號])\s*(?:和|跟|與|及|還有)\s*(?=[0-9一二三四十])/g,
    "、",
  ],
];
// The same command at the start of a recording, before any of this has run.
export const spokenWrap =
  /^\s*(?:繞回|绕回|繞迴|[換换]到?(?:內|内|顎|腭|舌)[側侧]|換側|換邊|換面)/;
export const canonical = (raw) =>
  same.reduce((text, [from, to]) => text.replace(from, to), raw.toLowerCase());

const encode = (text) =>
  text
    .replaceAll("動搖度", "M")
    .replaceAll("根叉", "F")
    .replace(/上一顆|重來/g, "R")
    .replace(
      /[零〇一二兩三四五六七八九幺]/g,
      (c) => "0012234567891"["零〇一二兩三四五六七八九幺".indexOf(c)],
    )
    .replace(/十([0-9]?)/g, (_, d) => ten(10 + Number(d)))
    .replace(/([MF])其餘正常/g, (_, c) => "其餘" + c + "0")
    .replace(/([MF])正常/g, (_, c) => c + "0")
    .replace(/([MF])(?:未檢查|沒檢查|沒有檢查|未記)/g, "$1x")
    .replace(/([MF][0-9d①-⑩])[度級级]/g, "$1");

// Words that carry nothing for the chart, even inside a command.
const filler =
  /那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g;
const known =
  /^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|外側|內側|近心|正中|遠心|未?出血|缺牙|繞回|號牙?|都|其餘|不對)+$/;
// "一點", "一下" and "三十秒" hold a number that is not a depth.
const idiom =
  /1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g;
// Commands that cannot be done yet. Passing over them quietly would leave the
// next numbers on the wrong tooth, so they stop like an unread number does.
const later =
  /跳過|跳到|下一[顆颗]|植體|溢膿|流膿|退縮|蓋過|改成|改(?=[0-9一二三四五六七八九十])/;
const break_ = "\\s、,，。；;！!？?",
  pieces = RegExp("[" + break_ + "]+|[^" + break_ + "]+", "g"),
  space = RegExp("^[" + break_ + "]");

const T = "[1-4][1-8]";
// 十六 names a tooth when a side, a grade, 缺牙 or 號 follows, also in a list.
const spokenTooth = RegExp(
  "([2-4]?)([②-⑨])(?=(?: *、 *(?:" +
    T +
    "|[2-4]?[②-⑨])(?:號牙?)?)*(?:號| *(?:外側|內側|缺牙|M|F)))",
  "g",
);
const bleedingJoined = RegExp(
  "(?<![0-9])" + T + "(?: *、 *" + T + ")+(?=[ 、]*未?出血)",
  "g",
);
const teethJoined = RegExp(
  "(?<![0-9])((?:" + T + " *、 *)+)(?=[₁-₄][₁-₈])",
  "g",
);
// As a depth, 16 would be PD 1 and AL 6. Nobody expects a gap that wide.
export const unlikelyDepth = (n) => (n % 10) - Math.floor(n / 10) >= 4;
// Bleeding with PD 1 is rare too, so 11出血 may well be about tooth 11.
export const likelyDepth = (n) => n >= 20 && !unlikelyDepth(n);

// Speech often comes without spaces. These tokens cut such text where it stops
// making sense, so that what was read before that point is kept.
const D = "[0-9０-９⑴-⑽零〇一二兩三四五六七八九幺十]";
const tokens = [
  ["later", RegExp(later.source, "y")],
  // The start of 上一顆 or 下一顆. Its 一 is not a depth.
  ["cut", /[上下][一1]$/y],
  [
    "idiom",
    RegExp(
      "[一1](?:點|下(?![一1][顆颗])|會|起|直|樣|定|邊|些|半)|" +
        D +
        "+(?:秒|分鐘|個|次|天|週|歲|年|遍)",
      "y",
    ),
  ],
  [
    "whole",
    RegExp(
      "(?:動搖度|根叉)(?:十" +
        D +
        "?|" +
        D +
        "|d|其餘正常|正常|未檢查|沒檢查|沒有檢查|未記)[度級级]?|未?出血|缺牙|繞回|上一顆|重來",
      "y",
    ),
  ],
  ["open", /動搖度|根叉|外側|內側|近心|正中|遠心|號牙?|都|其餘|不對/y],
  ["number", RegExp(D, "y")],
  ["filler", RegExp(filler.source, "y")],
  ["other", /[^]/y],
];
function tokenize(piece) {
  const out = [];
  for (let at = 0; at < piece.length;) {
    for (const [type, pattern] of tokens) {
      pattern.lastIndex = at;
      const m = pattern.exec(piece);
      if (!m) continue;
      out.push({ type, text: m[0] });
      at += m[0].length;
      break;
    }
  }
  return out;
}
const unread = (t) => ["other", "idiom", "cut", "later"].includes(t?.type);
// Beginnings of a command that names its tooth first, such as 一六頰(側).
const takesTooth =
  /^(?:[頰頬颊夾唇顎腭齶鄂舌外內内近遠远正中缺動动搖摇根分植溢流]|[a-z])/;

// Filler that makes a word with the syllable behind it or in front of it.
const before = /^[好也的]$/,
  behind = /^[好的啊喔哦欸嘛吧]$/;

// Cut a piece that can not be read as a whole. odd tells that a number without
// its partner came before it. Returns parts that are read, put aside or lost.
function cut(piece, s, odd) {
  const list = tokenize(piece),
    parts = [];
  let run = [];
  const text = (some) => some.map((t) => t.text).join(""),
    flush = () => {
      if (run.length) parts.push({ piece: text(run) });
      run = [];
    };
  for (let i = 0; i < list.length;) {
    if (!unread(list[i])) {
      if (list[i].type === "number") odd = !odd;
      run.push(list[i++]);
      continue;
    }
    // One stretch of talk, with any command words inside it.
    let end = i + 1;
    for (let k = end; k < list.length && list[k].type !== "number"; k++)
      if (unread(list[k])) {
        if (list[k].type === "later" || list[i].type === "later") break;
        end = k + 1;
      }
    let lost = list.slice(i, end);
    const solid = run.filter((t) => t.type !== "filler").at(-1),
      next = list.slice(end).find((t) => t.type !== "filler"),
      words = text(lost),
      command =
        solid?.type === "open" ||
        lost.some((t) => t.type === "later" || t.type === "cut") ||
        /^[a-z]/.test(words);
    // Whole pairs before it, and more than one syllable: that was talk. A single
    // one next to numbers is more likely a number that was misheard. 好痛 and
    // 痛啊 are two, though 好 and 啊 are filler elsewhere.
    const lead = before.test(run.at(-1)?.text) ? run.at(-1).text : "",
      trail = behind.test(list[end]?.text) ? list[end].text : "",
      talk = lead + words + trail;
    if (
      !command &&
      !odd &&
      talk.length > 1 &&
      (!next || next.type === "number")
    ) {
      if (lead) run.pop();
      if (trail) end++;
      const tight =
        talk.length === 2 &&
        run.at(-1)?.type === "number" &&
        list[end]?.type === "number";
      flush();
      parts.push({ piece: talk, aside: true, tight });
      i = end;
      continue;
    }
    // Take back what belongs to the same command or the same pair.
    const taken = [];
    let numbers = 0;
    const back = () => {
      const t = run.pop();
      if (t.type === "number") {
        odd = !odd;
        numbers++;
      }
      taken.unshift(t);
    };
    while (["open", "filler"].includes(run.at(-1)?.type)) back();
    if (taken.some((t) => t.type === "open") || takesTooth.test(words)) {
      const tail = run.slice(-2);
      if (
        tail.length === 2 &&
        !odd &&
        tail.every((t) => t.type === "number") &&
        isTooth(s, encode(text(tail)))
      ) {
        back();
        back();
      }
    } else if (odd && run.at(-1)?.type === "number") back();
    else if (
      !command &&
      !odd &&
      words.length === 1 &&
      list[end]?.type === "number"
    )
      lost = [...lost, list[end++]];
    flush();
    parts.push({
      piece: text([...taken, ...lost]),
      lost: true,
      later: lost.find((t) => t.type === "later")?.text,
    });
    // Nothing after a lost number can be placed for sure.
    if (end < list.length) parts.push({ piece: text(list.slice(end)) });
    return parts;
  }
  flush();
  return parts;
}

const inPairs = (list) => {
  const out = [];
  for (let i = 0; i < list.length; i += 2)
    out.push(list.slice(i, i + 2).join("/"));
  return out.join(" ");
};
const short = (text) => (text.length > 42 ? text.slice(0, 40) + "…" : text);

export function settle(raw, s) {
  const text = canonical(narrow(raw).replaceAll("／", "/")).replace(
    /(1[0-9]|[0-9])\s*\/\s*(1[0-9]|[0-9])/g,
    (_, ...pair) =>
      pair
        .slice(0, 2)
        .map((v) => (v >= 10 ? typedTen(+v) : full(v)))
        .join(""),
  );
  const asks = [],
    aside = [],
    breaks = [],
    parts = [];
  // Whether the numbers read so far leave one without its partner.
  let odd = 0;
  for (const piece of text.match(pieces) ?? []) {
    if (space.test(piece)) {
      parts.push({ piece, code: /、/.test(piece) ? "、" : " " });
      continue;
    }
    const read = (piece) =>
      encode(piece.replace(filler, "")).replace(
        /^((?:[0-9①-⑩]|號牙?)+)沒有$/,
        "$1缺牙",
      );
    const code = read(piece);
    if (!code || known.test(code)) {
      parts.push({ piece, code });
      odd ^= countNumbers(code) % 2;
      continue;
    }
    const setAside = (piece, tight = false) => {
      aside.push(spell(piece));
      breaks.push({ before: spell(parts.map((a) => a.piece).join("")), tight });
      parts.push({ piece, code: " " });
    };
    if (
      !later.test(piece) &&
      !/[0-9①-⑩０-９⑴-⑽]/.test(code.replace(idiom, ""))
    ) {
      setAside(piece);
      continue;
    }
    for (const part of cut(piece, s, !!odd)) {
      const code = read(part.piece);
      if (part.aside) setAside(part.piece, part.tight);
      else if (part.lost || (code && !known.test(code)))
        parts.push({ ...part, code: " ", lost: true });
      else {
        parts.push({ piece: part.piece, code });
        odd ^= countNumbers(code) % 2;
      }
    }
  }
  // The live view stops at an unread number. What follows may belong elsewhere.
  const lost = parts.findIndex((a) => a.lost),
    unsupported = parts[lost]?.later;
  if (lost >= 0 && !unsupported)
    for (const part of parts.slice(lost)) part.code = " ";
  let code = parts
    .map((a) => a.code)
    .join("")
    .replace(/([MF]) +(?=[0-9dx①-⑩])/g, "$1")
    .replace(spokenTooth, (_, tens, c) => (tens || "1") + (value(c) - 10))
    .replace(
      RegExp("(" + T + ")(?:號牙?|(?= *(?:外側|內側|缺牙|M|F)))", "g"),
      (_, n) => sureTooth(n),
    )
    .replace(RegExp("(?:" + T + "[ 、]*)+(?=[₁-₄][₁-₈] *缺牙)", "g"), sureTooth)
    // A 、 between teeth settles the earlier ones too, unless they could be depths.
    .replace(teethJoined, (list) =>
      list.replace(RegExp(T, "g"), (n) =>
        (unlikelyDepth(+n) ? sureTooth : listedTooth)(n),
      ),
    )
    .replace(bleedingJoined, (list) =>
      list.replace(RegExp(T, "g"), listedTooth),
    );

  if (lost >= 0) {
    const say = (list) => spell(list.map((a) => a.piece).join(""));
    const before = say(parts.slice(0, lost)),
      after = say(parts.slice(lost + 1)),
      label = spell(parts[lost].piece);
    asks.push({
      label,
      // With no numbers after it, this may be a command that is still being said.
      open: !/[0-9零〇一二兩三四五六七八九幺十０-９⑴-⑽]/.test(after),
      // What came first tells the parser which face this broke into.
      before: unsupported ? undefined : before,
      note: unsupported
        ? "目前還不支援「" + unsupported + "」，這段不會記錄。"
        : "聽不懂「" + label + "」，漏掉的話後面可能會錯位。",
      choices: [{ label: "略過這段", text: before + " " + after }],
    });
  } else {
    const settled = numbers(code, s);
    code = settled.code;
    if (settled.ask) asks.push(settled.ask);
  }
  return {
    marked: typedTens(code).replace(/[ 、]/g, ""),
    asks: asks.map((a) => ({ items: [], offset: 0, end: 0, ...a })),
    aside,
    breaks,
  };
}
const countNumbers = (code) =>
  code.replace(/[MF][0-9①-⑩]/g, "").match(/[0-9①-⑩０-９⑴-⑽]/g)?.length ?? 0;
const isTooth = (s, n) =>
  s.teeth.some((t) => !t.is_missing && String(t.tooth) === n);

// Find the first stretch of digits that can be read in more than one way.
function numbers(code, s) {
  // The digit of a grade is not a depth.
  const depths = code.replace(/([MF])[0-9①-⑩]/g, "$1$1");
  for (const { 0: run, index } of depths.matchAll(
    /[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g,
  )) {
    const after = depths.slice(index + run.length),
      // The 16 in "七十六六一六出血" may be a tooth. The parser asks about it.
      last = /^ *(?:近心|正中|遠心|都)*未?出血/.test(after) && run.slice(-2),
      lead = last && isTooth(s, last) ? run.slice(0, -2).trimEnd() : run,
      spoken = spokenTens(lead),
      found = spoken ?? typedNumbers(run, after, s);
    if (!found) continue;
    const at = index + (found.skip ?? 0),
      end = index + (spoken ? lead : run).length,
      write = (middle) =>
        spell(code.slice(0, at) + " ") + middle + spell(" " + code.slice(end)),
      // Read on with the first reading, so the live view does not stop here.
      next = code.slice(0, at) + found.code + code.slice(end);
    if (!found.choices) {
      code = next;
      return numbers(code, s);
    }
    return {
      code: next,
      ask: {
        label: short(spell(code.slice(at, end)).trim()),
        note: found.note,
        choices: found.choices.map(({ label, insert }) => ({
          label,
          text: write(insert),
        })),
      },
    };
  }
  return { code };
}
const asCode = (list) =>
  " " +
  list.map((v) => (v >= 10 ? typedTen(v) : full(String(v)))).join("") +
  " ";
const offer = (lists) =>
  lists.map((list) => ({
    label: short(inPairs(list)),
    insert: inPairs(list),
  }));

// "七十六六四四" is 7 10 6 6 4 4 or 7 16 6 4 4. "十一" on its own is 11.
function spokenTens(run) {
  const glued = run.match(/[0-9①-⑩]+/g)?.find((a) => /[②-⑩]/.test(a) && a[1]);
  if (!glued) return null;
  // Start at a whole pair, so the readings line up with PD and AL.
  let skip = run.indexOf(glued);
  if (run.slice(0, skip).replace(/[ 、]/g, "").length % 2)
    skip = run.slice(0, skip).search(/[^ 、][ 、]*$/);
  // Each reading is a list of values, with whether a spoken one is too deep.
  let lists = [{ values: [], deep: false }];
  for (const word of run.slice(skip).match(/[^ 、]+/g))
    for (const c of word) {
      const v = value(typedTens(narrow(c)));
      const split = v > 10 && word[1] && /[②-⑩]/.test(c);
      const add = ({ values, deep }, ...more) => ({
        values: [...values, ...more],
        deep: deep || (c >= "①" && c <= "⑩" && more[0] > 15),
      });
      lists = lists.flatMap((a) =>
        split ? [add(a, v), add(a, 10, v - 10)] : [add(a, v)],
      );
      if (lists.length > 64) lists.length = 64;
    }
  lists = lists.filter((a) => a.values.length % 2 === 0);
  if (!lists.length) return null;
  // A probe ends at 15 mm. When one reading fits, it needs no question.
  const fit = lists.filter((a) => !a.deep);
  if (fit.length) lists = fit;
  lists = lists.map((a) => a.values);
  if (fit.length === 1) return { skip, code: asCode(lists[0]) };
  return {
    skip,
    code: asCode(lists[0]),
    note: "「十」後面緊接數字，有不同的拆法。也可以改打 7/10 這種寫法。",
    choices: offer(lists.slice(0, 6)),
  };
}
// Speech may write "7 10 6 6". A lone 10–15 among single digits is one value,
// while in "34 12 56" every two digits are PD and AL.
function typedNumbers(run, after, s) {
  const words = run.match(/[^ 、]+/g);
  if (
    words.length < 2 ||
    !words.every((w) => /^(?:[0-9]|1[0-5])$/.test(w)) ||
    !words.some((w) => w[1]) ||
    (/^[ 、]*(?:[₁-₄]|未?出血)/.test(after) &&
      words.every((w) => isTooth(s, w)))
  )
    return null;
  const values = words.map(Number),
    digits = [...words.join("")].map(Number);
  if (values.length % 2) return null;
  if (digits.length % 2) return { code: asCode(values) };
  return {
    code: asCode(digits),
    note: "兩位數有兩種讀法。也可以改打 10/11 這種寫法。",
    choices: offer([values, digits]),
  };
}
// Turn code back into words, keeping what has been settled settled.
export function spell(code) {
  return half(
    typedTens(code)
      .replace(/([₁-₄][₁-₈])/g, " $1號")
      .replace(/([١-٤][١-٨])/g, " $1、")
      .replace(/[MF][0-9dx０-９①-⑩]|[0-9０-９①-⑩]{2}/g, (m) =>
        /^[０-９①-⑩]{2}$/.test(m) && /[０-９]/.test(m)
          ? " " +
            [...m].map((c) => (c >= "①" && c <= "⑩" ? value(c) : c)).join("/") +
            " "
          : m,
      ),
  )
    .replace(
      /[①-⑩]/g,
      (c) => " 十" + " 一二三四五六七八九"[value(c) - 10].trim() + " ",
    )
    .replace(/([MF])x/g, "$1未檢查")
    .replaceAll("R", " 重來 ")
    .replaceAll("M", "動搖度")
    .replaceAll("F", "根叉");
}
