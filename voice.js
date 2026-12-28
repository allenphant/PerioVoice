// The app's own voice, from the speech built into the browser. It speaks only
// while the microphone is held, see begin() in main.js.
const engine = () => globalThis.speechSynthesis;
const tag = (voice) => voice.lang.replace("_", "-").toLowerCase();
// Mandarin only. Cantonese reads the numbers differently from what was said.
const wanted = [/^(zh|cmn)-(hant-)?tw/, /^(zh|cmn)(?!-(hant-)?(hk|mo))/];
const usable = () =>
  !!engine() && typeof globalThis.SpeechSynthesisUtterance === "function";
// local leaves out voices that send the text to a server.
function pick(local) {
  const list = engine()
    .getVoices()
    .filter((v) => !local || v.localService);
  for (const match of wanted) {
    const fit = list.filter((v) => match.test(tag(v)));
    if (fit.length) return fit.find((v) => v.localService) ?? fit[0];
  }
  return null;
}
// Browsers fill the list late, so ask for it once before it is needed.
try {
  engine()?.getVoices();
} catch {}

let muted = false;
try {
  muted = localStorage.getItem("perio.voice") === "off";
} catch {}
export const isQuiet = () => muted;
export function quiet(on) {
  muted = on;
  if (on) hush();
  try {
    localStorage.setItem("perio.voice", on ? "off" : "on");
  } catch {}
}
export function canSpeak(local = false) {
  if (muted || !usable()) return false;
  const known = engine().getVoices().length > 0;
  // Some phones never list their voices. Offline, that is not good enough.
  return known ? !!pick(local) : !local;
}
// Phones let a page speak only after it did so inside a press.
let primed = false;
export function primeVoice() {
  if (primed || !usable()) return;
  try {
    const silence = new SpeechSynthesisUtterance(" ");
    silence.volume = 0;
    engine().speak(silence);
    primed = true;
  } catch {}
}
let current = null;
export function hush() {
  if (!current) return;
  const { end } = current;
  end(false);
  try {
    engine().cancel();
  } catch {}
}
// Resolves to true when the text was said to its end. Browsers sometimes never
// report a start or an end, so both have a limit.
export function speak(
  text,
  { local = false, start = 3000, perChar = 450 } = {},
) {
  hush();
  if (!canSpeak(local)) return Promise.resolve(false);
  return new Promise((resolve) => {
    let timer;
    const end = (said) => {
      if (current?.end !== end) return;
      clearTimeout(timer);
      current = null;
      resolve(said);
    };
    const giveUp = () => {
      end(false);
      try {
        engine().cancel();
      } catch {}
    };
    try {
      const line = new SpeechSynthesisUtterance(text),
        voice = pick(local);
      line.lang = voice?.lang ?? "zh-TW";
      if (voice) line.voice = voice;
      line.rate = 1.1;
      line.onstart = () => {
        clearTimeout(timer);
        timer = setTimeout(giveUp, 2000 + text.length * perChar);
      };
      line.onend = () => end(true);
      line.onerror = () => end(false);
      // Kept here, because some browsers drop an utterance nobody holds and
      // then never report its end.
      current = { line, end };
      timer = setTimeout(giveUp, start);
      // A cancelled line can leave the engine paused.
      engine().resume?.();
      engine().speak(line);
    } catch {
      current = { end };
      end(false);
    }
  });
}
