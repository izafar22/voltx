import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = 2 * Math.PI;
const satin = (color, roughness, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });
const white = satin(0xf0f2f3, 0.31);
const grip = satin(0xdce1e4, 0.5);
const line = satin(0xadb5b9, 0.48);
const rubber = satin(0x1d1f22, 0.55);
const black = satin(0x111418, 0.34);
const seam = satin(0x080a0d, 0.7);
const nickel = satin(0xe9ecee, 0.21, 0.84);

// All moving parts travel together. Bake their local orientations and batch by finish.
function batch(name) {
  const group = new THREE.Group(),
    sets = new Map();
  group.name = name;
  function add(g, m, frame) {
    if (frame) g.applyMatrix4(frame);
    if (!sets.has(m)) sets.set(m, []);
    if (!g.index) {
      const indices = Array.from(
        { length: g.attributes.position.count },
        (_, i) => i,
      );
      g.setIndex(indices);
    }
    g.deleteAttribute("uv");
    sets.get(m).push(g);
  }
  function finish() {
    for (const [m, geos] of sets) {
      const mesh = new THREE.Mesh(mergeGeometries(geos), m);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
      for (const g of geos) g.dispose();
    }
    return group;
  }
  return { add, finish };
}

// Surfaces of revolution. Radius/axial coordinate pairs include small edge fillets.
const spin = (arr, n = 40) =>
  new THREE.LatheGeometry(
    arr.map(([r, h]) => new THREE.Vector2(r, h)),
    n,
  );
