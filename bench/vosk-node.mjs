// Runs the shipped public/local/vosk.js and model in Node, so the offline
// recognizer can be tested without a browser or microphone.
import fs from "node:fs";
import { Worker } from "node:worker_threads";

const local = new URL("../public/local/", import.meta.url);
const IDB = "this.Vosk.FS.mount(this.Vosk.IDBFS, {}, storagePath);";

class NodeWorker {
  constructor(source) {
    // Node has no IndexedDB. The model stays in memory for one run.
    if (!source.includes(IDB))
      throw Error("vosk.js 版本不同，請更新測試載入器");
    this.worker = new Worker(
      `const { parentPort } = require("node:worker_threads"), fs = require("node:fs");
       globalThis.self = globalThis;
       globalThis.location = { href: "http://localhost/" };
       globalThis.postMessage = (data) => parentPort.postMessage(data);
       globalThis.addEventListener = (_, f) => parentPort.on("message", (data) => f({ data }));
       globalThis.importScripts = () => {};
       const load = globalThis.fetch;
       globalThis.fetch = async (url) => String(url).startsWith("data:")
         ? load(url)
         : new Response(fs.readFileSync(${JSON.stringify(new URL("cn022.tar.gz", local).pathname)}));
       console.log = console.warn = console.error = () => {};
       Object.defineProperty(globalThis, "process", { value: undefined });
       (function (require, module, exports) {${source.replace(IDB, "")}
       })();`,
      { eval: true, stdout: true, stderr: true },
    );
  }
  addEventListener(type, f) {
    this.worker.on(type, (data) => f({ data }));
  }
  postMessage(data, options) {
    this.worker.postMessage(data, options?.transfer);
  }
}

export async function loadModel() {
  const code = fs.readFileSync(new URL("vosk.js", local), "utf8");
  let source;
  const exports = {};
  new Function("exports", "module", "Worker", "Blob", "URL", code)(
    exports,
    {},
    class {
      constructor() {
        return new NodeWorker(source);
      }
    },
    class {
      constructor(parts) {
        source = parts.join("");
      }
    },
    { createObjectURL: () => "" },
  );
  const model = await exports.createModel("http://localhost/model", -1);
  return Object.assign(model, { close: () => model.worker.worker.terminate() });
}

export function readWav(file) {
  const b = fs.readFileSync(file);
  let at = 12;
  while (b.toString("latin1", at, at + 4) !== "data")
    at += 8 + b.readUInt32LE(at + 4);
  const samples = new Float32Array(
    Math.min(b.readUInt32LE(at + 4), b.length - at - 8) >> 1,
  );
  return samples.map((_, i) => b.readInt16LE(at + 8 + i * 2) / 32768);
}

// chunk 4000 at 16 kHz matches clip replay, 4096 at 48 kHz the microphone.
export function recognize(
  model,
  samples,
  grammar,
  { rate = 16000, chunk = 4000 } = {},
) {
  const r = new model.KaldiRecognizer(rate, grammar);
  r.setWords(true);
  return new Promise((resolve, reject) => {
    const segments = [];
    let i = 0;
    const next = () => {
      if (i > samples.length) {
        r.remove();
        return resolve(segments);
      }
      if (i === samples.length) {
        i++;
        return r.retrieveFinalResult();
      }
      const start = i;
      i = Math.min(i + chunk, samples.length);
      r.acceptWaveformFloat(samples.slice(start, i), rate);
    };
    r.on("partialresult", next);
    r.on("result", (m) => {
      segments.push(m.result.result || []);
      next();
    });
    r.on("error", (m) => reject(Error(m.error)));
    next();
  });
}

// Minimum edits split by kind. at is the index in the expected digits.
export function compare(expected, actual) {
  const d = Array.from({ length: expected.length + 1 }, (_, i) =>
    Array.from({ length: actual.length + 1 }, (_, j) => (i && j ? 0 : i + j)),
  );
  for (let i = 1; i <= expected.length; i++)
    for (let j = 1; j <= actual.length; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + +(expected[i - 1] !== actual[j - 1]),
      );
  const out = { dropped: 0, extra: 0, wrong: 0, drops: [] };
  let i = expected.length,
    j = actual.length;
  while (i || j) {
    const wrong = +(expected[i - 1] !== actual[j - 1]);
    if (i && j && d[i][j] === d[i - 1][j - 1] + wrong) {
      out.wrong += wrong;
      i--;
      j--;
    } else if (i && d[i][j] === d[i - 1][j] + 1) {
      out.dropped++;
      out.drops.unshift({ at: --i, heard: j });
    } else {
      out.extra++;
      j--;
    }
  }
  return out;
}
