// Turns what was said or typed into the parser's own short code.
//   0-9    a heard digit            ０-９  a depth typed with a slash
//   ①-⑩    a heard 10–19            ⑴-⑽    10–19 typed with a slash
//   ₀-₉    a tooth number for sure  ٠-٩  a number listed with 、 before a tooth
//   M F R  mobility, furcation, step back
// When only PD is reported, one of these characters is one whole value.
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
export const value = (c) => {
  const v = typedTens(narrow(c));
  return v >= "①" && v <= "⑩" ? v.charCodeAt(0) - 0x2460 + 10 : Number(v);
};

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
  // Speech may write 顆 as another word with the same sound.
  [/下[一1]?(?:[顆颗棵課课刻科克]|[個个]牙?)|\bnext(?:\s*tooth)?/g, "下顆"],
  [/(?:[這这那][一1]?[顆颗]\s*)?(?:跳過|跳过|略過|略过|\bskip\b)/g, "跳過"],
  [/跳至|先量|先報|先报|回到/g, "跳到"],
  [/从/g, "從"],
  [/(?:開始|开始)?(?:重新報|重新报|重报|重唸|重念)/g, "重報"],
  [/(從\s*[^\s，,。]{2,4}?)\s*(?:開始|开始)?(?:重報|重來|重来)/g, "$1重報"],
  [/\bimplant\b|植牙|植体/g, "植體"],
  [
    /(?:not?|without|無|无|沒有|没有|沒|没|未)\s*(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿|膿|脓)/g,
    "未溢膿",
  ],
  [/(?:有\s*)?(?:suppuration|\bpus\b|溢膿|溢脓|流膿|流脓|化膿)/g, "溢膿"],
  [/(?:更)?改(?:成|為|为)?/g, "改"],
  [
    /(?:沒有|没有|沒|没|無|无)\s*(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)|看不到\s*cej/g,
    "無退縮",
  ],
  [/(?:牙齦|牙龈)?(?:退縮|退缩|萎縮|萎缩|recession)/g, "退縮"],
  [/(?:牙齦|牙龈)?(?:蓋過|盖过)(?:\s*cej)?/g, "蓋過"],
  [/[換换]到?([上下])[顎腭颚]/g, "換$1顎"],
  [/[換换]到?外側/g, "換外側"],
  [/(?:不對)+|不对|錯了|說錯了?|講錯了?|更正/g, "不對"],
  [/[換换]到?內側/g, "換內側"],
  [/绕回|繞迴|[換换][側邊面]/g, "繞回"],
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
  /^\s*(?:繞回|绕回|繞迴|[換换]到?(?:(?:內|内|外|頰|颊|唇|顎|腭|舌)[側侧]|[上下][顎腭颚])|換側|換邊|換面)/;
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

const DIGIT = /[0-9①-⑩０-９⑴-⑽]/;
// Words that carry nothing for the chart, even inside a command.
const filler =
  /那個|這個|然後|接下來|再來|接著|剛剛|剛才|也|好|喔|哦|欸|嘛|吧|的|[嗯恩呃啊]/g;
const known =
  /^(?:[0-9①-⑩０-９⑴-⑽]|[MF](?:[0-9dx①-⑩]|(?![^]))|R|d|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞])+$/;
// "一點", "一下" and "三十秒" hold a number that is not a depth.
const idiom =
  /1(?:點|下|會|起|直|樣|定|邊|些|半)|(?:[0-9]?[①-⑩]|[0-9])(?:秒|分鐘|個|次|天|週|歲|年|遍)/g;
// The same words before they are turned into code, one at a time.
const NUMBER = "[零〇一二兩三四五六七八九幺十0-9０-９⑴-⑽]",
  spokenDigits = RegExp("(?:" + NUMBER + ")+", "y"),
  spokenIdiom = RegExp(
    "一(?:點|下|會|起|直|樣|定|邊|些|半)|" +
      NUMBER +
      "+(?:秒|分鐘|個|次|天|週|歲|年|遍)",
    "y",
  ),
  spokenWord = RegExp(
    "(?:動搖度|根叉)(?:其餘正常|正常|未檢查|沒檢查|沒有檢查|未記|d|" +
      NUMBER +
      "[度級级]?)?|換內側|換外側|換[上下]顎|外側|內側|近心|正中|遠心|未?出血|未?溢膿|缺牙|繞回|號牙?|都|其餘|不對|下顆|跳過|跳到|從|重報|清空|植體|改|無退縮|退縮|蓋過|[⊖⊕⊟⊞]|上一顆|重來|" +
      filler.source +
      "|" +
      NUMBER,
    "y",
  );
