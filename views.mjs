import { chromium } from "playwright-core";
import { screen, tools } from "./screen.mjs";
let b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1080, height: 940 } });
  p.on("pageerror", console.log);
  p.setDefaultTimeout(10000);
  await p.goto("http://localhost:3000/");
  await tools(p);
  await p.fill(
    "#words",
    "一四、一八缺牙 三四三四五六出血 四五三三三四 二三四五六七出血 三四三四三四 六七四五三四 一六根叉一",
  );
  await p.click("#preview .solid");
  await screen(p, "show");
  let frames = [];
  for (let v of ["wire", "radio", "layers"]) {
    await p.click('[data-view="' + v + '"]');
    await p.waitForTimeout(550);
    frames.push((await p.locator(".left").screenshot()).toString("base64"));
  }
  let page = await b.newPage({ viewport: { width: 1540, height: 604 } });
  await page.setContent(
    "<style>*{margin:0}body{background:#edf4f7;display:flex;gap:12px;padding:14px}img{width:496px;height:auto;align-self:flex-start;border-radius:14px}</style>" +
      frames.map((f) => '<img src="data:image/png;base64,' + f + '">').join(""),
  );
  await page.locator("body").screenshot({ path: "/workspace/Views.png" });
} finally {
  await b.close();
}
