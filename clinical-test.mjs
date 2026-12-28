import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(15000);
  await p.goto("http://localhost:3000/");
  await tools(p);
  await p.fill(
    "#words",
    "12、14、15、16、17、18缺牙 233445出血 567889 繞回 7898 10/11 456778",
  );
  const row = async (n, i) =>
    p
      .locator('[data-tooth="' + n + '"] .cValues')
      .nth(i)
      .locator("i")
      .allTextContents();
  await screen(p, "check");
  assert.deepEqual(await row(11, 1), ["4", "6", "7"]);
  assert.equal(await p.locator(".cRow svg circle").count(), 6);
  assert.equal(
    (await p.locator(".cRow path").last().getAttribute("d")).split("M").length,
    3,
  );
  await screen(p, "check");
  await p.click(".cSides button:first-child");
  assert.deepEqual(await row(11, 1), ["4", "3", "2"]);
  assert.deepEqual(await row(11, 0), ["●", "○", "○"]);
  await p.selectOption(".cLegend select:last-of-type >> nth=1", "8");
  assert.equal(await p.innerText("#range3"), "≥8");
  await tools(p);
  await p.click("#preview .solid");
  await p.click("#quadrants button:nth-child(2)");
  await p.fill(
    "#words",
    "22、23、24、25、26、27、28缺牙 233445 繞回 6789 10/11",
  );
  await screen(p, "check");
  assert.deepEqual(await row(21, 1), ["10", "8", "6"]);
  const delta = await p.evaluate(() =>
    [...document.querySelectorAll(".cRow circle")].map((e, i) => {
      const box = document
        .querySelectorAll(".cActive .cValues:last-child i")
        [i].getBoundingClientRect();
      const dot = e.getBoundingClientRect();
      return Math.abs(box.left + box.width / 2 - dot.left - dot.width / 2);
    }),
  );
  assert.ok(
    delta.every((x) => x < 1.5),
    delta.join(","),
  );
  assert.deepEqual(errors, []);
  console.log("clinical OK", delta);
} finally {
  await b.close();
}