const break_ = "\\s、,，。；;！!？?",
  pieces = RegExp("[" + break_ + "]+|[^" + break_ + "]+", "g"),
  space = RegExp("^[" + break_ + "]");
// Marks left in the code where something was put aside, and where something
// with numbers in it was not understood. They separate words like a space.
const TALK = "\u0001",
  HOLE = "\u0002",
  GAP = "[ " + TALK + "]*",
  LIST = "[ 、" + TALK + "]*";

const T = "[1-4][1-8]",
  FOLLOW = "外側|內側|缺牙|植體|M|F";
// 十六 names a tooth when a side, a grade, 缺牙 or 號 follows, also in a list.
const spokenTooth = RegExp(
  "([2-4]?)([②-⑨])(?=(?: *、 *(?:" +
    T +
    "|[2-4]?[②-⑨])(?:號牙?)?)*(?:號|" +
    GAP +
    "(?:" +
    FOLLOW +
    ")))",
  "g",
);
const teethJoined = RegExp(
  "(?<![0-9])((?:" + T + " *、 *)+)(?=[₁-₄][₁-₈])",
  "g",
);
// 跳到一六 and 從十三重報 name a tooth too.
const target = RegExp("((?:跳到|從) *)(?:(" + T + ")|([2-4]?)([②-⑨]))", "g");
const missingList = RegExp(
  "((?:" + T + LIST + ")+)(?=[₁-₄][₁-₈]" + GAP + "缺牙)",
  "g",
);
// As a depth, 16 would be PD 1 and AL 6. Nobody expects a gap that wide.
export const unlikelyDepth = (n) => (n % 10) - Math.floor(n / 10) >= 4;

const inPairs = (list) => {
  const out = [];
  for (let i = 0; i < list.length; i += 2)
    out.push(list.slice(i, i + 2).join("/"));
  return out.join(" ");
};
// Values as settled text: 3/4 5/6 for pairs, 3/2/3 for a side of PD alone.
export const written = (list, unit) => {
  if (unit === 2) return inPairs(list);
  const out = [];
  for (let i = 0; i < list.length; i += 3)
    out.push(list.slice(i, i + 3).join("/"));
  return out.join(" ");
};
// Speech may come without a single space. Keep what can be read on both sides of
// a stretch that can not, instead of losing the whole piece.
function unglue(piece, unit) {
  const parts = [];
  let i = 0;
  const read = (re) => {
    re.lastIndex = i;
    return re.exec(piece)?.[0] ?? "";
  };
  while (i < piece.length) {
    let good = "",
      bad = "",
      word;
    while (!read(spokenIdiom) && (word = read(spokenWord)))
      [good, i] = [good + word, i + word.length];
    // 好 in 好痛 is part of the phrase, although it means nothing by itself.
    if (i < piece.length) {
      const own = good.match(RegExp("(?:" + filler.source + ")+$"))?.[0] ?? "";
      [good, bad] = [good.slice(0, good.length - own.length), own];
    }
    if (good)
      parts.push({ piece: good, code: encode(good.replace(filler, "")) });
    // Unread words end where the next number starts.
    while (
      i < piece.length &&
      ((word = read(spokenIdiom)) || !read(spokenDigits))
    )
      [bad, i] = [bad + (word || piece[i]), i + (word.length || 1)];
    if (!bad) continue;
    const run = read(spokenDigits),
      count = encode(run).length % (unit === 1 ? 3 : 2),
      // A lone 無 or 試 is more likely a digit that was heard wrong than talk.
      // Its other half goes with it. A short run is dropped or kept as one.
      odd = run.slice(0, count),
      few = !count && run.length <= 6 && i + run.length === piece.length;
    const lead = RegExp(NUMBER + "$").exec(good)?.[0] ?? "";
    parts.push({
      piece: bad,
      lead,
      tight: !!lead && !!run && bad.length === 2,
      code: HOLE,
      stretch: bad,
      label: bad + (count ? odd : few ? run : ""),
      drop: count || (few ? run.length : 0),
      whole: !!run && !count,
      talk: bad.length > 1 && !count,
      // 上一 may still become 上一顆, while 無六 is complete.
      open:
        !run ||
        (/^[上下這那]$/.test(bad) && run.length < 2 && i + 1 === piece.length),
    });
  }
  return parts;
}
const short = (text) => (text.length > 42 ? text.slice(0, 40) + "…" : text);
// Charts disagree on what a sign in front of a gum margin means, so it must never
// get lost. Each one keeps its own mark, to be shown again as it was said.
const SIGNS = { "⊖": "負", "⊕": "正", "⊟": "減", "⊞": "加" },
  spokenSign = {
    負: "⊖",
    负: "⊖",
    "-": "⊖",
    "−": "⊖",
    "－": "⊖",
    minus: "⊖",
    正: "⊕",
    "+": "⊕",
    "＋": "⊕",
    plus: "⊕",
    減: "⊟",
    减: "⊟",
    加: "⊞",
  };
