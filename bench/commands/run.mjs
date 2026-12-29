// Measure spoken commands with the shipped model and vosk.js.
// node bench/commands/run.mjs CLIPS words|digits|teeth [--grammar digits|alone|embed]
//      [--only 下一顆,出血] [--each] [--every N] [--out file.json]
// --only lists the commands put in the grammar (default: the clip's own command
// for words). --say lists the clips to use when that differs, to hear what a
// command turns into while the grammar lacks it. --unk adds [unk]. --each
// repeats the run with one command at a time.
import fs from "node:fs";
import { parseArgs } from "node:util";
import { DIGITS, GRAMMAR } from "../../digits.js";
import { loadModel, readWav, recognize } from "../vosk-node.mjs";

const { commands } = JSON.parse(
  fs.readFileSync(new URL("commands.json", import.meta.url), "utf8"),
);
const byId = new Map(commands.map((c) => [c.id, c]));

// alone: the command is one more sentence. embed: it may follow and precede any
// digit, once per digit so that no digit is favoured.
// unk adds the model's [unk] word, which can take in speech outside the grammar.
export function grammar(kind, ids, unk) {
  // The digits only. The site's grammar has its own commands in it by now.
  const list = JSON.parse(GRAMMAR).filter((p) => p.split(" ").every(isDigit));
  if (unk) list.push("[unk]");
  for (const id of ids) {
    const { words } = byId.get(id);
    if (kind === "alone") list.push(words);
    if (kind === "embed") list.push(...DIGITS.map((d) => `${d} ${words} ${d}`));
  }
  return JSON.stringify(list);
}

// Join the model's words back into commands. A leftover piece such as 一颗
// without 下 stays as "?一颗".
export function units(words, ids) {
  const known = ids.map((id) => [id, byId.get(id).words.split(" ")]);
  const out = [];
  words = words.filter((w) => w !== "[unk]");
  for (let i = 0; i < words.length;) {
    const hit = known
      .filter(([, w]) => w.every((x, k) => x === words[i + k]))
      .sort((a, b) => b[1].length - a[1].length)[0];
    out.push(
      hit ? hit[0] : DIGITS.includes(words[i]) ? words[i] : "?" + words[i],
    );
    i += hit ? hit[1].length : 1;
  }
  return out;
}

const isDigit = (x) => DIGITS.includes(x);

// Cheapest alignment. Swapping a digit for a command costs slightly more than
// swapping two digits. Returns [expected or null, heard or null] pairs.
export function align(expected, heard) {
  const cost = (a, b) => (a === b ? 0 : isDigit(a) === isDigit(b) ? 1 : 1.2);
  const d = [];
  for (let i = 0; i <= expected.length; i++) {
    d.push([]);
    for (let j = 0; j <= heard.length; j++)
      d[i][j] =
        i && j
          ? Math.min(
              d[i - 1][j - 1] + cost(expected[i - 1], heard[j - 1]),
              d[i - 1][j] + 1,
              d[i][j - 1] + 1,
            )
          : i + j;
  }
  const out = [];
  let i = expected.length,
    j = heard.length;
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  while (i || j) {
    if (
      i &&
      j &&
      near(d[i][j], d[i - 1][j - 1] + cost(expected[i - 1], heard[j - 1]))
    )
      out.unshift([expected[--i], heard[--j]]);
    else if (i && near(d[i][j], d[i - 1][j] + 1))
      out.unshift([expected[--i], null]);
    else out.unshift([null, heard[--j]]);
  }
  return out;
}

