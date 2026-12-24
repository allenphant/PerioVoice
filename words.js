// Other ways to say the same thing, turned into the words the parser reads.
// Runs top to bottom: compounds before their halves, negatives before positives.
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
  [/(近心|正中|遠心)[\s、,，]*(外側|內側)/g, "$2$1"],
  [
    /(?:not?|without|無|无|沒有|没有|沒|没|未|不)\s*(?:bleeding|bop|出血|流血)|(?:bop|出血)\s*(?:negative|陰性|阴性)/g,
    "未出血",
  ],
  [
    /(?:有\s*)?(?:bleeding|bop|出血|流血)(?:\s*(?:positive|陽性|阳性))?/g,
    "出血",
  ],
  // "16號" matters only before 出血, where 16 alone could be a depth.
  [/[號号](?!牙?[\s、,，]*未?出血)牙?/g, ""],
  [/号/g, "號"],
];
export const canonical = (raw) =>
  same.reduce((text, [from, to]) => text.replace(from, to), raw.toLowerCase());
