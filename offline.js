import {
  digitCount,
  GRAMMAR,
  guard,
  phrase,
  place,
  stretched,
  withoutTail,
} from "./digits.js";

const join = (a, b) => [a, b].filter(Boolean).join(" ");
let model;
export const loaded = () => !!model;
export async function prepare() {
  if (model) return;
  if (!window.Vosk)
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./local/vosk.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  let limit;
  model = await Promise.race([
    window.Vosk.createModel(
      new URL("./local/cn022.tar.gz", location.href).href,
      -1,
    ),
    new Promise((_, reject) => (limit = setTimeout(reject, 120000))),
  ]).finally(() => clearTimeout(limit));
}
// update(text, suspects): suspects tell which digits of text, counted from 0 and
// without the commands, may be a repeated digit that was heard only once. A space
// marks a pause.
// guarded({ word, last }) reports a word that only a key can carry out offline.
// done(note) runs once, also when the microphone or the recognizer gives up.
export async function listen(
  update,
  done,
  capture,
  { silence = 8000, grace = 1500, guarded } = {},
) {
  const ctx = new AudioContext();
  let stream, source, node, recognizer, timer, watchdog;
  let stopped = false,
    ended = false,
    finalText = "",
    suspects = [],
    pending = 0,
    held = false,
    emptied = null,
    marks = [],
    // Seconds of sound sent to the recognizer, when that was, and the end of each
    // block that it has not answered yet.
    sent = 0,
    sentAt = 0,
    blocks = [],
    heardTo = 0;
  function send(length) {
    pending++;
    sent += length / ctx.sampleRate;
    sentAt = performance.now();
    blocks.push(sent);
  }
  function disconnect() {
    if (node) {
      node.onaudioprocess = null;
      node.disconnect();
    }
    source?.disconnect();
    stream?.getTracks().forEach((t) => t.stop());
    ctx.close().catch(() => {});
  }
  // The recognizer answers every block of sound, silent ones included. No answer
  // means that the sound or the recognizer has stopped.
  function alive() {
    clearTimeout(watchdog);
    if (!stopped && !held)
      watchdog = setTimeout(
        () => finish("離線語音沒有回應，已停止聆聽"),
        silence,
      );
  }
  // Calls and other apps can take the microphone. Allow a short interruption.
  function lost(still, message) {
    setTimeout(() => {
      if (!stopped && !ended && still()) finish(message);
    }, grace);
  }
  function finish(error) {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    clearTimeout(watchdog);
    if (ctx.state !== "closed") disconnect();
    recognizer?.remove();
    done(error);
    emptied?.();
  }
  try {
    await ctx.resume();
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        noiseSuppression: true,
        echoCancellation: true,
      },
    });
    for (const track of stream.getTracks()) {
      track.onended = () => {
        if (!stopped) finish("麥克風斷線了");
      };
      track.onmute = () => lost(() => track.muted, "麥克風被其他程式占用了");
    }
    ctx.onstatechange = () =>
      lost(() => ctx.state !== "running", "裝置暫停了收音");
    capture?.(stream);
    recognizer = new model.KaldiRecognizer(ctx.sampleRate, GRAMMAR);
    recognizer.setWords(true);
    function result(text, settled) {
      if (ended) return;
      const words = settled && withoutTail(settled);
      pending--;
      heardTo = blocks.shift() ?? Infinity;
      alive();
      let heard = text.split(/\s+/).filter(Boolean);
      if (words) {
        const placed = place(words, marks, heardTo, finalText);
        heard = placed.words.map((w) => w.word);
        marks = placed.ahead;
      }
      const all = join(finalText, phrase(heard, !words));
      if (words) {
        const before = digitCount(finalText);
        suspects = suspects.concat(stretched(words).map((i) => before + i));
        finalText = all;
      }
      update(all, suspects);
      // Words that were still on their way when the microphone closed need no hint.
      const found = words && !stopped && !held && guard(words);
      if (found) guarded?.(found);
      if (stopped && pending === 0) finish();
      else if (held && pending === 0) emptied?.();
    }
    recognizer.on("partialresult", (m) => result(m.result.partial));
    recognizer.on("result", (m) =>
      result(m.result.text, m.result.result || []),
    );
    recognizer.on("error", () => finish("辨識錯誤，請核對草稿"));
    source = ctx.createMediaStreamSource(stream);
    // Keep capture independent of Three.js redraws and flush the last partial block.
    if (ctx.audioWorklet) {
      const url = URL.createObjectURL(
        new Blob(
          [
            `
      class Capture extends AudioWorkletProcessor {
        constructor(){
          super()
          this.samples=new Float32Array(4096);this.i=0
          this.port.onmessage=()=>{
            if(this.i)this.port.postMessage(this.samples.slice(0,this.i))
            this.port.postMessage(null);this.closed=true
          }
        }
        process(inputs){
          if(this.closed)return false
          const input=inputs[0][0]
          if(input)for(const sample of input){
            this.samples[this.i++]=sample
            if(this.i===this.samples.length){this.port.postMessage(this.samples);this.i=0}
          }
          return true
        }
      }
      registerProcessor("perio-capture",Capture)
      `,
          ],
          { type: "text/javascript" },
        ),
      );
      try {
        await ctx.audioWorklet.addModule(url);
        node = new AudioWorkletNode(ctx, "perio-capture");
        node.port.onmessage = ({ data }) => {
          if (ended) return;
          if (data === null) {
            disconnect();
            recognizer.retrieveFinalResult();
            return;
          }
          if (held) return;
          send(data.length);
          recognizer.acceptWaveformFloat(data, ctx.sampleRate);
        };
      } catch {
        node = null;
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    if (!node) {
      node = ctx.createScriptProcessor(4096, 1, 1);
      node.onaudioprocess = (e) => {
        if (!stopped && !held) {
          send(e.inputBuffer.length);
          recognizer.acceptWaveform(e.inputBuffer);
        }
      };
    }
    source.connect(node);
    node.connect(ctx.destination);
    alive();
    return {
      // The same as saying 下一顆 now. It shows once the words before it are
      // settled, because only then their times are known.
      mark() {
        if (!stopped && !held)
          marks.push(sent + (sentAt ? (performance.now() - sentAt) / 1000 : 0));
      },
      // The microphone stays open, but nothing it hears goes any further.
      hold() {
        if (stopped || ended || held) return Promise.resolve();
        held = true;
        clearTimeout(watchdog);
        pending++;
        blocks.push(sent);
        return new Promise((resolve) => {
          const limit = setTimeout(resolve, grace);
          emptied = () => {
            clearTimeout(limit);
            resolve();
          };
          recognizer.retrieveFinalResult();
        });
      },
      release() {
        if (stopped || ended || !held) return;
        held = false;
        emptied = null;
        finalText = "";
        suspects = [];
        marks = [];
        alive();
      },
      stop() {
        if (stopped) return;
        stopped = true;
        clearTimeout(watchdog);
        pending++;
        if (node.port) node.port.postMessage("flush");
        else {
          disconnect();
          recognizer.retrieveFinalResult();
        }
        timer = setTimeout(() => finish("處理逾時，請核對草稿"), 20000);
      },
    };
  } catch (e) {
    disconnect();
    recognizer?.remove();
    throw e;
  }
}

