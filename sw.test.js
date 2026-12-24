import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const files = ["", "index.html", "assets/app.js"];
const code = fs
  .readFileSync("sw.template", "utf8")
  .replace("CACHE_ID", "test")
  .replace("ASSETS", JSON.stringify(files));

// Run the worker against an in-memory cache and a network that can go down.
function worker(base) {
  const origin = "https://example.test",
    stores = new Map(),
    on = {},
    net = { up: true, seen: [] };
  const path = (x) => new URL(x.url || x, origin + base + "sw.js").pathname;
  const fetch = async (request) => {
    if (!net.up) throw Error("offline");
    net.seen.push(path(request));
    return new Response("net " + path(request));
  };
  const caches = {
    keys: async () => [...stores.keys()],
    delete: async (key) => stores.delete(key),
    open: async (key) => {
      if (!stores.has(key)) stores.set(key, new Map());
      const store = stores.get(key);
      return {
        addAll: async (list) => {
          for (const x of list) store.set(path(x), await fetch(x));
        },
        match: async (x) => store.get(path(x))?.clone(),
        put: async (x, response) => void store.set(path(x), response),
      };
    },
  };
  const self = {
    location: new URL(origin + base + "sw.js"),
    addEventListener: (type, fn) => (on[type] = fn),
    skipWaiting() {},
    clients: { claim() {} },
  };
  vm.runInNewContext(code, {
    self,
    location: self.location,
    caches,
    fetch,
    URL,
  });
  return {
    net,
    stores,
    async life(type) {
      let work;
      on[type]({ waitUntil: (p) => (work = p) });
      await work;
    },
    get(url, mode = "no-cors") {
      let reply;
      on.fetch({
        request: { url: new URL(url, origin).href, method: "GET", mode },
        respondWith: (p) => (reply = p),
      });
      return reply;
    },
  };
}

for (const base of ["/", "/PerioVoice/"])
  test("service worker reloads offline from " + base, async () => {
    const w = worker(base);
    w.stores.set("perio-old", new Map());
    w.stores.set("another-app", new Map());
    await w.life("install");
    await w.life("activate");
    assert.deepEqual(
      w.net.seen,
      files.map((f) => base + f),
    );
    // Other projects of the same account share this origin and its caches.
    assert.deepEqual([...w.stores.keys()].sort(), [
      "another-app",
      "perio-test",
    ]);
    const pack = base + "local/cn022.tar.gz";
    await w.get(pack);
    w.net.up = false;
    for (const [url, mode] of [
      [base, "navigate"],
      [base + "assets/app.js"],
      [pack],
    ])
      assert.equal(await (await w.get(url, mode)).text(), "net " + url);
    assert.equal(w.get("/other-project/index.html", "navigate"), undefined);
  });
