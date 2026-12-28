import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
import assert from "node:assert/strict";
let b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://localhost:3000/pano.html");
  await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await tools(p);
  await p.tap("#simulate");
  await p.waitForFunction(
    () => document.querySelector("#target strong").textContent === "12",
  );
  await p.waitForFunction(
    () => document.querySelector("#target strong").textContent === "13",
  );
  await p.waitForSelector("#preview .solid:enabled");
  assert.equal(await p.locator("#target strong").innerText(), "14");
  await p.click("#preview .solid");
  await screen(p, "show");
  await p.tap('[data-view="radio"]');
  await p.waitForSelector("#scene canvas:visible");
  await p.tap(".number.active");
  assert.equal(
    await p.locator("#modal .profile b").innerText(),
    "14 · 牙根示意",
  );
  await p.click("#close");
  await p.context().setOffline(true);
  for (let v of ["radio", "dots", "pano"]) {
    await p.goto("http://localhost:3000/" + v + ".html");
    await p.waitForSelector('[data-view="' + v + '"][aria-pressed="true"]');
    console.log("offline", v);
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
