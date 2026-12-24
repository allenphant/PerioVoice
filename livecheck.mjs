import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
let b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
  ],
});
try {
  for (let width of [390, 360]) {
    const p = await b.newPage({
      viewport: { width, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    p.on("pageerror", console.log);
    await p.addInitScript(() => {
      window.SpeechRecognition = class {
        start() {
          window.sr = this;
        }
        stop() {
          this.onend();
        }
        emit(v) {
          this.onresult({
            results: [Object.assign([{ transcript: v }], { isFinal: false })],
          });
        }
      };
    });
    await p.goto("http://localhost:3000");
    await p.click("#mic");
    await p.waitForTimeout(600);
    for (const [v, n] of [
      ["343456", "12"],
      ["3434563", "12"],
      ["343456343434", "13"],
    ]) {
      await p.evaluate((v) => window.sr.emit(v), v);
      assert.equal(await p.innerText("#target strong"), n);
      assert.equal(await p.innerText('[data-edit="11,0,2,0"]'), "5");
    }
    const bounds = await p.locator("#mic").boundingBox();
    assert.ok(bounds.y >= 0 && bounds.y + bounds.height < 844);
    assert.ok((await p.locator("#target").boundingBox()).y >= 0);
    await p.screenshot({ path: "/workspace/live" + width + ".png" });
    await p.click("#mic");
    await p.waitForSelector("#replays audio");
    await p.click("#faces button:first-child");
    await p.waitForSelector("#clip audio");
    await p.click("#redo");
    await p.evaluate(() => window.sr.emit("334455"));
    await p.click("#redo");
    await p.click("#replace");
    assert.equal(await p.inputValue("#words"), "334455343434");
    await p.click("#preview .solid");
    assert.equal(await p.innerText("#target strong"), "13");
    await tools(p);
    await p.fill("#words", "334455");
    await p.click("#preview button:last-child");
    assert.equal(await p.innerText("#target strong"), "13");
    await screen(p, "show");
    await p.click("[data-view=layers]");
    await p.uncheck("#roots");
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    console.log("ok", width);
    await p.close();
  }
} finally {
  await b.close();
}
