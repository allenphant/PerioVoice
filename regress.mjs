import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
let b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (let width of [1380, 390]) {
    let p = await b.newPage({
      viewport: { width, height: 900 },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    p.on("pageerror", (e) => console.log(e));
    await p.goto("http://localhost:3000");
    await p.click("#quadrants button:last-child");
    await screen(p, "show");
    await tools(p);
    await p.click("#sample");
    await screen(p, "show");
    let h = await p.locator("#stage").boundingBox();
    await p.evaluate(() => {
      for (let i = 0; i < 12; i++)
        document.querySelector("#quadrants button").click();
    });
    await p.waitForTimeout(400);
    let next = await p.locator("#stage").boundingBox();
    console.log(
      width,
      h.height,
      next.height,
      await p.locator("#preview .warn").count(),
    );
    if (process.argv.includes("before")) continue;
    assert.equal(h.height, next.height);
    assert.equal(await p.locator("#preview .warn").count(), 1);
    assert.equal(await p.locator(".chosen").innerText(), "右下 Q4");
    await screen(p, "read");
    await p.click("#preview .solid");
    await screen(p, "show");
    await p.click("#wire");
    await p.waitForTimeout(400);
    await p.screenshot({ path: "/tmp/new" + width + ".png" });
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await p.close();
  }
} finally {
  await b.close();
}
