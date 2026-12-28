// Relative asset paths let the same build run at a site root, under
// /PerioVoice/ on GitHub Pages, on localhost and in the portable archive.
export default {
  base: "./",
  // docs/ holds a finished build, not source to scan.
  optimizeDeps: { entries: "index.html" },
};
