import { chromium } from "playwright-core";
import { tools } from "./screen.mjs";
import assert from "node:assert/strict";
const b = await chromium.launch({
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
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on("pageerror", console.log);
  p.on("console", (m) => console.log(m.text().slice(0, 145)));
  await p.goto("http://localhost:3000/");
  await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  for (let offline of [false, true]) {
    if (offline) {
      await p.context().setOffline(true);
      await p.reload();
    }
    await tools(p);
    if (!offline) await p.selectOption("#asr", "local");
    else assert.equal(await p.inputValue("#asr"), "local");
    await p.click("#mic");
    await p.waitForFunction(
      () => !document.querySelector("#mic").disabled,
      null,
      { timeout: 130000 },
    );
    console.log("ready?", offline, await p.innerText("#speak"));
    assert.match(await p.innerText("#speak"), /就緒/);
  }
  await p.click("#mic");
  await p.waitForSelector("#faces button", { timeout: 20000 });
  console.log("During capture", await p.innerText("#faces"));
  await p.waitForTimeout(2700);
  console.log(await p.innerText("#speak"));
  await p.click("#mic");
  await p.waitForFunction(() => !document.querySelector("#mic").disabled);
  console.log(await p.innerText("#speak"), await p.inputValue("#words"));
  await p.waitForSelector("#replays audio");
  assert.ok((await p.inputValue("#words")).length > 0);
} finally {
  await b.close();
}
