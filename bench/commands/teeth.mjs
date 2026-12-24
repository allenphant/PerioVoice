// How well does 「下一顆」 catch a lost digit? Reads the --out file of
// run.mjs CLIPS teeth. Each tooth is six digits then 下一顆.
// node bench/commands/teeth.mjs file.json [--pieces]
// --pieces also accepts a lone 下 or 一颗 as the mark.
import fs from "node:fs";
import { align } from "./run.mjs";

const MARK = "下一顆",
  pieces = process.argv.includes("--pieces");
const table = {};
for (const r of JSON.parse(fs.readFileSync(process.argv[2], "utf8"))) {
  const expected = r.expected.split(" "),
    heard = r.heard
      .split(" ")
      .map((x) => (pieces && /^\?(下|一颗)$/.test(x) ? MARK : x))
      .filter((x) => !x.startsWith("?"));
  // The 8 kHz voices are far less clear than a phone microphone.
  const t = (table[`${r.key} ${r.voice === "aishell" ? "8k" : "clear"}`] ||= {
    teeth: 0,
    right: 0,
    caught: 0,
    falseStop: 0,
    silentlyWrong: 0,
    commandMissed: 0,
    shiftedWithoutMark: 0,
    wrongWithoutMark: 0,
    clips: 0,
    clipsAllMarksHeard: 0,
  });
  t.clips++;

  // Without marks: teeth are cut every six digits, as the app does today.
  const flat = heard.filter((x) => x !== MARK).join("");
  const truth = expected.join("").split(MARK).filter(Boolean);
  truth.forEach((want, i) => {
    if (flat.slice(i * 6, i * 6 + 6) !== want) t.wrongWithoutMark++;
  });
  if (flat.length !== truth.length * 6) t.shiftedWithoutMark++;

  // With marks: cut at each mark that lines up with a spoken one.
  let want = [],
    got = [],
    parts = [],
    lost = 0;
  let missedHere = 0;
  const close = () => {
    parts.push(got.join(""));
    const teeth = missedHere + 1,
      right = parts.length === 1 && teeth === 1 && parts[0] === want.join("");
    const stop = parts.some((p) => p.length !== 6);
    t.teeth += teeth;
    if (right) t.right++;
    else if (!stop) t.silentlyWrong += teeth;
    else if (parts.join("") === want.join("")) t.falseStop += teeth;
    else t.caught += teeth;
    want = [];
    got = [];
    parts = [];
    missedHere = 0;
  };
  align(expected, heard).forEach(([a, b]) => {
    if (a === MARK && b === MARK) return close();
    if (a === MARK) {
      missedHere++;
      lost++;
    } else if (a) want.push(a);
    if (b === MARK) {
      parts.push(got.join(""));
      got = [];
    } else if (b) got.push(b);
  });
  if (want.length || got.length) {
    missedHere--; // the clip ended without its last mark
    close();
  }
  t.commandMissed += lost;
  if (!lost) t.clipsAllMarksHeard++;
}
for (const [k, t] of Object.entries(table)) console.log(k, JSON.stringify(t));