function tube(points, radius, steps, closed = false) {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points, closed),
    steps,
    radius,
    7,
    closed,
  );
}
function loft(rings) {
  const vertices = [],
    indices = [];
  const n = rings[0].length;
  rings.forEach((ring, j) =>
    ring.forEach((p, i) => {
      vertices.push(p.x, p.y, p.z);
      if (j) {
        const p0 = n * (j - 1) + i,
          p1 = n * (j - 1) + ((i + 1) % n);
        indices.push(p0, p0 + n, p1 + n, p0, p1 + n, p1);
      }
    }),
  );
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function makeGun() {
  const { add, finish } = batch("Vehicle connector");
  // The grip gradually widens on the inside of the elbow. Cross sections
  // turn with the barrel so that the cap seats squarely on the white shell.
  const stations = [
    [0, 0.427, 0.35, 0.34, 0],
    [0, 0.438, 0.368, 0.35, 0],
    [0, 0.465, 0.377, 0.36, 0.025],
    [0.014, 0.69, 0.376, 0.361, 0.046],
    [0.052, 1.16, 0.369, 0.353, 0.069],
    [0.085, 1.61, 0.369, 0.349, 0.088],
    [0.119, 1.92, 0.365, 0.355, 0.137],
    [0.163, 2.12, 0.376, 0.375, 0.185],
    [0.237, 2.32, 0.392, 0.42, 0.23],
    [0.323, 2.49, 0.42, 0.455, 0.274],
    [0.447, 2.68, 0.48, 0.5, 0.31],
    [0.551, 2.813, 0.547, 0.537, 0.327],
    [0.617, 2.899, 0.578, 0.567, 0.327],
    [0.652, 2.957, 0.579, 0.573, 0.327],
    [0.797, 3.39, 0.58, 0.578, 0.327],
    [0.817, 3.445, 0.577, 0.575, 0.327],
    [0.82, 3.455, 0.565, 0.564, 0.327],
  ];
  function skin(s, a, d = 0) {
    const [x, y, rx, rz, b] = s;
    return V(
      x + (rx + d) * Math.cos(a) * Math.cos(b),
      y - (rx + d) * Math.cos(a) * Math.sin(b),
      (rz + d) * Math.sin(a),
    );
  }
  const rings = stations.map((s) =>
    Array.from({ length: 48 }, (_, j) => skin(s, (j * TAU) / 48)),
  );
  add(loft(rings), white);
  add(
    spin([
      [0.14, 0],
      [0.264, 0],
      [0.282, 0.009],
      [0.285, 0.044],
      [0.28, 0.06],
      [0.194, 0.066],
      [0.194, 0.079],
      [0.207, 0.091],
      [0.213, 0.115],
      [0.212, 0.303],
      [0.223, 0.326],
      [0.254, 0.345],
      [0.348, 0.359],
      [0.366, 0.375],
      [0.372, 0.398],
      [0.372, 0.433],
      [0.361, 0.447],
      [0.34, 0.455],
      [0, 0.455],
    ]),
    rubber,
  );
  add(
    spin([
      [0.195, 0.068],
      [0.207, 0.071],
      [0.207, 0.079],
      [0.195, 0.084],
    ]),
    black,
  );
  add(
    spin([
      [0.37, 0.408],
      [0.374, 0.41],
      [0.374, 0.421],
      [0.37, 0.424],
    ]),
    seam,
  );
  // Molded nonslip sweep and softly returned edges of the grip.
  const station = (t) => {
    const j = Math.floor(t),
      k = t - j;
    return stations[j].map((v, i) => v + (stations[j + 1][i] - v) * k);
  };
  const sweep = [
    [2.51, 0.25],
    [2.62, 0.66],
    [2.95, 1.05],
    [3.24, 1.3],
    [3.63, 1.4],
    [4.52, 1.42],
    [5.35, 1.41],
    [6.03, 1.35],
    [6.47, 1.21],
    [6.78, 0.89],
    [6.91, 0.57],
    [6.99, 0.21],
  ];
  const panel = sweep.map(([t, half]) =>
    Array.from({ length: 23 }, (_, i) =>
      skin(station(t), -half + (i * half) / 11, 0.005),
    ),
  );
  const v = [],
    ix = [];
  panel.forEach((row, j) =>
    row.forEach((p, i) => {
      v.push(p.x, p.y, p.z);
      if (j && i) {
        const k = j * row.length + i;
        ix.push(k - 24, k - 1, k, k - 24, k, k - 23);
      }
    }),
  );
  const panelGeo = new THREE.BufferGeometry();
  panelGeo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  panelGeo.setIndex(ix);
  panelGeo.computeVertexNormals();
  add(panelGeo, grip);
  const outline = [
    ...panel.map((x) => x[0]),
    ...panel.map((x) => x[22]).reverse(),
  ];
  add(tube(outline, 0.006, 68, true), line);
  for (const t of [3.15, 3.69, 4.23, 4.77, 5.31, 5.85]) {
    const pts = Array.from({ length: 11 }, (_, j) =>
      skin(station(t), -0.79 + j * 0.158, 0.002),
    );
    add(tube(pts, 0.019, 14), grip);
  }
  // Soft protective cap. The tether follows the inside bend of the handle.
  const head = new THREE.Matrix4()
    .makeRotationZ(-0.327)
    .setPosition(0.82, 3.455, 0);
  add(
    spin([
      [0, -0.02],
      [0.568, -0.02],
      [0.582, -0.013],
      [0.583, 0.049],
      [0.574, 0.059],
      [0.51, 0.06],
      [0.51, 0.105],
      [0.56, 0.109],
      [0.56, 0.14],
    ]),
    black,
    head,
  );
  add(
    spin(
      [
        [0.49, 0.081],
        [0.61, 0.081],
        [0.625, 0.093],
        [0.633, 0.118],
        [0.634, 0.153],
        [0.624, 0.164],
        [0.622, 0.186],
        [0.624, 0.204],
        [0.631, 0.215],
        [0.626, 0.548],
        [0.618, 0.67],
        [0.609, 0.696],
        [0.595, 0.713],
        [0.56, 0.721],
        [0.25, 0.721],
        [0.235, 0.719],
        [0.228, 0.712],
        [0.21, 0.711],
        [0, 0.711],
      ],
      48,
    ),
    rubber,
    head,
  );
  add(
    spin([
      [0.617, 0.165],
      [0.625, 0.167],
      [0.625, 0.18],
      [0.618, 0.183],
    ]),
    black,
    head,
  );
  const tether = [
    [0.19, 0.034, 0.012],
    [0.295, 0.047, 0.021],
    [0.411, 0.132, 0.034],
    [0.6, 0.402, 0.059],
    [0.97, 1.2, 0.077],
    [1.353, 2.187, 0.085],
    [1.591, 2.988, 0.083],
    [1.579, 3.206, 0.078],
    [1.502, 3.343, 0.067],
    [1.376, 3.375, 0.05],
  ];
  add(
    tube(
      tether.map((p) => V(...p)),
      0.048,
      48,
    ),
    rubber,
  );
  // Recessed attachment on the near side of the barrel.
  const screw = new THREE.Matrix4();
  const axis = V(1, 0, 0)
    .applyAxisAngle(V(0, 0, 1), -0.327)
    .multiplyScalar(0.78);
  axis.z = 0.626;
  axis.normalize();
  screw.makeRotationFromQuaternion(
    new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), axis),
  );
  screw.setPosition(V(0.742, 3.224, 0).addScaledVector(axis, 0.568));
  add(
    spin(
      [
        [0, -0.018],
        [0.064, -0.018],
        [0.064, 0.014],
        [0.056, 0.024],
        [0, 0.024],
      ],
      20,
    ),
    line,
    screw,
  );
  add(
    spin(
      [
        [0.042, 0.017],
        [0.042, 0.026],
        [0, 0.026],
      ],
      20,
    ),
    seam,
    screw,
  );
  add(
    spin(
      [
        [0.026, 0.022],
        [0.026, 0.027],
        [0, 0.027],
      ],
      6,
    ),
    nickel,
    screw,
  );
  return finish();
}

