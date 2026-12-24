// Recordings stay in memory. Recognition events provide approximate, not forced, alignment.
const list = document.getElementById("replays");
let active,
  records = [];
export function capture(stream, owned = false) {
  if (!window.MediaRecorder) {
    if (owned) stream.getTracks().forEach((t) => t.stop());
    return;
  }
  try {
    const recorder = new MediaRecorder(stream),
      chunks = [];
    const take = {
      stream,
      owned,
      recorder,
      marks: new Map(),
      start: performance.now(),
      end: 0,
      // Time that was left out, and since when the recorder rests.
      skipped: 0,
      restedAt: null,
    };
    recorder.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    recorder.onstop = () => {
      if (!records.includes(take) || !chunks.length) return;
      const url = (take.url = URL.createObjectURL(
        new Blob(chunks, { type: recorder.mimeType }),
      ));
      const audio = (take.audio = document.createElement("audio"));
      audio.src = url;
      audio.controls = true;
      audio.preload = "metadata";
      const row = document.createElement("div"),
        label = document.createElement("small");
      label.textContent =
        "錄音 " + (records.indexOf(take) + 1) + " · 點上方牙位可定位約略片段";
      const remove = document.createElement("button");
      remove.textContent = "刪除";
      remove.onclick = () => {
        discard(take);
        records = records.filter((t) => t !== take);
        row.remove();
      };
      row.append(label, remove, audio);
      list.append(row);
    };
    recorder.start();
    records.push(take);
    active = take;
  } catch {
    if (owned) stream.getTracks().forEach((t) => t.stop());
  }
}
export function timestamp(keys) {
  if (!active) return;
  let t =
    ((active.restedAt ?? performance.now()) - active.start - active.skipped) /
    1000;
  for (const k of keys) {
    if (!active.marks.has(k))
      active.marks.set(k, { start: active.end, end: t });
    active.marks.get(k).end = t;
  }
  active.end = t;
}
// Nothing is recorded while the app speaks or after 暫停.
export function restCapture(on) {
  if (!active || on === (active.restedAt !== null)) return;
  try {
    if (on) active.recorder.pause();
    else active.recorder.resume();
  } catch {
    return;
  }
  if (on) active.restedAt = performance.now();
  else {
    active.skipped += performance.now() - active.restedAt;
    active.restedAt = null;
  }
}
// Forget what was recorded, but go on with the same microphone.
export function renewCapture() {
  if (!active) return resetAudio();
  const { stream, owned, recorder, restedAt } = active;
  active = null;
  records.forEach(discard);
  records = [];
  list.replaceChildren();
  if (recorder.state !== "inactive") recorder.stop();
  capture(stream, owned);
  if (restedAt !== null) restCapture(true);
}
export function stopCapture() {
  if (!active) return;
  if (active.recorder.state !== "inactive") active.recorder.stop();
  if (active.owned) active.stream.getTracks().forEach((t) => t.stop());
  active = null;
}
function discard(t) {
  t.audio?.pause();
  if (t.url) URL.revokeObjectURL(t.url);
}
export function resetAudio() {
  stopCapture();
  records.forEach(discard);
  records = [];
  list.replaceChildren();
}
export function segment(key) {
  const t = records.findLast((t) => t.audio && t.marks.has(key));
  if (!t) return;
  const { start, end } = t.marks.get(key);
  const a = document.createElement("audio");
  a.src = t.url;
  a.controls = true;
  a.preload = "metadata";
  a.onloadedmetadata = () => {
    a.currentTime = Math.max(0, start - 1.5);
  };
  a.ontimeupdate = () => {
    if (a.currentTime > end + 0.6 && !a.paused) a.pause();
  };
  return a;
}
