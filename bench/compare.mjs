// Compare the former and current offline settings on the same clips.
// node bench/compare.mjs /tmp/clips   (run bench/more.py /tmp/clips first)
import fs from "node:fs";
import { DIGITS, GRAMMAR, stretched } from "../digits.js";
import { compare, loadModel, readWav, recognize } from "./vosk-node.mjs";

const root = process.argv[2];
const sets = {
  neural: "bench/neural/",
  piper: root + "/piper/",
  voice: root + "/voice/",
};
const former = JSON.stringify(DIGITS);
const triple = (low) =>
  new Float32Array(low.length * 3).map((_, i) => {
    const j = Math.floor(i / 3);
    return low[j] + (((low[j + 1] ?? low[j]) - low[j]) * (i % 3)) / 3;
  });
const jobs = Object.entries(sets).flatMap(([set, folder]) =>
  JSON.parse(
    fs.readFileSync(folder + (set === "neural" ? "result.json" : "list.json")),
  ).flatMap(({ file, expected }) =>
    ["clip", "mic"].flatMap((path) =>
      [former, GRAMMAR].map((grammar) => ({
        set,
        path,
        grammar,
        file: folder + file,
        expected,
      })),
    ),
  ),
);
const totals = {};
async function work() {
  const model = await loadModel();
  for (let job; (job = jobs.shift());) {
    const low = readWav(job.file);
    const segments = await (job.path === "mic"
      ? recognize(model, triple(low), job.grammar, { rate: 48000, chunk: 4096 })
      : recognize(model, low, job.grammar));
    const actual = segments
      .flat()
      .map((w) => w.word)
      .join("");
    const result = compare(job.expected, actual);
    const key = [
      job.set,
      job.path,
      job.grammar === former ? "before" : "after",
    ].join(" ");
    const t = (totals[key] ??= {
      clips: 0,
      digits: 0,
      dropped: 0,
      extra: 0,
      wrong: 0,
      perfectClips: 0,
      flags: 0,
      flagsAtDrop: 0,
      dropsFlagged: 0,
    });
    t.clips++;
    t.digits += job.expected.length;
    for (const k of ["dropped", "extra", "wrong"]) t[k] += result[k];
    t.perfectClips += +(actual === job.expected);
    let offset = 0;
    const flags = segments.flatMap((words) => {
      const found = stretched(words).map((i) => offset + i);
      offset += words.length;
      return found;
    });
    const beside = (i, { heard }) => i === heard || i === heard - 1;
    t.flags += flags.length;
    t.flagsAtDrop += flags.filter((i) =>
      result.drops.some((d) => beside(i, d)),
    ).length;
    t.dropsFlagged += result.drops.filter((d) =>
      flags.some((i) => beside(i, d)),
    ).length;
  }
  await model.close();
}
await Promise.all([work(), work(), work(), work()]);
const sorted = Object.fromEntries(
  Object.entries(totals).sort(([a], [b]) => a.localeCompare(b)),
);
console.table(sorted);
fs.writeFileSync(
  "bench/offline-comparison.json",
  JSON.stringify(sorted, null, 2) + "\n",
);
