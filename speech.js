// One socket for every speech engine, so the screen has a single flow.
//
//   available()  can this browser use it
//   ready()      can it start now, or must load() run first
//   load()       fetch what it needs
//   start(on)    begin, resolves to a session:
//     stop()     finish, on.ended follows
//     mark()     optional, stands for saying 下一顆 at that moment
//     hold()     stop listening for a while, so that the app can speak. Resolves
//                when everything said before has been passed to on.text
//     release()  listen again. on.text then starts from an empty text, and
//                on.resumed tells when
//
// The engine reports back through on:
//   text(all, suspects)  everything heard since start(). suspects tell which
//                        digits, counted from 0, may stand for two
//   guarded({ word, last })  optional, heard 確認, 取消, 暫停 or 繼續, which this
//                        engine leaves to a key. last: nothing was said behind it
//   ended(note)          finished because stop() was called
//   broken(message)      stopped by itself and will not continue
//   paused(planned)      stopped by itself, reconnecting. Speech now is lost
//   resumed()            listening again after paused() or release()
//   resting()            optional, true while long silence is expected
//   capture(stream, owned)  optional, receives the microphone for playback
// Exactly one of ended or broken is called, once.
import { listen, loaded, prepare } from "./offline.js";

// fewWords: understands digits and the commands in digits.js, nothing else.
export const offline = {
  fewWords: true,
  available: () => true,
  ready: loaded,
  load: prepare,
  async start(on) {
    let asked = false;
    const session = await listen(
      on.text,
      (note) => (asked ? on.ended(note) : on.broken(note)),
      on.capture,
      { guarded: on.guarded, trims: on.trims },
    );
    return {
      stop() {
        asked = true;
        session.stop();
      },
      mark: session.mark,
      hold: session.hold,
      release(goOn) {
        session.release(goOn);
        if (!goOn) on.resumed?.();
      },
    };
  },
};

const FATAL = {
  "not-allowed": "麥克風沒有開放使用，請到瀏覽器設定允許",
  "service-not-allowed": "這個瀏覽器不允許使用語音辨識",
  "audio-capture": "找不到麥克風",
  "language-not-supported": "這個瀏覽器不支援中文語音",
  network: "網路斷線，瀏覽器語音無法使用",
};
const recognition = () =>
  globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;

export const web = {
  fewWords: false,
  available: () => !!recognition(),
  ready: () => true,
  load: async () => {},
  async start(
    on,
    { quiet = 15000, retry = 150, limit = 3, closing = 4000 } = {},
  ) {
    // Chrome on Android ends after each phrase whatever continuous says, and is
    // reported to repeat a phrase in its result list. Ask for one phrase at a
    // time there, use the newest entry, and reconnect.
    const phrases = /Android/i.test(globalThis.navigator?.userAgent || "");
    let past = "",
      now = "",
      pending = false,
      asked = false,
      over = false,
      waiting = false,
      held = false,
      emptied,
      silent = 0,
      r,
      timer;
    const all = () => [past, now].filter(Boolean).join(" ");
    function finish(call) {
      if (over) return;
      over = true;
      clearTimeout(timer);
      call();
      emptied?.();
    }
    // WebKit is reported to go silent without an end event.
    function watch(run) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          run.abort?.();
        } catch {}
        ended(run, "");
      }, quiet);
    }
    function listening() {
      if (!waiting) return;
      waiting = false;
      on.resumed?.();
    }
    function ended(run, error) {
      if (over || run !== r) return;
      r = null;
      clearTimeout(timer);
      const heard = !!now.trim();
      past = all();
      now = "";
      const loose = pending;
      pending = false;
      if (asked)
        return finish(() =>
          on.ended(loose ? "保留未定稿語音，請逐點核對" : undefined),
        );
      if (FATAL[error]) return finish(() => on.broken(FATAL[error]));
      if (held) return emptied?.();
      silent = heard || on.resting?.() ? 0 : silent + 1;
      if (silent >= limit)
        return finish(() => on.broken("一段時間沒有聽到聲音，已停止聆聽"));
      waiting = true;
      on.paused?.(phrases && heard);
      timer = setTimeout(reopen, retry);
    }
    function reopen() {
      try {
        open();
      } catch {
        finish(() => on.broken("瀏覽器語音無法重新啟動"));
      }
    }
    function open() {
      const run = (r = new (recognition())());
      let error = "";
      run.lang = "zh-TW";
      run.continuous = !phrases;
      run.interimResults = true;
      run.onstart = () => run === r && listening();
      run.onresult = (e) => {
        if (over || run !== r) return;
        listening();
        if (!asked && !held) watch(run);
        const parts = Array.from(e.results).filter((x) =>
          x[0].transcript.trim(),
        );
        const used = phrases ? parts.slice(-1) : parts;
        now = used.map((x) => x[0].transcript).join(" ");
        pending = used.some((x) => !x.isFinal);
        on.text(all(), []);
      };
      run.onerror = (e) => (error = e.error);
      run.onend = () => ended(run, error);
      watch(run);
      run.start();
    }
    try {
      open();
    } catch (e) {
      over = true;
      clearTimeout(timer);
      throw e;
    }
    if (on.capture)
      globalThis.navigator?.mediaDevices
        ?.getUserMedia({ audio: true })
        .then((stream) => {
          if (over) stream.getTracks().forEach((t) => t.stop());
          else on.capture(stream, true);
        })
        .catch(() => {});
    return {
      stop() {
        if (asked || over) return;
        asked = true;
        const run = r;
        if (!run) return finish(() => on.ended());
        clearTimeout(timer);
        timer = setTimeout(() => ended(run, ""), closing);
        run.stop();
      },
      hold() {
        if (asked || over || held) return Promise.resolve();
        held = true;
        clearTimeout(timer);
        const run = r;
        if (!run) return Promise.resolve();
        return new Promise((resolve) => {
          emptied = resolve;
          timer = setTimeout(() => ended(run, ""), closing);
          run.stop();
        });
      },
      release() {
        if (asked || over || !held) return;
        held = false;
        emptied = null;
        past = now = "";
        silent = 0;
        waiting = true;
        reopen();
      },
    };
  },
};

export const engines = { web, local: offline };
