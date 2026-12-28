import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  p.setDefaultTimeout(24000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e.message);
  });
  await p.goto("http://localhost:3000/");
  await p.waitForSelector("#modes");
  await p.screenshot({ path: "/workspace/entry-mobile.png" });
  const click = (id) => p.click("#" + id);
  const cmd = async (raw) => {
    await tools(p);
    await p.fill("#words", raw);
    await click("preview .solid");
  };
  await tools(p);
  await p.fill("#words", "20/21");
  assert.equal(await p.locator("#preview .solid").count(), 0);
  await cmd("14、18缺牙 三四出血 10/11 45");
  await tools(p);
  await p.fill("#words", "34");
  // A pending draft hides the quadrants on phones and blocks the table.
  await screen(p, "check");
  await p.click("#grid [data-edit]");
  assert.equal(await p.locator("#pending").count(), 1);
  assert.match(await p.innerText(".chosen"), /Q1/);
  await screen(p, "read");
  await click("preview button:last-child");
  await p.reload();
  await click("resume");
  assert.equal(await p.innerText("#target strong"), "12");
  assert.equal(await p.inputValue("#words"), "");
  await p.fill("#words", "56");
  await p.waitForTimeout(700);
  await p.reload();
  await click("resume");
  assert.equal(await p.inputValue("#words"), "56");
  await click("preview button:last-child");
  await cmd("34 ".repeat(15) + " 繞回");
  await p.reload();
  await click("resume");
  assert.match(await p.innerText("#target"), /17.*內側.*遠心/s);
  await cmd("45 ".repeat(18) + "16根叉一 17動搖度二");
  for (let q = 2; q <= 4; q++) {
    await p.click("#quadrants button:nth-child(" + q + ")");
    await cmd(q + "8缺牙 " + "23 ".repeat(21) + "繞回 " + "34 ".repeat(21));
  }
  assert.match(await p.innerText("#progress"), /162 \/ 162/);
  const get = async (id) => {
    await click("export");
    await p
      .locator("#modal")
      .screenshot({ path: "/workspace/audit-mobile.png" });
    const [d] = await Promise.all([p.waitForEvent("download"), click(id)]);
    return JSON.parse(fs.readFileSync(await d.path()));
  };
  const full = await get("full"),
    data = full.teeth;
  assert.equal(full.version, 2);
  assert.ok(full.exam.date);
  assert.equal(data[0].measurements.buccal[1].al, 11);
  assert.equal(data[0].measurements.buccal[0].bop, true);
  assert.equal(data[5].furcation, 1);
  assert.equal(data[6].mobility, 2);
  assert.equal(data.length, 32);
  assert.equal((await get("std"))[0].measurements.buccal[0].bop, undefined);
  await screen(p, "check");
  await click("manage");
  await click("resetChart");
  await click("erase");
  // One press only asks. A second one right behind it is taken for a double tap.
  await p.waitForTimeout(450);
  await click("erase");
  await p.reload();
  assert.equal(await p.locator("#resume").count(), 0);
  await cmd("34");
  await screen(p, "check");
  await click("manage");
  await click("importFile");
  const upload = (a) =>
    p.setInputFiles("#recordFile", {
      name: "input.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(a)),
    });
  await upload(data.slice(1));
  await p.waitForSelector("#loadError:not(:empty)");
  assert.match(await p.innerText("#progress"), /1 \/ 192/);
  await upload(full);
  await click("acceptFile");
  assert.deepEqual((await get("full")).teeth, data);
  await screen(p, "show");
  await click("present");
  await click("cut");
  await click("playProbe");
  await click("returnChart");
  assert.deepEqual(errors, []);
  console.log(
    "PASS 162 sites • reload • wrap • guard • clear • import/export • patient",
  );
} finally {
  await browser.close();
}
