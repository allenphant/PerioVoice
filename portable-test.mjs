import { chromium } from "playwright-core";
import { tools } from "./screen.mjs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
    "--use-file-for-fake-audio-capture=" +
      process.cwd() +
      "/bench/neural/repeat.wav",
  ],
});
try {
  const origin = "http://127.0.0.1:37641";
  const ctx = await browser.newContext({
    serviceWorkers: "block",
    viewport: { width: 1380, height: 920 },
  });
  const unexpected = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (
      url.origin === origin ||
      url.protocol === "data:" ||
      url.protocol === "blob:"
    )
      return route.continue();
    unexpected.push(url.origin);
    return route.abort();
  });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => unexpected.push(e.message));
  await p.goto(origin);
  await tools(p);
  assert.equal(await p.inputValue("#asr"), "local");
  assert.ok(await p.locator("#asr option").first().isDisabled());
  await p.click("#mic");
  await p.waitForFunction(
    () => document.querySelector("#speak").textContent.includes("就緒"),
    null,
    { timeout: 120000 },
  );
  await p.click("#mic");
  await p.waitForSelector("#faces button", { timeout: 40000 });
  await p.waitForTimeout(1500);
  await p.click("#mic");
  await p.waitForSelector("#replays audio");
  assert.match(await p.inputValue("#words"), /三四/);
  console.log("Vosk", await p.inputValue("#words"));
  await p.click("#preview button:last-child");
  await p.goto(origin + "/sample.html");
  await p.waitForSelector("#testClip");
  await p.click("#testClip");
  await p.waitForSelector("#testClip:enabled", { timeout: 90000 });
  assert.match(await p.innerText("#score"), /編輯距離 0$/);
  console.log("Piper", await p.innerText("#score"));
  assert.deepEqual(unexpected, []);
  console.log("PASS no external requests");
} finally {
  await browser.close();
}
