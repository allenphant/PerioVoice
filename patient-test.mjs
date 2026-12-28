import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
let b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1360, 390]) {
    const p = await b.newPage({
      viewport: { width, height: 950 },
      hasTouch: width < 500,
      isMobile: width < 500,
    });
    p.setDefaultTimeout(14000);
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e);
      console.log(e);
    });
    await p.goto("http://localhost:3000/patient.html");
    await p.waitForSelector("#patient[open]");
    await p.waitForTimeout(550);
    for (let k of ["natural", "cut"]) {
      await p.click("#" + k);
      await p.waitForTimeout(350);
      await p
        .locator("#patient")
        .screenshot({ path: "/workspace/" + k + width + ".png" });
    }
    await p.click("#playProbe");
    assert.equal(
      await p.locator("#probeMove").evaluate((x) => x.getAnimations().length),
      1,
    );
    await p.click("#returnChart");
    assert.match(await p.innerText("#progress"), /0 \/ 192/);
    assert.ok(await p.isHidden("#present"));
    await tools(p);
    await p.fill("#words", "三四 三四 五六出血");
    assert.ok(await p.isHidden("#present"));
    await p.click("#preview .solid");
    await screen(p, "show");
    await p.click("#present");
    assert.equal(await p.locator("#pTooth option").count(), 1);
    assert.match(await p.innerText("#pReading"), /11 號牙 · 外側遠心/);
    await p.click('[data-pick="00"]');
    assert.match(await p.innerText("#pReading"), /近心/);
    await p.click("#returnChart");
    assert.equal(await p.innerText("#target strong"), "12");
    await tools(p);
    await p.fill("#words", "232323");
    assert.ok(await p.isHidden("#present"));
    assert.deepEqual(errors, []);
    console.log("ok", width);
    await p.close();
  }
} finally {
  await b.close();
}