// Every spoken command gets one outcome. Digits heard in its place are charged
// to the command, not to the digits around it.
export function score(expected, heard) {
  const pairs = align(expected, heard);
  const s = {
    spoken: 0,
    heard: 0,
    asDigits: 0,
    asOther: 0,
    silent: 0,
    others: {},
    digits: 0,
    dropped: 0,
    extra: 0,
    wrong: 0,
    digitAsCommand: 0,
    falseCommand: 0,
  };
  const used = new Set();
  pairs.forEach(([want, got], at) => {
    if (want === null || isDigit(want)) return;
    s.spoken++;
    if (got === want) return s.heard++;
    const near = got === null ? [] : [got];
    for (const step of [-1, 1])
      for (let k = at + step; pairs[k] && pairs[k][0] === null; k += step) {
        near.push(pairs[k][1]);
        used.add(k);
      }
    const other = near.find((x) => !isDigit(x));
    if (other) {
      s.asOther++;
      s.others[other] = (s.others[other] || 0) + 1;
    } else if (near.length) s.asDigits++;
    else s.silent++;
  });
  pairs.forEach(([want, got], at) => {
    if (want !== null && !isDigit(want)) return;
    if (want === null) {
      if (used.has(at)) return;
      if (isDigit(got)) s.extra++;
      else s.falseCommand++;
      return;
    }
    s.digits++;
    if (got === null) s.dropped++;
    else if (!isDigit(got)) s.digitAsCommand++;
    else if (got !== want) s.wrong++;
  });
  return s;
}

function add(a, b) {
  for (const [k, v] of Object.entries(b))
    if (typeof v === "object") a[k] = add(a[k] || {}, v);
    else a[k] = (a[k] || 0) + v;
  return a;
}

const upsample = (low) =>
  new Float32Array(low.length * 3).map((_, i) => {
    const at = i / 3,
      j = Math.floor(at);
    return low[j] + ((low[j + 1] ?? low[j]) - low[j]) * (at - j);
  });

// jobs: { key, file, expected, ids, kind, mic }
export async function run(jobs, workers = 4) {
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: workers }, async () => {
      const model = await loadModel();
      while (next < jobs.length) {
        const at = next++,
          job = jobs[at];
        const pcm = readWav(job.file);
        const segments = job.mic
          ? await recognize(
              model,
              upsample(pcm),
              grammar(job.kind, job.ids, job.unk),
              {
                rate: 48000,
                chunk: 4096,
              },
            )
          : await recognize(model, pcm, grammar(job.kind, job.ids, job.unk));
        const heard = units(
          segments.flat().map((w) => w.word),
          job.ids,
        );
        results[at] = { ...job, heard, score: score(job.expected, heard) };
      }
      model.close();
    }),
  );
  return results;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const {
    values: o,
    positionals: [root, set],
  } = parseArgs({
    allowPositionals: true,
    options: {
      grammar: { type: "string", default: "alone" },
      only: { type: "string" },
      say: { type: "string" },
      unk: { type: "boolean" },
      each: { type: "boolean" },
      every: { type: "string", default: "1" },
      mic: { type: "boolean" },
      out: { type: "string" },
    },
  });
  // Lists from bench/more.py keep the digits as one string.
  const clips = JSON.parse(
    fs.readFileSync(`${root}/${set}/list.json`, "utf8"),
  ).map((c) => ({ ...c, expected: [...c.expected] }));
  const ids = o.only
    ? o.only.split(",")
    : o.each
      ? commands.map((c) => c.id)
      : [];
  const own = (clip) => clip.expected.find((x) => !isDigit(x));
  const jobs = [];
  for (const kind of o.grammar.split(","))
    for (const group of o.each ? ids.map((id) => [id]) : [ids])
      clips.forEach((clip, i) => {
        if (i % +o.every) return;
        const mine = own(clip);
        if (
          (o.say || group.length) &&
          mine &&
          !(o.say ? o.say.split(",") : group).includes(mine)
        )
          return;
        const list = kind === "digits" ? [] : group.length ? group : [mine];
        jobs.push({
          key: `${kind} ${o.each ? group[0] : o.only || "own"}`,
          clip: clip.file,
          voice: clip.voice,
          pause: clip.pause,
          speed: clip.speed,
          command: mine,
          file: `${root}/${set}/${clip.file}`,
          expected: clip.expected,
          unk: o.unk,
          ids: list,
          kind,
          mic: o.mic,
        });
      });
  const results = await run(jobs);
  const table = {};
  for (const r of results)
    add(
      (table[
        `${r.key}${set === "words" && !o.each ? " | " + r.command : ""}`
      ] ||= {}),
      r.score,
    );
  for (const [k, s] of Object.entries(table)) console.log(k, JSON.stringify(s));
  if (o.out)
    fs.writeFileSync(
      o.out,
      JSON.stringify(
        results.map(({ file, ids, ...r }) => ({
          ...r,
          expected: r.expected.join(" "),
          heard: r.heard.join(" "),
        })),
      ),
    );
}
