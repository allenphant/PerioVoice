// Play clips into the built site, so the whole way from sound to draft is measured
// and not only the dictionary. The page and the microphone are fakes (jsdom), the
// site's own script, the model and vosk.js are real.
//
// node bench/commands/app.mjs SITE JSDOM CLIPS SET [--say 確認,出血] [--every N]
//      [--stop] [--out file.json]
// SITE is a finished build such as dist or docs, JSDOM a folder with jsdom installed.
// --stop presses stop at the end of the clip. Without it the page gets time to
// answer first, as it would when someone waits.
import { fork } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- One page and one clip per process: parts of the site load only once

async function page(site, jsdom) {
  const { JSDOM } = createRequire(join(resolve(jsdom), "x.js"))("jsdom");
  const { loadModel, readWav } = await import("../vosk-node.mjs");
  const model = await loadModel();
  const script = fs
    .readdirSync(join(site, "assets"))
    .find((f) => /^index-.*\.js$/.test(f));
  // Modules run once, so every clip gets a copy under its own address.
  const code = pathToFileURL(resolve(site, "assets", script)).href;
  const html = fs
    .readFileSync(join(site, "index.html"), "utf8")
    .replace(/<script[^>]*src[^>]*><\/script>/g, "");
  let copies = 0;

  return async function play(file, stopAtOnce) {
    const dom = new JSDOM(html, {
        url: "http://localhost/",
        pretendToBeVisual: true,
      }),
      w = dom.window,
      log = [];
    const set = (k, value) =>
      Object.defineProperty(globalThis, k, {
        value,
        configurable: true,
        writable: true,
      });
    for (const k of [
      ...["document", "location", "history", "localStorage", "sessionStorage"],
      ...["Option", "File", "HTMLElement", "Event", "KeyboardEvent", "Node"],
      ...["getComputedStyle", "addEventListener", "removeEventListener"],
      ...["requestAnimationFrame", "cancelAnimationFrame", "MutationObserver"],
      ...["innerHeight", "innerWidth", "devicePixelRatio"],
    ])
      set(
        k,
        typeof w[k] === "function" && /^[a-z]/.test(k) ? w[k].bind(w) : w[k],
      );
    set("window", w);
    set("scrollTo", () => {});
    set("scrollBy", () => {});
    set("matchMedia", () => ({ matches: false, addEventListener() {} }));
    set(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    w.HTMLElement.prototype.scrollIntoView = () => {};
    w.HTMLCanvasElement.prototype.getContext = () => null;
    w.HTMLDialogElement.prototype.showModal ??= function () {
      this.open = true;
    };
    w.HTMLDialogElement.prototype.close ??= function () {
      this.open = false;
    };
    const track = { stop() {}, muted: false };
    set("navigator", {
      userAgent: "Chrome",
      language: "zh-TW",
      mediaDevices: {
        getUserMedia: async () => ({ getTracks: () => [track] }),
      },
    });
    // The site's own tones and voice are noted, not played.
    let tones = 0;
    const param = () => ({
      setValueAtTime() {},
      linearRampToValueAtTime() {},
      exponentialRampToValueAtTime() {},
    });
    const sounding = () => ({
      gain: param(),
      frequency: Object.defineProperty(param(), "value", {
        set: () => tones++,
      }),
      connect: (x) => x,
      disconnect() {},
      start() {},
      stop() {},
    });
    let node;
    set(
      "AudioContext",
      class {
        state = "running";
        sampleRate = 48000;
        currentTime = 0;
        destination = {};
        resume = async () => {};
        close = async () => {};
        createOscillator = sounding;
        createGain = sounding;
        createMediaStreamSource = () => ({ connect() {}, disconnect() {} });
        createScriptProcessor = () =>
          (node = { connect() {}, disconnect() {} });
      },
    );
    set(
      "SpeechSynthesisUtterance",
      class {
        constructor(text) {
          this.text = text;
        }
      },
    );
    set("speechSynthesis", {
      getVoices: () => [{ lang: "zh-TW", localService: true, name: "x" }],
      resume() {},
      cancel() {},
      speak(u) {
        if (!u.text.trim()) return;
        log.push(u.text);
        u.onstart?.();
        setTimeout(() => u.onend?.(), 5);
      },
    });
    // Every block of sound brings one answer. Feed the next one after it.
    let answered = 0;
    class Recognizer extends model.KaldiRecognizer {
      on(name, f) {
        super.on(name, (m) => {
          f(m);
          answered++;
        });
      }
    }
    w.Vosk = { createModel: async () => ({ KaldiRecognizer: Recognizer }) };
    const copy = join(
      resolve(site),
      "assets",
      `bench-${process.pid}-${copies++}.mjs`,
    );
    fs.writeFileSync(copy, `import ${JSON.stringify(code + "?" + copies)};`);
    try {
      await import(pathToFileURL(copy).href);
    } finally {
      fs.rmSync(copy);
    }
    const $ = (id) => w.document.getElementById(id),
      until = async (f, ms = 8000) => {
        for (const end = performance.now() + ms; performance.now() < end;)
          if (f()) return true;
          else await wait(5);
        return false;
      };
    const mode = $("asr");
    mode.value = "local";
    mode.dispatchEvent(new w.Event("change"));
    $("mic").click();
    await until(() => /就緒/.test($("speak").textContent));
    $("mic").click();
    if (!(await until(() => node && /聆聽/.test($("status").textContent))))
      throw Error("沒有開始聆聽：" + $("speak").textContent);

    const low = readWav(file),
      // Two seconds of silence, so that a last word is settled.
      sound = new Float32Array((low.length + 32000) * 3);
    for (let i = 0; i < low.length * 3; i++) {
      const j = Math.floor(i / 3);
      sound[i] = low[j] + ((low[j + 1] ?? low[j]) - low[j]) * (i / 3 - j);
    }
    for (let i = 0; i < sound.length && node.onaudioprocess; i += 4096) {
      const block = new Float32Array(4096);
      block.set(sound.subarray(i, i + 4096));
      const before = answered;
      node.onaudioprocess({
        inputBuffer: {
          length: 4096,
          sampleRate: 48000,
          numberOfChannels: 1,
          getChannelData: () => block,
        },
      });
      await until(() => answered > before, 3000);
      // A held microphone drops the sound, as in the room.
      while (/先停/.test($("status").textContent)) await wait(5);
    }
    await wait(stopAtOnce ? 0 : 400);
    const talk = $("talk").hidden ? "" : $("talk").textContent,
      hint = $("speak").textContent,
      text = $("words").value;
    $("mic").click();
    await until(() => /待命/.test($("status").textContent));
    await wait(20);
    const key = Object.keys(w.localStorage).find((k) =>
      k.startsWith("perio.record."),
    );
    const sections = key
      ? (JSON.parse(w.localStorage.getItem(key)).data ?? [])
      : [];
    const result = {
      text: $("words").value || text,
      talk,
      hint,
      says: log,
      tones,
      orange: w.document.querySelectorAll("#stream .missed, #stream .flagged")
        .length,
      written: sections
        .flatMap((t) => Object.values(t.measurements).flat())
        .filter((a) => a.pd !== null || a.bop).length,
    };
    w.close();
    return result;
  };
}

// What the draft holds: digits and commands, in the words of the screen.
export const units = (text) =>
  text
    .replace(/下一顆/g, "N")
    .match(/N|繞回|跳到|跳過|重來|出血|[零一二三四五六七八九0-9]/g) ?? [];

if (process.send) {
  const [site, jsdom] = process.argv.slice(2),
    play = await page(site, jsdom);
  process.on("message", async ({ at, file, stop }) => {
    try {
      process.send({ at, ...(await play(file, stop)) });
    } catch (e) {
      process.send({ at, error: String(e.stack || e) });
    }
  });
  process.send({ ready: true });
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const {
    values: o,
    positionals: [site, jsdom, root, set],
  } = parseArgs({
    allowPositionals: true,
    options: {
      say: { type: "string" },
      every: { type: "string", default: "1" },
      stop: { type: "boolean" },
      out: { type: "string" },
    },
  });
  const wanted = o.say?.split(","),
    jobs = JSON.parse(fs.readFileSync(`${root}/${set}/list.json`, "utf8"))
      .filter((c) => !wanted || c.expected.some((x) => wanted.includes(x)))
      .filter((_, i) => i % +o.every === 0),
    results = [];
  let next = 0;
  const one = (at) =>
    new Promise((done) => {
      const child = fork(fileURLToPath(import.meta.url), [site, jsdom], {
        stdio: ["ignore", "ignore", "ignore", "ipc"],
      });
      const { file, voice, pause, expected } = jobs[at];
      let r = { error: "沒有結果" };
      // A page that hangs must not hold up the rest.
      const late = setTimeout(() => child.kill(), 180000);
      child.on("message", (m) => {
        if (m.ready)
          return child.send({
            at,
            file: `${root}/${set}/${file}`,
            stop: o.stop,
          });
        r = m;
        child.kill();
      });
      child.on("exit", () => {
        clearTimeout(late);
        if (r.error) console.error(file, r.error);
        results[at] = { file, voice, pause, expected, ...r };
        done();
      });
    });
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (next < jobs.length) await one(next++);
    }),
  );
  const failed = results.filter((r) => r.error).length;
  if (failed) console.log(`${failed} 段沒有跑成`);
  const total = {};
  for (const r of results) {
    if (r.error) continue;
    const word = r.expected.find((x) => x.length > 1) ?? "none",
      t = (total[`${word} ${r.voice === "aishell" ? "8k" : "clear"}`] ||= {
        clips: 0,
        said: 0,
        digits: 0,
        heardDigits: 0,
        bleeding: 0,
        commands: 0,
        hinted: 0,
        written: 0,
      });
    const heard = units(r.text);
    t.clips++;
    t.said += r.expected.filter((x) => x === word).length;
    t.digits += r.expected.filter((x) => x.length === 1).length;
    t.heardDigits += heard.filter((x) =>
      /[零一二三四五六七八九0-9]/.test(x),
    ).length;
    t.bleeding += heard.filter((x) => x === "出血").length;
    t.commands += heard.filter((x) => /N|繞回|跳到|跳過|重來/.test(x)).length;
    t.hinted += /離線要用|直接報就好/.test(r.hint + r.talk + r.says.join());
    t.written += r.written > 0;
  }
  for (const k of Object.keys(total).sort())
    console.log(k, JSON.stringify(total[k]));
  if (o.out) fs.writeFileSync(o.out, JSON.stringify(results));
}
