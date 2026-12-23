import fs from "node:fs";
let html = fs.readFileSync("dist/index.html", "utf8");
html = html
  .replace(
    /<script [^>]*src="\/(.*?)"><\/script>/,
    (_, path) =>
      '<script type="module">' +
      fs
        .readFileSync("dist/" + path, "utf8")
        .replaceAll("</script", "<\\/script") +
      "</script>",
  )
  .replace(
    /<link rel="stylesheet" [^>]*href="\/(.*?)">/,
    (_, path) =>
      "<style>" + fs.readFileSync("dist/" + path, "utf8") + "</style>",
  );
fs.writeFileSync("../PerioVoice.html", html);
const aliases = ["radio", "dots", "pano", "sample", "patient"].map(
  (k) => "/" + k + ".html",
);
for (const url of aliases) fs.copyFileSync("dist/index.html", "dist" + url);
const files = fs.readdirSync("dist/assets").map((f) => "/assets/" + f);
fs.writeFileSync(
  "dist/sw.js",
  fs
    .readFileSync("sw.template", "utf8")
    .replace("CACHE_ID", files.join("-"))
    .replace(
      "ASSETS",
      JSON.stringify(["/", "/index.html", ...aliases, ...files]),
    ),
);

// Keep the former preview link usable.
fs.writeFileSync(
  "dist/tissue.html",
  '<meta http-equiv="refresh" content="0;url=./radio.html#layers">',
);
fs.mkdirSync("dist/clips", { recursive: true });
for (const key of ["basic", "neural"])
  for (const clip of ["repeat", "fast", "quadrant"]) {
    fs.copyFileSync(
      "bench/" + (key === "basic" ? "" : "neural/") + clip + ".wav",
      "dist/clips/" + key + "-" + clip + ".wav",
    );
  }