// Replay the same PCM clips without requesting microphone permission.
export async function recognizeClip(url) {
  await prepare();
  const res = await fetch(url);
  if (!res.ok) throw Error("音檔無法讀取");
  const buffer = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(
    await res.arrayBuffer(),
  );
  const samples = buffer.getChannelData(0);
  const r = new model.KaldiRecognizer(16000, GRAMMAR);
  r.setWords(true);
  try {
    return await new Promise((resolve, reject) => {
      let raw = "",
        suspects = [],
        i = 0;
      const timer = setTimeout(() => reject(Error("辨識逾時")), 90000);
      function next() {
        if (i > samples.length) {
          clearTimeout(timer);
          resolve({ text: raw, suspects });
          return;
        }
        if (i === samples.length) {
          i++;
          r.retrieveFinalResult();
          return;
        }
        const start = i;
        i = Math.min(i + 4000, samples.length);
        r.acceptWaveformFloat(samples.slice(start, i), 16000);
      }
      r.on("partialresult", next);
      r.on("result", (m) => {
        const words = m.result.result || [],
          before = digitCount(raw);
        suspects.push(...stretched(words).map((i) => before + i));
        raw = join(raw, phrase(words.map((w) => w.word)));
        next();
      });
      r.on("error", () => {
        clearTimeout(timer);
        reject(Error("辨識失敗"));
      });
      next();
    });
  } finally {
    r.remove();
  }
}
