import * as T from "three";
const store = new WeakMap();
// Trace equal-height contours through each triangle. Keep gap and size independent
// of the mesh tessellation so even the dense root geometry reads as dots.
export function sectionDots(geometry) {
  if (store.has(geometry)) return store.get(geometry);
  const position = geometry.attributes.position,
    normal = geometry.attributes.normal,
    ix = geometry.index;
  const verts = [],
    normals = [],
    bins = new Map();
  const N = ix ? ix.count : position.count;
  const a = [new T.Vector3(), new T.Vector3(), new T.Vector3()];
  const ns = a.map(() => new T.Vector3());
  const loc = new T.Vector3(),
    v = new T.Vector3();
  function push(x, y, z, nx, ny, nz) {
    const key =
      Math.round(z * 1000) * 1000000 +
      Math.round(x * 30) * 500 +
      Math.round(y * 30);
    if (bins.has(key)) return;
    bins.set(key, true);
    verts.push(x, y, z);
    normals.push(nx, ny, nz);
  }
  for (let k = 0; k < N; k += 3) {
    for (let j = 0; j < 3; j++) {
      const index = ix ? ix.getX(k + j) : k + j;
      a[j].fromBufferAttribute(position, index);
      ns[j].fromBufferAttribute(normal, index);
    }
    const lo = Math.min(a[0].z, a[1].z, a[2].z),
      hi = Math.max(a[0].z, a[1].z, a[2].z);
    const step = 0.092;
    for (let z = Math.ceil(lo / step) * step; z < hi; z += step) {
      for (let j = 0; j < 3; j++) {
        const p = a[j],
          b = (j + 1) % 3,
          r = a[b];
        if (p.z <= z === r.z <= z) continue;
        const u = (z - p.z) / (r.z - p.z);
        loc.lerpVectors(p, r, u);
        v.lerpVectors(ns[j], ns[b], u);
        push(loc.x, loc.y, loc.z, v.x, v.y, v.z);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  store.set(geometry, g);
  return g;
}
export function dotMaterial(color) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: { tint: { value: new T.Color(color) }, size: { value: 2 } },
    vertexShader: `uniform float size;varying float intensity;
  void main(){
    vec3 n=normalize(normalMatrix*normal);
    float edge=pow(1.-abs(n.z),1.6);
    intensity=.12+.27*max(0.,n.z)+.76*edge;
    gl_PointSize=size*(.7+.47*edge);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
    fragmentShader: `uniform vec3 tint;varying float intensity;
  void main(){
    float d=length(gl_PointCoord-vec2(.5));
    gl_FragColor=vec4(tint,intensity*(1.-smoothstep(.28,.5,d)));
    #include <colorspace_fragment>
  }`,
  });
}
