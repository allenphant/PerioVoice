// Shared by the browser tests: open one of the three screens, or the part of 報數
// that holds typing, the engine and the demos.
export const screen = (p, name) => p.click('#modes [data-mode="' + name + '"]');
export async function tools(p) {
  await screen(p, "read");
  await p.evaluate(() => (document.getElementById("more").open = true));
}
