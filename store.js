// Records on this device, one entry for each, so that closing a tab loses nothing.
// They are not encrypted, and every page of this site can read them. That is why
// they do not stay for long.
const prefix = "perio.record.",
  keepKey = "perio.keep",
  HOUR = 3600000;
// How many hours a record stays after it was last used. The first number is what
// a device starts with. Change it here, or on screen for one device.
export const KEEP = 12;
// After this many minutes without use, the next press first asks whether it is
// still the same patient. Proposed by an AI in the role of a dentist.
export const PAUSE = 30;
export const keeps = [
  [1, "1 小時"],
  [4, "4 小時"],
  [12, "12 小時"],
  [72, "3 天"],
  [168, "7 天"],
];
export const keepName = (hours) => keeps.find(([h]) => h === hours)[1];

// area is a Storage, such as localStorage. clock gives the time in milliseconds.
export function recordStore(area, clock = Date.now) {
  const drop = (id) => area.removeItem(prefix + id);
  const api = {
    hours() {
      const saved = Number(area.getItem(keepKey));
      return keeps.some(([h]) => h === saved) ? saved : KEEP;
    },
    setHours: (hours) => area.setItem(keepKey, String(hours)),
    isExpired: (at) => clock() - at > api.hours() * HOUR,
    get(id) {
      let record;
      try {
        record = JSON.parse(area.getItem(prefix + id));
      } catch {}
      // Without a time it could never expire.
      if (!Number.isFinite(record?.at)) return (drop(id), null);
      // A clock that was set back must not make a record stay longer.
      record.at = Math.min(record.at, clock());
      return api.isExpired(record.at) ? (drop(id), null) : record;
    },
    // Throws when the browser has no room or refuses to store.
    put(id, record) {
      const at = clock();
      area.setItem(prefix + id, JSON.stringify({ ...record, at }));
      return at;
    },
    drop,
    // Every record still in time, the last used first. Expired ones are removed.
    list() {
      const ids = Array.from({ length: area.length }, (_, i) => area.key(i))
        .filter((k) => k?.startsWith(prefix))
        .map((k) => k.slice(prefix.length));
      return ids
        .map((id) => ({ id, record: api.get(id) }))
        .filter((a) => a.record)
        .sort((a, b) => b.record.at - a.record.at);
    },
    // Records that a shorter time would remove at once.
    expiredBy: (hours) =>
      api.list().filter(({ record }) => clock() - record.at > hours * HOUR),
    clear: () => api.list().forEach(({ id }) => drop(id)),
    // The other tab that removed a record tells this one with a storage event.
    wasRemoved: (event, id) =>
      event.storageArea === area &&
      (event.key === null ||
        (event.key === prefix + id && event.newValue === null)),
  };
  return api;
}
