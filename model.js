import { sectionDots, dotMaterial } from "./dots.js";
import { rootGeometry } from "./roots.js";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
export function model(el, select) {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return { unavailable: true, reset() {}, zoom() {}, update() {} };
  }
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  el.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
  const ctl = new OrbitControls(camera, renderer.domElement);
  ctl.enablePan = false;
  ctl.minZoom = 0.7;
  ctl.maxZoom = 2.4;
  camera.position.set(0, -3, 20);
  ctl.update();
  ctl.saveState();
  const group = new T.Group();
  scene.add(group, new T.HemisphereLight(0xfffaff, 0xcc8899, 1.7));
  for (let [x, y, z, p] of [
    [-4, 6, 8, 2.1],
    [5, -4, 4, 0.65],
  ]) {
    let l = new T.DirectionalLight(0xffffff, p);
    l.position.set(x, y, z);
    scene.add(l);
  }
  const points = [
    [0.47, 2.54],
    [1.33, 2.33],
    [2, 1.87],
    [2.43, 1.14],
    [2.68, 0.33],
    [2.84, -0.62],
    [2.92, -1.72],
    [2.94, -2.78],
  ];
  const vec = (x, y, z = 0) => new T.Vector3(x, y, z);
  const path = new T.CatmullRomCurve3([
    ...points.map(([x, y]) => vec(-x, y)).reverse(),
    ...points.map(([x, y]) => vec(x, y)),
  ]);
  function surface(N, M, fn, color) {
    let v = [],
      ix = [],
      colors = [];
    for (let i = 0; i <= N; i++)
      for (let j = 0; j < M; j++) {
        let [x, y, z, f] = fn(i / N, (j * 2 * Math.PI) / M);
        v.push(x, y, z);
        colors.push(f, f, f);
        let a = i * M + j,
          b = i * M + ((j + 1) % M);
        if (i) ix.push(a - M, b - M, a, b - M, b, a);
      }
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    let mesh = new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        color,
        vertexColors: true,
        side: T.DoubleSide,
        roughness: 0.38,
      }),
    );
    group.add(mesh);
    return mesh;
  }
  const gum = surface(
    340,
    80,
    (u, a) => {
      let t = Math.max(0, Math.min(1, (u - 0.04) / 0.92)),
        p = path.getPoint(t),
        d = path.getTangent(t);
      let end = (u - 0.04 - 0.92 * t) * 23;
      p.addScaledVector(d, end);
      let r =
        (0.62 +
          0.23 * Math.abs(t * 2 - 1) +
          0.035 * Math.cos(t * 30 * Math.PI)) *
        Math.sqrt(Math.max(0, 1 - (end / 0.92) ** 2));
      let w = r * Math.cos(a);
      return [
        p.x - d.y * w,
        p.y + d.x * w,
        r * Math.sin(a) * 0.78 - 0.53,
        0.88 - 0.38 * Math.max(0, Math.sin(a)) ** 8,
      ];
    },
    0xef909b,
  );
  // Sparse contours follow the same vertices as the solid crowns.
  function contour(mesh, N, M, rows, step, color, alpha) {
    const v = mesh.geometry.attributes.position;
    const coords = [];
    function vertex(i, j) {
      let a = i * M + (j % M);
      coords.push(v.getX(a), v.getY(a), v.getZ(a));
    }
    for (let i of rows)
      for (let j = 0; j < M; j++) {
        vertex(i, j);
        vertex(i, j + 1);
      }
    for (let j = 0; j < M; j += step)
      for (let i = 0; i < N; i++) {
        vertex(i, j);
        vertex(i + 1, j);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    const line = new T.LineSegments(
      g,
      new T.LineBasicMaterial({
        color,
        transparent: true,
        opacity: alpha,
        depthWrite: false,
        depthTest: false,
      }),
    );
    mesh.add(line);
    return line;
  }
  const gumOutline = contour(
    gum,
    340,
    80,
    Array.from({ length: 35 }, (_, i) => i * 10),
    8,
    0x64a9bd,
    0.26,
  );
  const dot = new T.SphereGeometry(0.073, 12, 8);
  const ring = new T.RingGeometry(0.085, 0.118, 24);
  function mark(mesh, geo, color, x, y, z) {
    const obj = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: T.DoubleSide,
      }),
    );
    obj.position.set(x, y, z);
    obj.renderOrder = 5;
    mesh.add(obj);
    return obj;
  }
  const bone = new T.Mesh(
    gum.geometry,
    new T.MeshStandardMaterial({
      color: 0xe7d6ad,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  bone.position.z = -0.94;
  bone.scale.set(0.99, 0.99, 1.25);
  group.add(bone);
  const xmat = () =>
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 n;void main(){float f=pow(1.-abs(normalize(n).z),1.7);gl_FragColor=vec4(.68+.28*f,.84+.15*f,.99,.15+.77*f);}`,
      side: T.DoubleSide,
    });
  const radioMat = xmat();
  const crownInk = dotMaterial(0xbceeff),
    rootInk = dotMaterial(0x81c6fd),
    accentInk = dotMaterial(0x57ffda);
  const blank = new T.MeshBasicMaterial({ visible: false });
  const dots = [crownInk, rootInk, accentInk];
  let pitch = 1;
  const rootMat = new T.MeshStandardMaterial({
    color: 0xffe5b8,
    roughness: 0.6,
    side: T.DoubleSide,
  });
  let prior = "";
  const items = [];
  for (let side of [-1, 1])
    points.forEach(([x, y], i) => {
      let molar = i >= 5,
        front = i < 3,
        w = [0.47, 0.41, 0.45, 0.42, 0.43, 0.57, 0.54, 0.5][i],
        h = [0.33, 0.32, 0.4, 0.49, 0.5, 0.59, 0.57, 0.52][i];
      const pow = (x) => Math.sign(x) * Math.abs(x) ** (front ? 0.74 : 0.62);
      let mesh = surface(
        68,
        96,
        (u, a) => {
          let top = u > 0.55,
            r = top
              ? Math.cos((((u - 0.55) / 0.45) * Math.PI) / 2)
              : 0.66 + 0.34 * Math.sin(((u / 0.55) * Math.PI) / 2);
          let X = r * pow(Math.cos(a)),
            Y = r * pow(Math.sin(a));
          let peak = (x, y, b) => Math.exp(-((X - x) ** 2 + (Y - y) ** 2) / b);
          let c = 0;
          if (front)
            c =
              0.22 * peak(0, 0.22, i === 2 ? 0.34 : 0.5) +
              0.08 * peak(0.55, 0.3, 0.22) +
              0.08 * peak(-0.55, 0.3, 0.22);
          else
            for (let k of [-1, 1])
              c += molar
                ? 0.18 * peak(0.46, k * 0.47, 0.16) +
                  0.21 * peak(-0.46, k * 0.47, 0.16)
                : 0.23 * peak(0, k * 0.48, 0.23);
          let z = top
            ? 0.57 + 0.16 * Math.sqrt(1 - r * r) + c - 0.07 * peak(0, 0, 0.2)
            : -0.28 + (0.85 * u) / 0.55;
          return [
            X * w,
            Y * h,
            z,
            top
              ? 0.78 + c * 1.1 - 0.17 * peak(0, 0, 0.12)
              : 0.36 + (0.44 * u) / 0.55,
          ];
        },
        0xfff9ea,
      );
      mesh.position.set(side * x, y, 0);
      let d = path.getTangent((7.5 + side * (i + 0.5)) / 15);
      mesh.rotation.z = Math.atan2(d.y, d.x);
      let label = document.createElement("button");
      label.className = "number";
      el.append(label);
      let lines = contour(
        mesh,
        68,
        96,
        [0, 22, 38, 48, 55, 61],
        8,
        0x9cdeed,
        0.52,
      );
      let marks = Array.from({ length: 6 }, (_, k) => {
        let j = k < 3 ? 0 : 1,
          x = side * (j ? 1 : -1) * (1 - (k % 3)) * w * 0.62,
          y = (j ? -1 : 1) * h * 0.83;
        return [
          mark(mesh, dot, 0xffffff, x, y, 0.42),
          mark(mesh, ring, 0xff5469, x, y, 0.42),
        ];
      });
      let badge = document.createElement("span");
      badge.className = "badge";
      el.append(badge);
      const roots = new T.Mesh(new T.BufferGeometry(), rootMat);
      mesh.add(roots);

      const item = {
        roots,
        w,
        h,
        solid: mesh.material,
        lines,
        marks,
        badge,
        mesh,
        label,
        side,
        i,
        pos: vec(side * x - d.y * (h + 0.57), y + d.x * (h + 0.57), 0.4),
      };
      label.onclick = () => select(item.n);
      items.push(item);
    });
  function draw() {
    if (!el.clientWidth || !el.clientHeight) return;
    for (const mat of dots)
      mat.uniforms.size.value =
        renderer.getPixelRatio() *
        Math.min(3.6, Math.max(1.55, pitch * camera.zoom * 0.042));
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
    for (let { label, pos, mesh, badge, marks } of items) {
      if (!badge.hidden) {
        let b = mesh.position
          .clone()
          .applyMatrix4(group.matrixWorld)
          .project(camera);
        badge.style.left = (b.x + 1) * 50 + "%";
        badge.style.top = (1 - b.y) * 50 + "%";
      }
      for (let [, r] of marks) {
        if (r.visible)
          r.quaternion.copy(
            mesh
              .getWorldQuaternion(new T.Quaternion())
              .invert()
              .multiply(camera.quaternion),
          );
      }
      let p = pos.clone().applyMatrix4(group.matrixWorld).project(camera);
      label.style.left = (p.x + 1) * 50 + "%";
      label.style.top = (1 - p.y) * 50 + "%";
    }
  }
  new ResizeObserver(() => {
    if (!el.clientWidth || !el.clientHeight) return;
    let W = el.clientWidth,
      H = el.clientHeight,
      k = Math.max(10 / W, 8.65 / H) / 2;
    Object.assign(camera, {
      left: -W * k,
      right: W * k,
      top: H * k,
      bottom: -H * k,
    });
    camera.updateProjectionMatrix();
    pitch = 1 / (2 * k);
    renderer.setSize(W, H);
    draw();
  }).observe(el);
  ctl.addEventListener("change", draw);
  let down;
  renderer.domElement.onpointerdown = (e) => (down = [e.clientX, e.clientY]);
  renderer.domElement.onclick = (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5)
      return;
    let ray = new T.Raycaster(),
      b = el.getBoundingClientRect();
    ray.setFromCamera(
      {
        x: (2 * (e.clientX - b.left)) / b.width - 1,
        y: 1 - (2 * (e.clientY - b.top)) / b.height,
      },
      camera,
    );
    let hit = ray.intersectObjects(
      items.flatMap((i) => [i.mesh, ...(i.roots.visible ? [i.roots] : [])]),
      false,
    )[0];
    if (hit)
      select(
        items.find((i) => i.mesh === hit.object || i.roots === hit.object).n,
      );
  };
  return {
    toothShape(n) {
      const it = items.find((v) => v.i === (n % 10) - 1);
      return {
        crown: it.mesh.geometry,
        root: rootGeometry(it.i, n < 30, it.w, it.h),
        w: it.w,
        h: it.h,
      };
    },
    profiles(n) {
      const it = items.find(
        (item) =>
          item.i === (n % 10) - 1 &&
          item.side === ([1, 4].includes(Math.floor(n / 10)) ? -1 : 1),
      );
      if (!it) return;
      const upper = n < 30,
        panel = new T.Scene(),
        width = el.clientWidth || 480,
        height = el.clientHeight || 410;
      const cam = new T.OrthographicCamera(-2.15, 2.15, 1.48, -1.48, 0.1, 25);
      cam.position.set(0, 0, 10);
      panel.add(new T.HemisphereLight(0xfffaf2, 0xb49b8d, 1.72));
      const key = new T.DirectionalLight(0xffffff, 2.5);
      key.position.set(-3, 5, 4);
      panel.add(key);
      const enamel = it.solid.clone();
      enamel.color.set(0xfff9ed);
      enamel.visible = true;
      enamel.vertexColors = false;
      for (const j of [-1, 1]) {
        const tooth = new T.Mesh(it.mesh.geometry, enamel);
        const root = new T.Mesh(rootGeometry(it.i, upper, it.w, it.h), rootMat);
        tooth.add(root);
        root.scale.x = it.side;
        tooth.rotation.order = "XYZ";
        tooth.rotation.x = upper ? Math.PI / 2 : -Math.PI / 2;
        tooth.rotation.z =
          j === -1 ? (upper ? 0.17 : Math.PI + 0.17) : Math.PI / 2 + 0.06;
        tooth.position.set(j * 1.02, upper ? -0.37 : 0.37, 0);
        panel.add(tooth);
      }
      const out = document.createElement("canvas");
      out.width = 640;
      out.height = 440;
      const ctx = out.getContext("2d");
      renderer.setSize(
        640 / renderer.getPixelRatio(),
        440 / renderer.getPixelRatio(),
        false,
      );
      renderer.render(panel, cam);
      ctx.drawImage(renderer.domElement, 0, 0);
      renderer.setSize(width, height);
      enamel.dispose();
      draw();
      return out;
    },
    reset: () => {
      ctl.reset();
      draw();
    },
    zoom: (k) => {
      camera.zoom = T.MathUtils.clamp(camera.zoom * k, 0.7, 2.4);
      camera.updateProjectionMatrix();
      draw();
    },
    update(q, all, sel, view, metric, layers) {
      const wire = view === "wire",
        radio = view === "radio",
        layer = view === "layers",
        point = view === "dots",
        deep = radio || layer || point;
      const show = view !== "solid" && (!layer || layers.findings);
      if (prior !== view) {
        camera.position.set(
          point ? 5 : 0,
          point ? -12 : deep ? -15 : -3,
          point ? 17 : deep ? 13 : 20,
        );
        camera.zoom = 1;
        camera.updateProjectionMatrix();
        ctl.update();
        ctl.saveState();
        prior = view;
      }
      gum.material.visible = view === "solid" || (layer && layers.gums);
      gum.material.transparent = layer;
      gum.material.opacity = layer ? 0.55 : 1;
      gum.material.depthWrite = !layer;
      gumOutline.visible = wire;
      bone.visible = layer && layers.bone;
      group.scale.y = q > 2 ? -1 : 1;
      for (let item of items) {
        let { mesh, label, side, i } = item,
          n = (item.n =
            (q > 2 ? (side < 0 ? 4 : 3) : side < 0 ? 1 : 2) * 10 + i + 1);
        let t = all[Math.floor(n / 10) - 1].teeth[i];
        mesh.visible = true;
        mesh.material = point
          ? blank
          : radio && !t.is_missing
            ? radioMat
            : item.solid;
        item.solid.visible =
          !wire && !t.is_missing && (!layer || layers.crowns);
        item.roots.visible = deep && !t.is_missing && (!layer || layers.roots);
        if (deep) {
          item.roots.material = point ? blank : radio ? radioMat : rootMat;
          item.roots.geometry = rootGeometry(i, q <= 2, item.w, item.h);
          item.roots.scale.x = side;
        }
        if (point) {
          if (!item.cloud) {
            item.cloud = new T.Points(sectionDots(mesh.geometry), crownInk);
            item.fibers = new T.Points(
              sectionDots(item.roots.geometry),
              rootInk,
            );
            mesh.add(item.cloud);
            item.roots.add(item.fibers);
          }
          item.cloud.material = n === sel ? accentInk : crownInk;
          item.fibers.material = n === sel ? accentInk : rootInk;
          item.fibers.geometry = sectionDots(item.roots.geometry);
        }
        if (item.cloud)
          item.cloud.visible = item.fibers.visible = point && !t.is_missing;
        item.lines.visible = wire;
        item.lines.material.color.set(
          t.is_missing ? 0x8695a5 : n === sel ? 0x30ffcf : 0xa1e5fa,
        );
        item.lines.material.opacity = t.is_missing
          ? 0.18
          : n === sel
            ? 0.95
            : 0.55;
        item.badge.textContent = t.is_missing
          ? "×"
          : [
              t.mobility ? "M" + t.mobility : "",
              t.furcation ? "FI" + t.furcation : "",
            ]
              .filter(Boolean)
              .join(" ");
        item.badge.hidden = !show || !item.badge.textContent;
        const data = [...t.measurements.buccal, ...t.measurements.lingual];
        item.marks.forEach(([m, r], k) => {
          let a = data[k],
            v = a[metric];
          m.visible = show && !t.is_missing && v != null;
          m.material.color.set(
            v >= 6 ? 0xff8054 : v >= 4 ? 0xffcf5b : 0x34e7c7,
          );
          r.visible = show && !t.is_missing && a.bop === true;
        });
        item.solid.color.set(
          n === sel
            ? 0x23c4b5
            : t.measurements.buccal[0].pd != null
              ? 0xb9eee2
              : 0xfff9ea,
        );
        label.textContent = n;
        label.className =
          "number" +
          (sel === n ? " active" : "") +
          (t.is_missing ? " missing" : "");
      }
      draw();
    },
  };
}
