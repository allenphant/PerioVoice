import * as T from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";

// Smooth a common cervical trunk into curved elliptical root branches.
// Coordinates are relative to a schematic crown, not patient measurements.
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(t) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
function join(a, b, k = 0.045) {
  const h = clamp(0.5 + (0.5 * (b - a)) / k);
  return a * h + b * (1 - h) - k * h * (1 - h);
}
const cache = new Map();
let mc;
export function rootGeometry(i, upper, w, h) {
  const key = i + ":" + upper;
  if (cache.has(key)) return cache.get(key);
  const N = 48;
  mc ??= new MarchingCubes(N, new T.MeshBasicMaterial(), false, false, 26000);
  mc.reset();
  mc.isolation = 0;
  const molar = i >= 5,
    split = i === 3 && upper;
  const spread = [1, 0.79, 0.51][i - 5];
  const L = (
    upper
      ? [1.37, 1.39, 1.77, 1.34, 1.38, 1.43, 1.34, 1.12]
      : [1.23, 1.33, 1.56, 1.42, 1.43, 1.39, 1.32, 1.09]
  )[i];
  const neckW = w * (molar ? 0.81 : upper ? 0.74 : 0.63),
    neckH = h * (molar ? 0.8 : 0.86);
  // Branch data: length, apical offset, widths and apical curvature.
  const branches = molar
    ? upper
      ? [
          [
            L * 0.98,
            -0.347 * spread,
            0.285 * spread,
            0.156,
            0.206,
            0.1,
            -0.035,
          ],
          [
            L * 0.88,
            0.312 * spread,
            0.215 * spread,
            0.15,
            0.164,
            -0.028,
            0.014,
          ],
          [L, 0.014, -0.45 * spread, 0.229, 0.184, 0.045, 0.145],
        ]
      : [
          [L, -0.337 * spread, 0, 0.181, 0.364, 0.119, 0.03],
          [L * 0.93, 0.31 * spread, 0, 0.184, 0.303, 0.038, -0.025],
        ]
    : split
      ? [
          [L, 0, 0.242, 0.188, 0.18, 0.063, -0.034],
          [L * 0.92, 0, -0.22, 0.173, 0.165, 0.053, 0.018],
        ]
      : [
          [
            L,
            0.048,
            i === 2 ? 0.095 : -0.028,
            neckW,
            neckH,
            i === 1 ? 0.123 : 0.068,
            i === 1 ? -0.052 : 0.018,
          ],
        ];
  const fork = split ? 0.57 : i === 5 ? 0.245 : i === 6 ? 0.32 : 0.45;
  const sx = 0.8,
    sz = 1.26,
    cz = -0.87;
  for (let z = 0; z < N; z++) {
    const depth = -((z * 2) / N - 1) * sz - cz,
      t = Math.max(0, depth / L);
    const trunk = 0.93 - 0.16 * smooth(t / fork);
    const blend = smooth((t - fork + 0.26) / 0.43);
    const sections = branches.map(([len, dx, dy, rx, ry, bx, by]) => {
      const u = clamp(depth / len),
        arc = smooth((u - 0.62) / 0.38);
      const f =
        branches.length > 1 ? smooth((u - fork + 0.32) / 0.95) ** 0.55 : u;
      const taper =
        (1 - 0.31 * u - 0.36 * u * u) * Math.sqrt(clamp((1 - u) / 0.11));
      return [dx * f + bx * arc, dy * f + by * arc, rx, ry, taper, len];
    });
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const a = ((x * 2) / N - 1) * sx,
          b = ((y * 2) / N - 1) * sx;
        let d = 10;

        for (const [cx, cy, rx, ry, scale, len] of sections) {
          const X = (a - cx) / rx,
            Y = (b - cy) / ry;
          const groove = molar || i === 3 ? 0.13 * Math.exp(-Y * Y * 9) : 0;
          const r = Math.sqrt(X * X * (1 + groove) + Y * Y);
          d = join(d, Math.max((r - scale) * Math.min(rx, ry), depth - len));
        }
        if (branches.length > 1 && blend < 1) {
          const base = (Math.hypot(a / neckW, b / neckH) - trunk) * neckW;
          d = base * (1 - blend) + d * blend;
        }
        mc.field[x + N * (y + N * z)] = -Math.max(d, -depth + 0.085);
      }
  }
  mc.update();
  const geo = new T.BufferGeometry();
  for (const a of ["position", "normal"])
    geo.setAttribute(
      a,
      new T.BufferAttribute(
        mc.geometry.attributes[a].array.slice(0, mc.count * 3),
        3,
      ),
    );
  geo.scale(sx, sx, sz);
  geo.translate(0, 0, cz);
  cache.set(key, geo);
  return geo;
}
