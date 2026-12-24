import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  p.on("pageerror", (e) => console.log("ERROR", e));
  p.setDefaultTimeout(15000);
  await p.goto("http://localhost:3000/");
  await p.waitForSelector('[data-view="pano"][aria-pressed="true"]');
  await p.fill("#words", "三四");
  const [s] = await Promise.all([
    p.waitForEvent("popup"),
    p.click("#testLink"),
  ]);
  s.on("pageerror", console.log);
  await s.waitForSelector("#clip");
  assert.match(await s.innerText("#progress"), /168 \/ 168/);
  assert.equal(await p.inputValue("#words"), "三四");
  for (const width of [360, 390, 1300]) {
    await s.setViewportSize({ width, height: 870 });
    assert.equal(
      await s.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await s
      .locator(".left")
      .screenshot({ path: "/workspace/clinical" + width + ".png" });
    await s.screenshot({ path: "/workspace/case" + width + ".png" });
  }
  await s.waitForFunction(() => document.querySelector("#player").duration > 0);
  await s.click("#present");
  await s.waitForSelector("#patient[open]");
  await s.click("#returnChart");
  await s.click("#export");
  const [download] = await Promise.all([
    s.waitForEvent("download"),
    s.click("#full"),
  ]);
  const data = JSON.parse(fs.readFileSync(await download.path())).teeth;
  assert.equal(data.length, 32);
  assert.equal(data.find((t) => t.tooth === 16).furcation, 1);
  assert.equal(data.find((t) => t.tooth === 17).mobility, 2);
  assert.equal(data.filter((t) => t.is_missing).length, 4);
  await download.saveAs("/workspace/PerioVoice-sample.json");
  console.log("case OK");
} finally {
  await b.close();
}
