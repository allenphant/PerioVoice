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
    await s.screenshot({ path: "/workspace/case" + width + ".png" });
  }
  const results = [];
  for (let i = 0; i < 6; i++) {
    await s.selectOption("#clip", { index: i });
    await s.click("#testClip");
    await s.waitForSelector("#testClip:enabled", { timeout: 220000 });
    const row = await s.evaluate(() => ({
      clip: document.querySelector("#clip").selectedOptions[0].textContent,
      score: document.querySelector("#score").textContent,
      expected: document.querySelector("#truth").textContent.slice(3),
      actual: document.querySelector("#heardClip").textContent.slice(3),
    }));
    console.log(row.clip, row.score);
    assert.match(row.score, /編輯距離/);
    results.push(row);
  }
  fs.writeFileSync(
    "bench/browser-results.json",
    JSON.stringify(results, null, 2),
  );
} finally {
  await b.close();
}