const markSigns = (text) =>
  text.replace(
    RegExp(
      "(minus|plus|[負负正減减加]|[-−－+＋])(?=[\\s、,，]*" + NUMBER + ")",
      "g",
    ),
    (_, sign, at, all) =>
      // 3-2-3 typed for one side has separators, unless it follows 退縮 or 蓋過.
      /[-−－+＋]/.test(sign) &&
      /[0-9０-９]$/.test(all.slice(0, at)) &&
      !RegExp("(?:退縮|蓋過)(?:" + NUMBER + "|[-+\\s⊖⊕⊟⊞])*$").test(
        all.slice(0, at),
      )
        ? sign
        : spokenSign[sign],
  );
const settled = (v) => (v >= 10 ? typedTen(+v) : full(String(+v)));
const SLASH = "(1[0-9]|[0-9])\\s*/\\s*(1[0-9]|[0-9])";

// s is the section being read, unit how many numbers one site has.
export function settle(raw, s, unit = 2) {
  const say = (code) => spell(code, unit),
    plain = canonical(narrow(raw).replaceAll("／", "/")),
    text = (unit === 1 ? markSigns(plain) : plain).replace(
      unit === 1
        ? /(?:1[0-9]|[0-9])(?:\s*\/\s*(?:1[0-9]|[0-9]))+/g
        : RegExp(SLASH, "g"),
      (m) =>
        " " +
        m
          .split("/")
          .map((v) => settled(v.trim()))
          .join("") +
        " ",
    );
  const aside = [],
    parts = [],
    holes = [];
  for (const piece of text.match(pieces) ?? []) {
    if (space.test(piece)) {
      parts.push({ piece, code: /、/.test(piece) ? "、" : " " });
      continue;
    }
    const code = encode(piece.replace(filler, "")).replace(
      /^((?:[0-9①-⑩]|號牙?)+)沒有$/,
      "$1缺牙",
    );
    if (!code || known.test(code)) parts.push({ piece, code });
    else if (DIGIT.test(code.replace(idiom, "")))
      parts.push(...unglue(piece, unit));
    else {
      aside.push(say(piece));
      parts.push({ piece, code: TALK });
    }
  }
  let code = parts
    .map((a) => a.code)
    .join("")
    .replace(/([MF]) +(?=[0-9dx①-⑩])/g, "$1")
    .replace(
      target,
      (_, word, n, tens, c) =>
        word + sureTooth(n ?? (tens || "1") + (value(c) - 10)),
    )
    .replace(spokenTooth, (_, tens, c) => (tens || "1") + (value(c) - 10))
    .replace(
      RegExp("(" + T + ")(?:號牙?|(?=" + GAP + "(?:" + FOLLOW + ")))", "g"),
      (_, n) => sureTooth(n),
    )
    .replace(/號牙?/g, "")
    // Before anything is measured, "14 18缺牙" can only list teeth.
    .replace(missingList, (list, _, at, all) => {
      const teeth = list.match(RegExp(T, "g"));
      return !s.h.length &&
        !/[0-9①-⑩０-９⑴-⑽] *$/.test(all.slice(0, at)) &&
        new Set(teeth).size === teeth.length &&
        teeth.every((n) => isTooth(s, n))
        ? list.replace(RegExp(T, "g"), sureTooth)
        : list;
    })
    // A 、 between teeth settles the earlier ones too, unless they could be depths.
    .replace(teethJoined, (list) =>
      list.replace(RegExp(T, "g"), (n) =>
        (unit === 1 || unlikelyDepth(+n) ? sureTooth : listedTooth)(n),
      ),
    );

  const words = (list) => say(list.map((a) => a.piece).join(""));
  parts.forEach((part, i) => {
    if (!part.stretch) return;
    const before = words(parts.slice(0, i)),
      after = words(parts.slice(i + 1)),
      label = say(part.label),
      choices = [];
    if (part.whole)
      choices.push({
        label: "不收「" + say(part.stretch) + "」，後面的數字照收",
        text: before + " " + after,
      });
    if (!part.whole || part.drop)
      choices.push({
        label: "略過這段",
        text: before + " " + after.slice(part.drop),
      });
    holes.push({
      label,
      note: "聽不懂「" + label + "」，裡面有數字，漏掉的話後面會錯位。",
      choices,
      said: say(part.stretch),
      items: [],
      offset: 0,
      end: 0,
      // Between two faces, a longer phrase with whole numbers behind it is talk.
      talk: part.talk ? say(part.stretch) : null,
      stretch: part.stretch,
      lead: part.lead,
      tight: part.tight,
      // Speech arrives while it is being said, as in 三四出 for 三四出血.
      open: part.open && !/\S/.test(words(parts.slice(i + 2))),
    });
  });
  const asks = [];
  // Numbers are only sorted out up to the first part that was not understood.
  const first = parts.findIndex((a) => a.stretch),
    cut = code.indexOf(HOLE),
    done = (unit === 1 ? singles : numbers)(
      cut < 0 ? code : code.slice(0, cut),
      s,
    );
  if (done.ask) {
    const rest = cut < 0 ? "" : " " + words(parts.slice(first));
    for (const a of done.ask.choices) a.text += rest;
    asks.push({ items: [], offset: 0, end: 0, ...done.ask });
  }
  code = done.code + (cut < 0 ? "" : code.slice(cut));
  if (unit === 2) code = typedTens(code);

  // Keep where words began, and where something was put aside, beside the code.
  let marked = "",
    parted = false,
    listing = false;
  const starts = new Set(),
    talk = new Set(),
    commas = new Set(),
    unread = new Map();
  for (const c of code) {
    if (c === "、") listing = true;
    if (c === TALK) talk.add(marked.length);
    if (c === HOLE)
      unread.set(marked.length, [
        ...(unread.get(marked.length) ?? []),
        holes.shift(),
      ]);
    if ([" ", "、", TALK, HOLE].includes(c)) {
      parted = true;
      continue;
    }
    if (listing) commas.add(marked.length);
    listing = false;
    if (parted) starts.add(marked.length);
    parted = false;
    marked += c;
  }
  return { marked, starts, commas, talk, unread, asks, aside };
}
const isTooth = (s, n) =>
  s.teeth.some((t) => !t.is_missing && String(t.tooth) === n);

