import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1280, 390, 360]) {
    const p = await b.newPage({
      viewport: { width, height: 950 },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    const errs = [];
    p.on("pageerror", (e) => {
      errs.push(e.message);
      console.log(e);
    });
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 160));
    });
    if (width === 360)
      await p.addInitScript(() => {
        let get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (t, ...a) {
          return t === "webgl2" ? null : get.call(this, t, ...a);
        };
      });
    p.setDefaultTimeout(18000);
    await p.goto(
      "http://localhost:3000/" +
        (width === 1280 ? "dots" : width === 390 ? "pano" : "radio") +
        ".html",
    );
    const tab = (v) => p.locator('[data-view="' + v + '"]');
    assert.equal(
      await tab(
        width === 1280 ? "dots" : width === 390 ? "pano" : "radio",
      ).getAttribute("aria-pressed"),
      "true",
    );
    const click = async (v) => {
      if (width < 500) await tab(v).tap();
      else await tab(v).click();
    };
    await click("pano");
    assert.equal(await p.locator(".panTooth").count(), 32);
    await p.locator('.panTooth[data-fdi="46"]').click();
    await p.click("#close");
    await p.click("#quadrants button:first-child");
    await tools(p);
    await p.fill(
      "#words",
      "一四、一八缺牙 三四三四五六出血 四五三三三四 二三四五六七出血 三四三四三四 六七四五三四",
    );
    await screen(p, "show");
    assert.equal(await p.locator(".zoomTooth").getAttribute("data-fdi"), "16");
    assert.equal(await p.locator(".panTooth .absent").count(), 2);
    assert.equal(await p.innerText("#target strong"), "17");
    for (let v of ["pano", "wire", "radio", "dots"]) {
      await click(v);
      await p.waitForTimeout(250);
      assert.equal(await tab(v).getAttribute("aria-pressed"), "true");
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      if (v !== "wire")
        await p
          .locator(".left")
          .screenshot({ path: "/workspace/" + v + width + ".png" });
    }
    await click("radio");
    await screen(p, "read");
    await p.click("#preview .solid");
    await screen(p, "show");
    await click("pano");
    await p.click("#quadrants button:last-child");
    await tools(p);
    await p.fill("#words", "42、43、44、45、46、47、48缺牙 342345繞回 657889");
    await screen(p, "show");
    assert.equal(await p.locator(".zoomTooth").getAttribute("data-fdi"), "41");
    assert.match(
      await p.locator(".siteRow").last().innerText(),
      /6 \/ 5.*7 \/ 8.*8 \/ 9/s,
    );
    assert.deepEqual(errs, []);
    console.log("ok", width);
    await p.close();
  }
} finally {
  await b.close();
}
