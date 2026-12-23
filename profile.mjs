import { chromium } from "playwright-core";
let b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  let p = await b.newPage({ viewport: { width: 1200, height: 920 } });
  p.on("pageerror", console.log);
  await p.goto("http://localhost:3000");
  let frames = [];
  for (let n of [13, 14, 16, 46]) {
    if (n === 46) await p.click("#quadrants button:last-child");
    await p.locator(".number").getByText(String(n), { exact: true }).count();
    await p
      .locator(".number")
      .filter({ hasText: String(n) })
      .first()
      .evaluate((b) => b.click());
    frames.push((await p.locator(".profile").screenshot()).toString("base64"));
    await p.click("#close");
  }
  let page = await b.newPage({ viewport: { width: 1280, height: 288 } });
  await page.setContent(
    "<style>*{margin:0}body{background:white;display:flex;gap:8px;padding:8px}img{width:310px;height:auto;align-self:flex-start}</style>" +
      frames.map((f) => '<img src="data:image/png;base64,' + f + '">').join(""),
  );
  await page.locator("body").screenshot({ path: "/workspace/Roots.png" });
} finally {
  await b.close();
}
