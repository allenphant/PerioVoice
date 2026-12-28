import { chromium } from "playwright-core";
import { tools } from "./screen.mjs";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1360, height: 1000 } });
p.on("pageerror", console.log);
p.setDefaultTimeout(30000);
await p.goto("http://localhost:3000");
await p.waitForTimeout(900);
await p.screenshot({ path: "/tmp/page.png" });
for (let i = 0; i < 5; i++) {
  await tools(p);
  await p.click("#sample");
  console.log((await p.innerText("#preview")).slice(0, 70));
  await p.click("#preview .solid");
}
await p.click("#export");
let d = p.waitForEvent("download");
await p.click("#full");
await (await d).saveAs("/tmp/result.json");
await p.click("#export");
let std = p.waitForEvent("download");
await p.click("#std");
await (await std).saveAs("/tmp/std.json");
await b.close();
