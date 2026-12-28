// Short tones for someone who is looking at the teeth, not at the screen.
// Each note is [frequency in Hz, start, length] in seconds.
export const TONES = {
  ready: {
    name: "開始聽了",
    notes: [
      [660, 0, 0.08],
      [990, 0.1, 0.12],
    ],
  },
  inner: {
    name: "開始聽了，從內側開始",
    notes: [
      [880, 0, 0.06],
      [880, 0.1, 0.06],
      [1320, 0.2, 0.14],
    ],
  },
  face: { name: "收到一面（三組）", notes: [[1320, 0, 0.07]] },
  // Low, but above the pitch of a voice. At 300 Hz the offline recognizer
  // heard this tone as a digit.
  count: {
    name: "數量不對，或有地方要核對",
    notes: [
      [520, 0, 0.16],
      [520, 0.22, 0.24],
    ],
  },
  wait: {
    name: "一面還沒報完，正在等",
    volume: 0.12,
    notes: [
      [1100, 0, 0.06],
      [880, 0.12, 0.1],
    ],
  },
  partway: {
    name: "停止，這一側還有牙沒報",
    notes: [[740, 0, 0.32]],
  },
  end: {
    name: "停止，這一側報完了",
    notes: [
      [990, 0, 0.08],
      [660, 0.1, 0.12],
    ],
  },
  side: {
    name: "這一側報滿了，等你確認",
    notes: [
      [990, 0, 0.08],
      [990, 0.12, 0.08],
      [1320, 0.24, 0.16],
    ],
  },
  rest: {
    name: "已暫停，說什麼都不記",
    notes: [
      [880, 0, 0.1],
      [590, 0.13, 0.2],
    ],
  },
  saved: {
    name: "已寫入",
    notes: [
      [660, 0, 0.08],
      [830, 0.1, 0.08],
      [1100, 0.2, 0.16],
    ],
  },
  lost: {
    name: "語音自己停了一下，正在接回",
    notes: [[440, 0, 0.14]],
    always: true,
  },
  alarm: {
    name: "語音中斷，後面的數字沒有收到",
    notes: [0, 0.3, 0.6, 1.1, 1.4, 1.7].map((t, i) => [
      i % 2 ? 620 : 930,
      t,
      0.24,
    ]),
    always: true,
  },
};
export const VOLUME = 0.3;
export const span = (kind) =>
  Math.max(...TONES[kind].notes.map(([, start, length]) => start + length));

let ctx,
  free = 0,
  muted = false;
try {
  muted = localStorage.getItem("perio.sound") === "off";
} catch {}
export const isMuted = () => muted;
export function mute(on) {
  muted = on;
  try {
    localStorage.setItem("perio.sound", on ? "off" : "on");
  } catch {}
}
// Browsers only allow sound after a press, so call this from the press itself.
export function unlock() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  } catch {}
}
// Muting leaves the tones for a stopped microphone on: nothing else tells a
// person who is not watching that the numbers no longer arrive.
export function play(kind, times = 1, force = false) {
  const { notes, always, volume = VOLUME } = TONES[kind];
  if (muted && !always && !force) return false;
  unlock();
  if (!ctx) return false;
  try {
    for (let i = 0; i < times; i++) {
      const at = Math.max(ctx.currentTime + 0.01, free);
      for (const [frequency, start, length] of notes) {
        const tone = ctx.createOscillator(),
          gain = ctx.createGain();
        tone.frequency.value = frequency;
        gain.gain.setValueAtTime(0, at + start);
        gain.gain.linearRampToValueAtTime(volume, at + start + 0.008);
        gain.gain.setValueAtTime(volume, at + start + length - 0.02);
        gain.gain.linearRampToValueAtTime(0, at + start + length);
        tone.connect(gain).connect(ctx.destination);
        tone.start(at + start);
        tone.stop(at + start + length);
      }
      free = at + span(kind) + 0.07;
    }
    return true;
  } catch {
    return false;
  }
}