// With PD alone, "3 2 3" and "10 6 4" give one value per word.
function singles(code) {
  return {
    code: code.replace(
      /(?<![0-9①-⑩０-９⑴-⑽₀-₉])(?:1[0-5]|[0-9])(?: +(?:1[0-5]|[0-9])(?![0-9①-⑩０-９⑴-⑽₀-₉]))+(?![0-9①-⑩０-９⑴-⑽₀-₉])/g,
      (run) => run.trim().split(/ +/).map(settled).join(""),
    ),
  };
}
// Every way to read digits that were said together, as lists of values. A 十 may
// be a value of its own or belong to the next digit. Readings that hold a value
// deeper than a probe are left out.
export function readings(chunk, limit = 15) {
  let lists = [[]];
  for (const c of chunk) {
    const v = value(c),
      split = v > 10 && c >= "①" && c <= "⑩";
    lists = lists.flatMap((a) =>
      split
        ? [
            [...a, v],
            [...a, 10, v - 10],
          ]
        : [[...a, v]],
    );
    if (lists.length > 64) lists.length = 64;
  }
  return lists.filter((a) => a.every((v) => v <= limit));
}

// Find the first stretch of digits that can be read in more than one way.
function numbers(code, s) {
  // The digit of a grade is not a depth.
  const depths = code.replace(/([MF])[0-9①-⑩]/g, "$1$1");
  for (const { 0: run, index } of depths.matchAll(
    /[0-9①-⑩０-９⑴-⑽](?:[0-9①-⑩０-９⑴-⑽ 、]*[0-9①-⑩０-９⑴-⑽])?/g,
  )) {
    const after = depths.slice(index + run.length),
      // The 16 in "七十六六一六出血" may be a tooth. The parser asks about it.
      last =
        /^ *(?:近心|正中|遠心|都)*未?(?:出血|溢膿)/.test(after) &&
        run.slice(-2),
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
    (/^[ 、]*(?:[₁-₄]|未?(?:出血|溢膿))/.test(after) &&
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
export function spell(code, unit = 2) {
  if (unit === 1)
    code = code.replace(
      /[０-９⑴-⑽]+/g,
      (run) => " " + written([...run].map(value), 1) + " ",
    );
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
    .replaceAll("下顆", " 下一顆 ")
    .replaceAll("M", "動搖度")
    .replaceAll("F", "根叉")
    .replace(/[⊖⊕⊟⊞]/g, (c) => SIGNS[c])
    .replace(/[\u0001\u0002]/g, " ");
}
