// Copy the finished build to docs/, the folder GitHub Pages serves.
import fs from "node:fs";
fs.rmSync("docs", { recursive: true, force: true });
fs.cpSync("dist", "docs", { recursive: true });
// Serve the files as they are, without a Jekyll pass.
fs.writeFileSync("docs/.nojekyll", "");