export function makePlug() {
  const { add, finish } = batch("Three-pin mains plug");
  const frame = new THREE.Matrix4()
    .makeRotationFromEuler(new THREE.Euler(-0.534, 0.185, -0.054, "YXZ"))
    .setPosition(0, 1.255, -0.125);
  // Rounded triangular shell with shoulders around the larger earth contact.
  const form = new THREE.Shape();
  form.moveTo(-0.301, 0.423);
  form.bezierCurveTo(-0.244, 0.692, 0.244, 0.692, 0.301, 0.423);
  form.lineTo(0.35, 0.22);
  form.bezierCurveTo(0.373, 0.12, 0.625, 0.093, 0.625, -0.178);
  form.bezierCurveTo(0.625, -0.36, 0.516, -0.468, 0.365, -0.47);
  form.lineTo(-0.365, -0.47);
  form.bezierCurveTo(-0.516, -0.468, -0.625, -0.36, -0.625, -0.178);
  form.bezierCurveTo(-0.625, 0.093, -0.373, 0.12, -0.35, 0.22);
  form.closePath();
  function shell(z, depth, bevel, mat) {
    const geom = new THREE.ExtrudeGeometry(form, {
      depth,
      curveSegments: 8,
      bevelSegments: 4,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelEnabled: true,
    });
    add(geom.translate(0, 0, z), mat, frame);
  }
  shell(-0.211, 0.386, 0.067, rubber);
  shell(0.202, 0.022, 0.049, black);
  for (const [x, y, r, length] of [
    [0, 0.31, 0.117, 0.796],
    [-0.329, -0.167, 0.082, 0.572],
    [0.329, -0.167, 0.082, 0.572],
  ]) {
    const base = frame
      .clone()
      .multiply(new THREE.Matrix4().makeTranslation(x, y, 0.267))
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    add(
      spin(
        [
          [r, -0.006],
          [r + 0.041, -0.006],
          [r + 0.044, 0.01],
          [r + 0.04, 0.023],
          [r + 0.032, 0.028],
          [r, 0.028],
        ],
        24,
      ),
      white,
      base,
    );
    add(
      spin(
        [
          [r * 0.99, 0.004],
          [r, 0.042],
          [r, length - r * 0.65],
          [r * 0.95, length - r * 0.43],
          [r * 0.81, length - r * 0.226],
          [r * 0.61, length - r * 0.088],
          [r * 0.26, length],
          [0, length],
        ],
        32,
      ),
      nickel,
      base,
    );
  }
  // Alternating raised fins form a tapered cable strain-relief boot.
  add(
    spin([
      [0.135, 0],
      [0.178, 0],
      [0.191, 0.014],
      [0.201, 0.035],
      [0.207, 0.073],
      [0.177, 0.079],
      [0.18, 0.535],
      [0.235, 0.554],
      [0.245, 0.615],
      [0.247, 0.95],
      [0, 0.98],
    ]),
    black,
  );
  for (let j = 0; j < 4; j++) {
    const r = 0.208 + j * 0.0065,
      y = 0.115 + j * 0.111;
    add(
      spin(
        [
          [0.17, y],
          [r - 0.009, y],
          [r, y + 0.009],
          [r, y + 0.064],
          [r - 0.009, y + 0.073],
          [0.17, y + 0.073],
        ],
        28,
      ),
      rubber,
    );
  }
  for (const side of [-1, 1]) {
    const geom = new THREE.BoxGeometry(0.085, 0.53, 0.055);
    add(geom.translate(0, 0.308, 0.184 * side), rubber);
  }
  return finish();
}
