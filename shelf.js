// Keeps the chart on this device while someone works, and shows what belongs to a
// whole record: its examination, its changes, other records and comparisons.
// main.js owns the chart. This file is told through sync() after every change.
import {
  arrange,
  cursor,
  lateOf,
  looseOf,
  setLate,
  setLoose,
} from "./chart.js";
import {
  fileName,
  fullFile,
  noExam,
  openFile,
  stages,
  stageText,
  today,
} from "./casefile.js";
import { compare, compareHtml, firstOf } from "./compare.js";
import { isBlank } from "./flow.js";
import { fresh, preferred } from "./grades.js";
import {
  describe,
  diff,
  isCorrection,
  isDate,
  readHistory,
  trim,
  wayText,
} from "./history.js";
import { audit, overview, readRecord, rows } from "./record.js";
import { isRoute } from "./routes.js";
import { PAUSE, keepName, keeps, recordStore } from "./store.js";
// Two presses this close together, in ms, are one shaky one.
const DOUBLE = 400;

const $ = (id) => document.getElementById(id),
  tabKey = "perio.tab",
  // Speech changes the draft many times a second.
  DRAFT_WAIT = 500,
  MINUTE = 60000,
  MAX_FILE = 5000000;
const newId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const when = (at) =>
  new Date(at).toLocaleString("zh-TW", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
const clockTime = (at) =>
  new Date(at).toLocaleTimeString("zh-TW", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

// What is stored of a chart. The values are the same as in the full export. The
// rest is where someone was, which a file does not need.
export const pack = (all) => ({
  data: rows(all),
  route: all[0].route,
  sections: all.map((s) => ({
    leg: s.leg,
    at: s.at,
    h: s.h,
    loose: looseOf(s),
    late: lateOf(s),
    straddled: !!s.straddled,
    unchecked: !!s.unchecked,
  })),
});
// The chart again. Throws when the values do not hold together.
export function unpack({ data, route, sections = [] }) {
  const all = arrange(
    readRecord(data, [], preferred()),
    isRoute(route) ? route : "sop",
    sections,
  );
  all.forEach((s, i) => {
    const kept = sections[i] ?? {},
      key = (a) => a.n + "-" + a.j + "-" + a.p,
      known = new Set(s.h.map(key));
    // The order in which it was said is what 重來 steps back through.
    if (
      kept.h?.length === s.h.length &&
      new Set(kept.h.map(key)).size === s.h.length &&
      kept.h.every((a) => known.has(key(a)))
    )
      s.h = kept.h.map(({ n, j, p }) => ({ n, j, p }));
    setLoose(s, kept.loose ?? []);
    setLate(s, kept.late ?? []);
    if (kept.straddled) s.straddled = true;
    if (kept.unchecked) s.unchecked = true;
  });
  return all;
}
// The chart in a file, with its examination and history.
export async function readFile(file) {
  if (file.size > MAX_FILE) throw Error("檔案超過 5 MB。");
  let raw;
  try {
    raw = JSON.parse(await file.text());
  } catch {
    throw Error("無法解析 JSON，原紀錄未變更。");
  }
  const { teeth, ...rest } = openFile(raw);
  return { ...rest, all: readRecord(teeth, [], preferred()) };
}
// Only one tab may write a record. The lock is held until release() is called or
// the tab is gone. A reload has to wait until the old page has let go. Phones keep
// old tabs around for days, so a tab can also take the lock away. lost() then runs
// in the tab that had it.
function hold(id, lost, steal = false) {
  if (!navigator.locks) return Promise.resolve(() => {});
  return new Promise((done) => {
    const stop = new AbortController(),
      timer = setTimeout(() => stop.abort(), 1500);
    let held = false;
    navigator.locks
      .request(
        tabKey + "." + id,
        steal ? { steal } : { signal: stop.signal },
        () => {
          clearTimeout(timer);
          held = true;
          return new Promise((release) => done(release));
        },
      )
      .catch((e) =>
        held ? lost() : done(e.name === "AbortError" ? null : () => {}),
      );
  });
}
async function heldIds() {
  const { held = [] } = (await navigator.locks?.query()) ?? {};
  return new Set(held.map((l) => l.name.slice(tabKey.length + 1)));
}

// app is what main.js offers:
//   save       whether this page keeps records at all
//   read()     { all, q, text, flagged, missed, busy } as they are now
//   load(r)    show { all, q, draft }
//   dialog(html), idle(), importFile(), exportFile(), jump()
//   refuse()   the low tone, for a key that is not accepted

export function shelf(app) {
  let store = null,
    session = null;
  if (app.save)
    try {
      // Reading them throws when the browser blocks storage.
      session = sessionStorage;
      store = recordStore(localStorage);
      store.hours();
    } catch {
      store = null;
    }
  let id = null,
    release = () => {},
    // Until the start is done, or while a record is being shown, nothing is saved.
    quiet = true,
    last = [],
    lastQ = 0,
    lastText = "",
    exam = noExam(),
    dated = false,
    // When the first value or draft of this record arrived.
    started = null,
    history = [],
    dropped = 0,
    origin = new Set(),
    written = null,
    timer = null,
    usedAt = Date.now(),
    saved = false,
    failed = false,
    // Whether the question about the patient is open, and whether Tab was used
    // there. Only then may a key press its buttons.
    asking = false,
    tabbed = false,
    // The press that opened the question must not also press what is under it.
    swallow = false;

  const something = ({ all, text }) =>
    !!text.trim() ||
    !!history.length ||
    !!exam.date ||
    !!exam.stage ||
    !all.every(isBlank);
  function paint() {
    const el = $("saved");
    el.classList.toggle("warn", failed);
    if (!store) return (el.textContent = "僅此頁，請匯出備份");
    if (failed) return (el.textContent = "沒有存到，請匯出備份");
    const wide = document.createElement("span"),
      which = document.createElement("b"),
      draft = app.read().text.trim();
    wide.className = "wide";
    wide.textContent = "，沒用就自動清除。限模擬資料";
    which.textContent = saved
      ? about({ exam, started, all: app.read().all }) + "。"
      : "";
    el.replaceChildren(
      which,
      (draft && saved ? "草稿已存，還沒確認" : saved ? "已存" : "自動存") +
        "，留 " +
        keepName(store.hours()),
      wide,
    );
  }
  function write() {
    clearTimeout(timer);
    timer = null;
    if (!store || quiet) return;
    const now = app.read();
    usedAt = Date.now();
    if (something(now)) started ??= usedAt;
    try {
      if (something(now))
        store.put(id, {
          v: 1,
          ...pack(now.all),
          q: now.q,
          exam,
          dated,
          started,
          history,
          dropped,
          draft: now.text.trim()
            ? {
                text: now.text,
                by: [...origin],
                flagged: [...now.flagged],
                missed: [...now.missed],
              }
            : null,
        });
      else store.drop(id);
      saved = something(now);
      failed = false;
    } catch {
      // The older copy stays. It is better than none.
      failed = true;
    }
    paint();
  }
  function log(changes, more) {
    if (!changes.length && !more) return;
    history.push({
      at: new Date().toISOString(),
      by: origin.size ? [...origin] : ["tap"],
      ...(written && { written }),
      ...more,
      changes,
    });
    dropped += trim(history);
  }
  // Called after everything that may have changed the chart or the draft.
  function sync() {
    if (quiet) return;
    const { all, q, text } = app.read(),
      edited = all.length !== last.length || all.some((s, i) => s !== last[i]);
    if (edited) {
      const wasBlank = last.every(isBlank);
      // Choosing scales for an empty chart changes no record.
      log(diff(last, all).filter((c) => c.tooth || !wasBlank));
      last = all.slice();
      if (!dated && !all.every(isBlank)) {
        exam = { ...exam, date: exam.date ?? today() };
        dated = true;
      }
    }
    const urgent = edited || q !== lastQ || (lastText && !text.trim()),
      typed = text !== lastText;
    lastQ = q;
    lastText = text;
    if (!text.trim()) {
      origin.clear();
      written = null;
    }
    if (urgent) write();
    else if (typed && !timer) timer = setTimeout(write, DRAFT_WAIT);
  }
  // Show another record in place of this one, without logging it as a change.
  // at is when it was last used. Without it, showing it counts as using it.
  function adopt(record, at) {
    quiet = true;
    asking = false;
    clearTimeout(timer);
    timer = null;
    exam = record.exam ?? noExam();
    dated = record.dated ?? !!exam.date;
    started = record.started ?? null;
    history = record.history ?? [];
    dropped = record.dropped ?? 0;
    app.load(record);
    const now = app.read();
    last = now.all.slice();
    lastQ = now.q;
    lastText = now.text;
    origin = new Set(record.draft?.by ?? []);
    written = null;
    quiet = false;
    if (!at) return write();
    usedAt = at;
    saved = true;
    paint();
  }
  const blank = () => adopt({ all: fresh(), q: 1 });
  // Check a stored record. Nothing on this device is trusted more than a file.
  function restore(record) {
    const known = readHistory(record.history ?? []),
      { date = null, stage = null } = record.exam ?? {},
      draft = record.draft;
    return {
      all: unpack(record),
      q: [1, 2, 3, 4].includes(record.q) ? record.q : 1,
      exam: {
        date: isDate(date) ? date : null,
        stage: Object.hasOwn(stages, stage) ? stage : null,
      },
      dated: !!record.dated,
      started: Number.isFinite(record.started)
        ? record.started
        : Date.parse(known?.[0]?.at) || record.at,
      history: known ?? [],
      dropped: record.dropped || 0,
      draft: draft?.text?.trim()
        ? {
            text: draft.text,
            by: draft.by ?? [],
            flagged: draft.flagged ?? [],
            missed: draft.missed ?? [],
          }
        : null,
    };
  }
  const tryRestore = (record) => {
    try {
      return restore(record);
    } catch {
      return null;
    }
  };
  // Take a record of this device into this tab. The one shown now stays stored.
  async function open(next, steal) {
    const record = store.get(next),
      restored = record && tryRestore(record);
    if (!restored) return false;
    const free = await hold(next, lost, steal);
    if (!free) return false;
    leave();
    id = next;
    release = free;
    session.setItem(tabKey, id);
    adopt(restored);
    return true;
  }
  function leave() {
    write();
    release();
  }
  async function startNew() {
    const next = newId(),
      free = await hold(next, lost);
    leave();
    id = next;
    release = free ?? (() => {});
    session.setItem(tabKey, id);
    blank();
  }
  // Another tab took this record over. It is stored, so nothing is written here.
  async function lost() {
    quiet = true;
    clearTimeout(timer);
    id = newId();
    session.setItem(tabKey, id);
    release = (await hold(id, lost)) ?? (() => {});
    blank();
    app.dialog(
      "<h2>這份紀錄搬走了</h2><p>它已經在另一個分頁打開，請到那裡繼續。這個分頁現在是空白的。</p>",
    );
  }
  function expire() {
    const keep = keepName(store.hours());
    blank();
    app.dialog(
      "<h2>紀錄已自動清除</h2><p>這份紀錄超過 " +
        keep +
        "沒有使用，已經從這台裝置清掉。要改保留多久，請到「紀錄管理」。</p>",
    );
  }
  function check() {
    if (quiet || !store) return;
    const now = app.read();
    if (now.busy) usedAt = Date.now();
    else if (store.isExpired(usedAt) && something(now)) expire();
    // Expired records of closed tabs go as well.
    store.list();
  }
  function stop(e) {
    e.preventDefault?.();
    e.stopImmediatePropagation?.();
    return true;
  }
  // A key or pedal can not say which patient this is, for it is pressed unseen.
  function refuseKey(e) {
    if (e.key === "Tab") tabbed = true;
    if (tabbed) return false;
    if (!e.repeat) app.refuse?.();
    return stop(e);
  }
  // Runs before anything else reacts to a press. True when the press is used up.
  function used(e, byKey) {
    if (quiet || !store) return false;
    // Closed without an answer, the next press asks again.
    if (asking && !$("modal").open) asking = false;
    if (asking) return byKey && refuseKey(e);
    const now = app.read();
    if (now.busy) return false;
    if (store.isExpired(usedAt)) check();
    else if (something(now) && isStale(usedAt)) ask();
    else {
      if (Date.now() - usedAt <= MINUTE) return false;
      if (saved) write();
      else usedAt = Date.now();
      return false;
    }
    swallow = !byKey;
    if (byKey && asking) return refuseKey(e);
    return stop(e);
  }
  const guardKey = (e) => {
    swallow = false;
    return used(e, true);
  };
  const isStale = (at) => Date.now() - at > PAUSE * MINUTE;
  // Which record this is, for there is no name in it.
  function about({ exam, started, all }) {
    const day = started && today(new Date(started));
    return (
      // The date comes with the first stored value, so a mere draft has none yet.
      (exam.date
        ? "檢查日期 " + exam.date
        : all?.every(isBlank)
          ? "新紀錄"
          : "檢查日期未記") +
      (exam.stage ? "，" + stages[exam.stage] : "") +
      (started
        ? "，" +
          (day === exam.date ? clockTime(started) : when(started)) +
          " 開始"
        : "")
    );
  }
  // Shown when a record comes back: after the page was opened again, or after a
  // long pause. Then the next patient may already be in the chair.
  function ask(reopened = false) {
    const stale = isStale(usedAt),
      now = app.read(),
      a = overview(now.all);
    app.dialog(
      (stale
        ? "<h2>還是同一位嗎？</h2><p>這份紀錄超過 " +
          PAUSE +
          " 分鐘沒有使用。</p>"
        : "<h2>接回剛才的紀錄</h2>") +
        "<p><b>" +
        about({ exam, started, all: now.all }) +
        "</b><br>最後使用 " +
        when(usedAt) +
        "<br>已量 " +
        a.done +
        " / " +
        a.total +
        " 點，停在 Q" +
        now.q +
        "</p>" +
        (now.text.trim()
          ? '<p class="warn">還有一段草稿沒有確認' +
            (reopened ? "，已經放回報數區" : "") +
            "。它還不算紀錄，請核對後再寫入。</p>"
          : "") +
        (exam.date && exam.date !== today()
          ? "<p>接著量的數值也會算在這個檢查日期。</p>"
          : "") +
        '<button id="resume" class="solid">' +
        (stale ? "同一位，接著做" : "繼續這份紀錄") +
        '</button><button id="nextPatient">下一位，另開一份</button>' +
        (stale ? "" : '<button id="reviewOld">核對或清空</button>') +
        "<p>另開一份時，這一份會留在裝置上。</p>",
    );
    $("resume").onclick = () => {
      asking = false;
      write();
      $("modal").close();
    };
    $("nextPatient").onclick = startNew;
    if (!stale)
      return ($("reviewOld").onclick = () => {
        $("modal").close();
        manage();
      });
    asking = true;
    tabbed = false;
    $("close").remove();
  }

  const summary = (record) => {
    const restored = tryRestore(record);
    if (!restored) return null;
    const a = overview(restored.all);
    return (
      about(restored) +
      "，" +
      a.done +
      " / " +
      a.total +
      " 點" +
      (restored.draft ? "，有草稿還沒確認" : "") +
      "，最後使用 " +
      when(record.at)
    );
  };
  // One line for each other record, with what can be done with it.
  function recordRows(host, held, actions) {
    host.replaceChildren(
      ...store
        .list()
        .filter((a) => a.id !== id)
        .map(({ id: other, record }) => {
          const row = document.createElement("div"),
            text = document.createElement("span"),
            about = summary(record);
          row.className = "savedRow";
          text.textContent =
            (about ?? "有一份讀不出來，" + when(record.at)) +
            (held.has(other) ? "。另一個分頁還開著" : "");
          row.append(text);
          if (about) {
            const b = document.createElement("button");
            b.textContent = held.has(other) ? "搬到這裡" : actions.open;
            b.className = actions.main ? "solid" : "";
            b.onclick = async () => {
              b.disabled = true;
              if (await open(other, held.has(other))) return;
              b.disabled = false;
              text.textContent =
                "這份打不開。可能剛被清除，或另一個分頁正在用。";
            };
            row.append(b);
          }
          if (held.has(other)) return row;
          const gone = document.createElement("button");
          gone.className = "danger";
          gone.textContent = "刪除";
          twice(gone, "確定刪除？", () => {
            store.drop(other);
            row.remove();
          });
          row.append(gone);
          return row;
        }),
    );
  }
  // Records from before this file existed lived in the tab.
  function fromOldTab() {
    const key = "perio.tab.v1." + location.pathname;
    try {
      const old = JSON.parse(session.getItem(key));
      session.removeItem(key);
      if (!old) return null;
      const places = old.places ?? old.wrapped?.map((v) => ({ leg: +!!v }));
      return tryRestore({
        ...old,
        sections: places?.map((place, i) => ({
          ...place,
          loose: old.loose?.[i],
          unchecked: old.unchecked?.[i],
        })),
      });
    } catch {
      return null;
    }
  }
  async function start() {
    last = app.read().all.slice();
    if (!store) {
      quiet = false;
      return paint();
    }
    let own = session.getItem(tabKey),
      free = own && (await hold(own, lost));
    // A copied tab brings the name of a record that the first tab still writes.
    if (!free) {
      own = null;
      id = newId();
      free = await hold(id, lost);
    } else id = own;
    release = free ?? (() => {});
    session.setItem(tabKey, id);
    const record = own && store.get(own),
      restored = (record && tryRestore(record)) || fromOldTab();
    quiet = false;
    last = app.read().all.slice();
    addEventListener("pagehide", () => timer && write());
    document.addEventListener("visibilitychange", () =>
      document.hidden ? timer && write() : check(),
    );
    addEventListener(
      "pointerdown",
      (e) => {
        swallow = false;
        used(e, false);
      },
      true,
    );
    addEventListener("keydown", guardKey, true);
    addEventListener(
      "keyup",
      // Releasing the space bar presses a button too.
      (e) => asking && !tabbed && e.preventDefault(),
      true,
    );
    addEventListener(
      "click",
      (e) => {
        if (swallow) stop(e);
        // Some aids click without a pointer.
        else used(e, false);
        swallow = false;
      },
      true,
    );
    addEventListener("storage", (e) => {
      if (store.wasRemoved(e, id) && saved && !app.read().busy) {
        blank();
        app.dialog(
          "<h2>紀錄已清除</h2><p>另一個分頁清除了這台裝置上的紀錄，或這份已經超過保留時間。</p>",
        );
      } else paint();
    });
    setInterval(check, MINUTE / 2);
    paint();
    if (restored) {
      adopt(restored, record?.at);
      return ask(true);
    }
    const held = await heldIds();
    if (
      !store.list().some((a) => a.id !== id) ||
      something(app.read()) ||
      $("modal").open
    )
      return;
    app.dialog(
      '<h2>這台裝置上有先前的紀錄</h2><p>選一份繼續，或開新的一份。沒選的會留到保留時間到為止。</p><div id="others"></div><button id="newRecord">開新的一份</button>',
    );
    recordRows($("others"), held, { open: "繼續這份", main: true });
    $("newRecord").onclick = () => $("modal").close();
    // The first button has the focus, and a pedal must not press it unseen.
    asking = true;
    tabbed = false;
  }

  // The examination this record belongs to.
  const examHtml = () =>
    '<div class="examFields"><label>檢查日期<input type="date" id="examDate" max="' +
    today() +
    '"/></label><label>術前或術後<select id="examStage"><option value="">未選</option>' +
    Object.entries(stages)
      .map(([k, name]) => '<option value="' + k + '">' + name + "</option>")
      .join("") +
    '</select></label><small id="examNote" class="warn" role="status"></small></div>';
  function wireExam() {
    const date = $("examDate"),
      stage = $("examStage"),
      set = (next) => {
        const from = {},
          to = {};
        for (const k of ["date", "stage"])
          if (next[k] !== exam[k]) {
            from["exam_" + k] = exam[k];
            to["exam_" + k] = next[k];
          }
        // Filling in an empty field is no change worth a line.
        if (Object.values(from).some(Boolean)) log([{ from, to }]);
        exam = next;
        dated = true;
        write();
      };
    date.value = exam.date ?? "";
    stage.value = exam.stage ?? "";
    date.onchange = () => {
      const bad = date.value > today() || !!date.validity?.badInput;
      $("examNote").textContent = bad ? "日期不對或晚於今天，沒有更改。" : "";
      if (bad) return (date.value = exam.date ?? "");
      set({ ...exam, date: date.value || null });
    };
    stage.onchange = () => set({ ...exam, stage: stage.value || null });
  }

  function manage() {
    if (!app.idle()) return;
    app.dialog(
      "<h2>全口核對</h2>" +
        audit(app.read().all) +
        '<div id="unchecked"></div>' +
        examHtml() +
        '<div class="fileActions"><button id="saveFile" class="solid">匯出備份</button><button id="importFile">匯入 JSON</button><button id="compare">前後比較</button><button id="changes">修改紀錄</button>' +
        (store ? '<button id="another">下一位，另開一份</button>' : "") +
        '<button class="danger" id="resetChart">清除</button></div>' +
        (store
          ? '<label class="keep">沒有使用多久就自動清除<select id="keep">' +
            keeps
              .map(
                ([h, name]) =>
                  '<option value="' + h + '">' + name + "</option>",
              )
              .join("") +
            '</select></label><p class="auditNote">紀錄、草稿和修改紀錄都存在這台裝置的瀏覽器裡，沒有加密，也不會傳出去。別人用同一個瀏覽器就看得到。共用裝置用完請按「清除」。只能放模擬資料。</p><div id="others"></div>'
          : '<p class="auditNote">這個頁面不會自動存，關掉前請匯出完整版。只能放模擬資料。</p>'),
    );
    app.jump();
    wireExam();
    $("saveFile").onclick = app.exportFile;
    $("importFile").onclick = app.importFile;
    $("compare").onclick = compareDialog;
    $("changes").onclick = historyDialog;
    $("resetChart").onclick = clearDialog;
    if (!store) return;
    $("another").onclick = startNew;
    $("keep").value = store.hours();
    const host = $("others"),
      list = async () => {
        const held = await heldIds();
        if (!host.isConnected) return;
        recordRows(host, held, { open: "打開" });
        if (host.childElementCount)
          host.prepend(
            Object.assign(document.createElement("h3"), {
              textContent: "這台裝置上的其他紀錄",
            }),
          );
      };
    $("keep").onchange = () => {
      const hours = +$("keep").value,
        change = () => {
          try {
            store.setHours(hours);
          } catch {
            failed = true;
          }
          paint();
        },
        doomed = store.expiredBy(hours).filter((a) => a.id !== id).length;
      if (!doomed) {
        change();
        return list();
      }
      const name = keepName(hours);
      app.dialog(
        "<h2>保留時間改成 " +
          name +
          "？</h2><p>這台裝置上另外 " +
          doomed +
          " 份已經超過 " +
          name +
          '沒有使用，改了會馬上刪除，找不回來。</p><button id="shorten" class="danger">改成 ' +
          name +
          "，刪除 " +
          doomed +
          ' 份</button><button id="keepLonger">不要改</button>',
        { deletes: true },
      );
      $("shorten").onclick = () => {
        change();
        manage();
      };
      $("keepLonger").onclick = manage;
    };
    list();
  }
  // Runs only on a second press. One that follows at once is a double tap. The focus
  // leaves the button, or a pedal would press it again. Tab still brings it back.
  function twice(button, sure, run) {
    const label = button.textContent;
    let since = null;
    button.onclick = () => {
      if (since === null) {
        for (const b of $("modal").querySelectorAll("[data-sure]")) b.undo();
        since = performance.now();
        button.dataset.sure = "";
        button.textContent = sure;
        $("close")?.focus({ preventScroll: true });
      } else if (performance.now() - since > DOUBLE) run();
    };
    button.undo = () => {
      since = null;
      delete button.dataset.sure;
      button.textContent = label;
    };
  }
  function clearDialog() {
    if (!app.idle()) return;
    const others = store ? store.list().filter((a) => a.id !== id).length : 0;
    app.dialog(
      '<h2>清除紀錄</h2><p>清掉的紀錄、草稿和修改紀錄都找不回來。要留著請先匯出完整版。</p><button id="erase" class="danger">清空這一份</button>' +
        (store
          ? '<button id="eraseAll" class="danger">全部清除' +
            (others ? "，含另外 " + others + " 份" : "") +
            '</button><p class="auditNote">「全部清除」會清掉這台裝置上的每一份，其他開著的分頁也會清空，正在錄音的分頁除外。按鍵、提示音等設定和離線語音模型會留著。</p>'
          : ""),
      { deletes: true },
    );
    // Nothing brings a cleared record back, so one press is not enough.
    twice($("erase"), "再按一次，清空這一份", blank);
    if (store)
      twice($("eraseAll"), "再按一次，全部清除", () => {
        store.clear();
        blank();
      });
  }

  function historyDialog() {
    app.dialog(
      '<h2>修改紀錄</h2><p>程式沒有帳號，只知道在這台裝置上什麼時候改了哪裡，不知道是誰改的。完整版匯出會帶著這份紀錄。</p><div class="examFields"><label>牙位<select id="onlyTooth"><option value="">全部</option></select></label><label class="tick"><input type="checkbox" id="onlyFixes"/>只看改掉原有數值的</label></div><div id="log"></div>',
    );
    const teeth = new Set(
      history.flatMap((e) => e.changes.map((c) => c.tooth)).filter(Boolean),
    );
    for (const n of [...teeth].sort((a, b) => a - b))
      $("onlyTooth").add(new Option(n + " 號牙", n));
    const list = () => {
      const n = +$("onlyTooth").value,
        fixes = $("onlyFixes").checked,
        items = history
          .map((e) => ({
            e,
            changes: e.changes.filter(
              (c) => (!n || c.tooth === n) && (!fixes || isCorrection(c)),
            ),
          }))
          .filter(
            ({ e, changes }) => changes.length || (!n && !fixes && e.sites),
          )
          .reverse();
      $("log").replaceChildren(
        ...items.map(({ e, changes }) => {
          const box = document.createElement("details"),
            head = document.createElement("summary"),
            fixed = changes.filter(isCorrection).length,
            added = changes.length - fixed;
          head.textContent =
            when(e.at) +
            "　" +
            wayText(e) +
            "　" +
            [
              e.sites !== undefined && "帶入 " + e.sites + " 點",
              added && "新增 " + added + " 處",
              fixed && "改 " + fixed + " 處",
            ]
              .filter(Boolean)
              .join("、");
          box.append(head);
          // Lines are only made once someone looks, for there can be thousands.
          const fill = () => {
            if (box.childElementCount > 1) return;
            const lines = document.createElement("ul");
            lines.append(
              ...changes.map((c) =>
                Object.assign(document.createElement("li"), {
                  textContent: describe(c),
                  className: isCorrection(c) ? "fixed" : "",
                }),
              ),
            );
            box.append(lines);
          };
          box.ontoggle = fill;
          if (changes.length && changes.length <= 6) {
            box.open = true;
            fill();
          }
          return box;
        }),
      );
      if (!items.length)
        $("log").textContent = history.length
          ? "沒有符合的修改。"
          : "還沒有修改。";
      if (dropped)
        $("log").append(
          Object.assign(document.createElement("p"), {
            textContent: "更早的 " + dropped + " 處已經刪掉，因為紀錄太長。",
          }),
        );
    };
    $("onlyTooth").onchange = $("onlyFixes").onchange = list;
    list();
  }

  function compareDialog() {
    const now = app.read(),
      others = store ? store.list().filter((a) => a.id !== id) : [],
      picked = [null, null];
    let flipped = null;
    const options =
      '<option value="">請選擇</option><option value="file">選檔案</option>' +
      (now.all.every(isBlank) ? "" : '<option value="now">目前這份</option>') +
      others
        .map(({ id: other, record }) => [other, summary(record)])
        .filter(([, about]) => about)
        .map(
          ([other, about]) =>
            '<option value="' + other + '">裝置上：' + about + "</option>",
        )
        .join("");
    app.dialog(
      "<h2>前後比較</h2><p>選兩次檢查。程式不知道是不是同一位病人，請自己核對。</p>" +
        [0, 1]
          .map(
            (i) =>
              '<div class="pick"><label>第 ' +
              (i + 1) +
              ' 份<select data-source="' +
              i +
              '">' +
              options +
              '</select></label><input type="file" data-file="' +
              i +
              '" accept=".json,application/json" aria-label="第 ' +
              (i + 1) +
              ' 份的檔案"/><small data-note="' +
              i +
              '" role="status"></small></div>',
          )
          .join("") +
        '<div id="result"></div>',
    );
    const box = $("modal"),
      at = (kind, i) => box.querySelector("[data-" + kind + '="' + i + '"]');
    const show = () => {
      if (!picked[0] || !picked[1]) return $("result").replaceChildren();
      const first = firstOf(picked[0].exam, picked[1].exam),
        [a, b] = (flipped ?? first === 1) ? [picked[1], picked[0]] : picked,
        notes = [
          first === null &&
            "看不出哪一次在前，請確認順序，不對就按「前後對調」。",
          first !== null &&
            flipped !== null &&
            flipped !== (first === 1) &&
            "現在的順序和檢查日期或術前術後相反。",
          a.exam.stage === "after" &&
            b.exam.stage === "before" &&
            "前一次是術後、後一次是術前，請核對有沒有選錯。",
          JSON.stringify(rows(a.all)) === JSON.stringify(rows(b.all)) &&
            "兩份的內容一樣，可能選到同一份。",
        ].filter(Boolean);
      $("result").innerHTML =
        notes.map((n) => '<p class="warn">' + n + "</p>").join("") +
        compareHtml(compare(a.all, b.all), [a.exam, b.exam]) +
        '<button id="flip">前後對調</button>';
      $("flip").onclick = () => {
        flipped = !(flipped ?? first === 1);
        show();
      };
    };
    const choose = (i) => {
      const source = at("source", i).value,
        file = at("file", i);
      flipped = null;
      picked[i] = null;
      file.hidden = source !== "file";
      at("note", i).textContent = "";
      if (!source) return show();
      if (source === "now") picked[i] = { all: now.all, exam };
      else if (source !== "file") {
        const record = store.get(source);
        picked[i] = record && tryRestore(record);
      } else if (file.files[0]) return load(i, file.files[0]);
      show();
    };
    const load = async (i, file) => {
      try {
        const opened = await readFile(file);
        if (at("file", i)?.files[0] !== file) return;
        picked[i] = opened;
        at("note", i).textContent =
          (opened.exam.date ?? "沒有檢查日期") +
          "，" +
          stageText(opened.exam.stage);
      } catch (e) {
        if (at("note", i)) at("note", i).textContent = e.message;
      }
      if ($("result")) show();
    };
    for (const i of [0, 1])
      at("source", i).onchange = at("file", i).onchange = () => choose(i);
    if (!now.all.every(isBlank)) at("source", 1).value = "now";
    // The other one is never chosen here. On a shared device the latest record is
    // most likely another patient's.
    choose(0);
    choose(1);
  }

  return {
    start,
    sync,
    write,
    manage,
    clearDialog,
    historyDialog,
    compareDialog,
    examHtml,
    wireExam,
    // Where the coming change comes from. A draft can have several sources.
    from: (way) => origin.add(way),
    // A key wrote the draft, so nobody may have read it.
    guardKey,
    isAsking: () => asking && $("modal").open,
    // The record was last worked on at that time, although the page was busy since.
    lastUsed(at) {
      write();
      usedAt = at;
    },
    byKey: () => (written = "key"),
    // Closing the page now would lose something.
    atRisk: ({ busy, text }) => busy || ((!store || failed) && !!text.trim()),
    file: () => fullFile(app.read().all, { exam, history, dropped }),
    fileName: () => fileName(exam),
    // Take over a file that readFile() opened, arranged for this device's route.
    take({ all, exam, history, dropped }) {
      const list = [...(history ?? [])];
      list.push({
        at: new Date().toISOString(),
        by: ["import"],
        sites: overview(all).done,
        changes: [],
      });
      adopt({
        all,
        q:
          all.length === 1
            ? Math.floor((cursor(all[0])?.t.tooth ?? 11) / 10)
            : (all.find((s) => cursor(s))?.q ?? 1),
        exam,
        // A file without a date stays without one, for today would be a guess.
        dated: true,
        history: list,
        dropped,
      });
    },
  };
}
