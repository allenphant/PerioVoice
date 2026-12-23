import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { face } from "./engine.js";

// Local, crown-up view. The centre tooth alone uses charted distances.
// A decorative gum surface on either side provides anatomical context.
export function patientModel(host, arch) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2, 2, 1.5, -1.5, 0.01, 50);
  const controls = new OrbitControls(camera, renderer.domElement);
  camera.position.set(0.5, 1.65, 8);
  controls.enablePan = false;
  controls.minPolarAngle = 0.72;
  controls.maxPolarAngle = 1.81;
  controls.minAzimuthAngle = -0.84;
  controls.maxAzimuthAngle = 0.84;
  controls.minZoom = 0.84;
  controls.maxZoom = 2.2;
  controls.update();
  controls.saveState();
  const draw = () => renderer.render(scene, camera);
  controls.addEventListener("change", draw);
  const observer = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const factor = Math.max(3.03 / w, 2.75 / h) / 2;
    Object.assign(camera, {
      left: -factor * w,
      right: factor * w,
      top: factor * h,
      bottom: -factor * h,
    });
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    draw();
  });
  observer.observe(host);
  scene.add(new T.HemisphereLight(0xfff9f5, 0xc39f9c, 1.36));
  for (const [x, y, z, p] of [
    [-3, 5, 4, 2.3],
    [4, 2, 3, 0.8],
    [1, 4, -3, 1.75],
  ]) {
    const light = new T.DirectionalLight(0xfff8ee, p);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const enamel = new T.MeshPhysicalMaterial({
    color: 0xfff8e6,
    roughness: 0.33,
    clearcoat: 0.44,
    clearcoatRoughness: 0.18,
    side: T.DoubleSide,
  });
  const ivory = new T.MeshStandardMaterial({
    color: 0xe8c290,
    roughness: 0.54,
    side: T.DoubleSide,
  });
  const base = new T.Group();
  scene.add(base);
  const gum = new T.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    clearcoat: 0.26,
    clearcoatRoughness: 0.32,
    roughness: 0.57,
    side: T.DoubleSide,
  });
  const dropMat = new T.MeshPhysicalMaterial({
    color: 0xb00018,
    clearcoat: 0.78,
    roughness: 0.21,
  });
  const bead = new T.SphereGeometry(0.053, 20, 14);
  const marker = new T.MeshStandardMaterial({
    color: 0x50e7d9,
    metalness: 0.18,
    roughness: 0.4,
  });
  const pointer = new T.ConeGeometry(0.062, 0.122, 24);
  const geometry = new T.PlaneGeometry(1, 1, 192, 56);
  geometry.setAttribute(
    "color",
    new T.BufferAttribute(
      new Float32Array(geometry.attributes.position.count * 3),
      3,
    ),
  );
  const gingiva = new T.Mesh(geometry, gum);
  scene.add(gingiva);
  function set(t, j, p, transparent) {
    base.clear();
    const n = t.tooth,
      shape = arch.toothShape(n),
      pitch = 2.03 * shape.w;
    const shades = [0xa44b55, 0xd4757c, 0xed9691, 0xf0a09e, 0xc6656c].map(
      (c) => new T.Color(c),
    );
    const sites = j ? [...face(t, 1)].reverse() : face(t, 0);
    const offset = sites.map((a) =>
      a.pd == null ? 0 : T.MathUtils.clamp((a.al - a.pd) * 0.09, -0.35, 1.08),
    );
    const sign = j ? 1 : -1;
    for (let index = -1; index <= 1; index++) {
      const tooth = new T.Mesh(shape.crown, enamel);
      tooth.rotation.x = -Math.PI / 2;
      tooth.scale.y = sign;
      tooth.position.set(
        index * pitch,
        -0.024 * Math.abs(index),
        -0.075 * Math.abs(index),
      );
      const root = new T.Mesh(shape.root, ivory);
      tooth.add(root);
      base.add(tooth);
    }
    // Sample margin at three sites, then form rounded papillae and a folded rim.
    const smooth = (v) => v * v * (3 - 2 * v);
    function surface(x, r) {
      const tooth = Math.round(x / pitch);
      const u = (x / pitch - tooth) * 2;
      const h = Math.abs(u);
      const blend = smooth(Math.min(1, h / 0.65));
      const recession =
        tooth === 0
          ? T.MathUtils.lerp(offset[1], offset[u < 0 ? 0 : 2], blend) *
            (1 - smooth(Math.max(0, (h - 0.65) / 0.35)))
          : 0;
      const y0 = -0.065 + 0.25 * Math.pow(h, 2.4) - recession;
      const z0 =
        shape.h * (0.83 - 0.39 * h ** 4) -
        0.045 * Math.abs(tooth) -
        0.072 * recession;
      const fold = Math.sin(Math.min(1, r / 0.22) * Math.PI);
      const d = smooth(Math.max(0, (r - 0.12) / 0.88));
      const y = y0 + 0.06 * fold - (1.86 + y0) * d;
      const z =
        z0 +
        (0.22 + 0.2 * h ** 4) * (1 - Math.exp(-r * 15)) +
        0.064 * fold +
        0.105 * Math.sin(d * 3.4) -
        0.36 * d * d;
      return [x, y, z];
    }
    for (let l = 0; l <= 56; l++)
      for (let i = 0; i <= 192; i++) {
        const x = (i / 192 - 0.5) * 3.7 * pitch,
          r = l / 56,
          k = l * 193 + i;
        const xyz = surface(x, r);
        const shade = Math.min(
          3.999,
          r < 0.12 ? (r / 0.12) * 3 : 3 + (r - 0.12) / 0.88,
        );
        const color = shades[Math.floor(shade)]
          .clone()
          .lerp(shades[Math.floor(shade) + 1], shade % 1);
        color.multiplyScalar(1 + 0.022 * Math.sin(73 * i + 21 * l));
        geometry.attributes.position.setXYZ(k, ...xyz);
        geometry.attributes.color.setXYZ(k, color.r, color.g, color.b);
      }
    geometry.attributes.position.needsUpdate =
      geometry.attributes.color.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    gum.transparent = transparent;
    gum.opacity = transparent ? 0.36 : 1;
    gum.depthWrite = !transparent;
    gum.needsUpdate = true;
    sites.forEach((a, i) => {
      const x = (i - 1) * 0.65 * shape.w;
      const [, y, z] = surface(x, 0.07);
      if (a.bop) {
        const drop = new T.Mesh(bead, dropMat);
        drop.position.set(x, y + 0.01, z + 0.03);
        drop.scale.set(0.9, 1.25, 0.8);
        base.add(drop);
      }
      if (i === (j ? 2 - p : p)) {
        const pin = new T.Mesh(pointer, marker);
        pin.rotation.z = Math.PI;
        pin.position.set(x, y + 0.205, Math.max(z + 0.07, shape.h + 0.06));
        base.add(pin);
      }
    });
    draw();
  }
  return {
    set,
    reset: () => controls.reset(),
    dispose() {
      observer.disconnect();
      controls.dispose();
      for (const obj of [
        geometry,
        bead,
        pointer,
        gum,
        marker,
        dropMat,
        enamel,
        ivory,
      ])
        obj.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
