// Turn run.mjs --out files into one small results.json.
// node bench/commands/summarize.mjs OUT.json name=file.json ...
import fs from "node:fs";

const total = {};
for (const arg of process.argv.slice(3)) {
  const at = arg.indexOf("="),
    name = arg.slice(0, at);
  for (const r of JSON.parse(fs.readFileSync(arg.slice(at + 1), "utf8"))) {
    // aishell voices are 8 kHz, everything else is 16 kHz or better.
    const clear =
      r.voice === "aishell" ? "8k" : r.voice ? "clear" : "earlier clips";
    const run = (total[name] ||= {});
    for (const row of [
      `${r.kind} ${clear} total`,
      (name.startsWith("words") || name.startsWith("alone")) &&
        `${r.command} ${clear}`,
    ]) {
      if (!row) continue;
      const t = (run[row] ||= { clips: 0, others: {} });
      t.clips++;
      for (const [k, v] of Object.entries(r.score))
        if (k === "others")
          for (const [w, n] of Object.entries(v))
            t.others[w] = (t.others[w] || 0) + n;
        else t[k] = (t[k] || 0) + v;
    }
  }
}
const lines = Object.entries(total).map(
  ([name, rows]) =>
    `  ${JSON.stringify(name)}: {\n` +
    Object.entries(rows)
      .map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
      .join(",\n") +
    "\n  }",
);
fs.writeFileSync(process.argv[2], `{\n${lines.join(",\n")}\n}\n`);
