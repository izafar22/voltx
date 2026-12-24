import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  mergeGeometries,
  toCreasedNormals,
} from "three/addons/utils/BufferGeometryUtils.js";
import { makeBoard } from "./board.js";
import { makePlug, makeGun } from "./connectors.js";
const V = (x, y, z) => new T.Vector3(x, y, z);
const mat = (color, roughness = 0.42, metalness = 0.03, opts = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...opts });
const bone = mat(0xd5d9de, 0.28, 0.17),
  ivory = mat(0xe8eaf0, 0.24, 0.21),
  base = mat(0x909ea8, 0.39, 0.54),
  ebony = mat(0x101518, 0.46),
  cable = mat(0x171b1f, 0.32),
  silver = mat(0xbfc9cf, 0.3, 0.69),
  brass = mat(0xdca055, 0.33, 0.62),
  glass = mat(0x070b0f, 0.16, 0.46),
  rubber = mat(0x23292e, 0.53),
  dark = mat(0x03070a, 0.7),
  button = mat(0x989c9c, 0.35, 0.38);
const pi = Math.PI;
function mesh(group, geo, material, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  group.add(m);
  return m;
}
function box(g, m, x, y, z, w, h, d, r) {
  return mesh(
    g,
    r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d),
    m,
    x,
    y,
    z,
  );
}
function cyl(g, m, x, y, z, r, h, axis = "z", rt = r) {
  const o = mesh(g, new T.CylinderGeometry(rt, r, h, 36), m, x, y, z);
  if (axis === "z") o.rotation.x = pi / 2;
  return o;
}
function rect(w, h, r) {
  let p = new T.Shape(),
    x = w / 2,
    y = h / 2;
  p.moveTo(-x + r, -y);
  p.lineTo(x - r, -y);
  p.absarc(x - r, -y + r, r, -pi / 2, 0, false);
  p.lineTo(x, y - r);
  p.absarc(x - r, y - r, r, 0, pi / 2, false);
  p.lineTo(-x + r, y);
  p.absarc(-x + r, y - r, r, pi / 2, pi, false);
  p.lineTo(-x, -y + r);
  p.absarc(-x + r, -y + r, r, pi, 1.5 * pi, false);
  return p;
}
function slab(g, m, z, w, h, d, r, b, wall = 0) {
  const path = rect(w - 2 * b, h - 2 * b, r - b);
  if (wall)
    path.holes.push(
      rect(
        w - 2 * wall + 2 * b,
        h - 2 * wall + 2 * b,
        Math.max(0.02, r - wall + b),
      ),
    );
  const profile = new T.ExtrudeGeometry(path, {
    depth: d - 2 * b,
    curveSegments: 13,
    bevelSegments: 7,
    bevelEnabled: true,
    bevelSize: b,
    bevelThickness: b,
  });
  return mesh(
    g,
    b > 0.02 ? toCreasedNormals(profile, 0.58) : profile,
    m,
    0,
    0,
    z + b,
  );
}
function pipe(g, m, r, pts) {
  const curve = new T.CatmullRomCurve3(pts.map((p) => V(...p)));
  return mesh(
    g,
    new T.TubeGeometry(curve, Math.max(60, pts.length * 7), r, 20, false),
    m,
  );
}
function turnGroup(parent, name) {
  const o = new T.Group();
  o.name = name;
  parent.add(o);
  return o;
}
function batch(g) {
  const byMat = new Map();
  for (const o of g.children.slice()) {
    if (!o.isMesh || o.material.map || o.material.transparent) continue;
    o.updateMatrix();
    let geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    geo.applyMatrix4(o.matrix);
    if (!byMat.has(o.material)) byMat.set(o.material, []);
    byMat.get(o.material).push(geo);
    g.remove(o);
  }
  for (const [material, list] of byMat) {
    mesh(g, mergeGeometries(list), material);
    for (const item of list) item.dispose();
  }
}
function screen(lid) {
  // Print one large state per texture. A separate mesh draws the progress bar,
  // so animation never uploads the LCD texture again after prewarming.
  const textures = {};
  for (const [mode, label, color] of [
    ["error", "FAULT", "#ffc059"],
    ["test", "TEST", "#8ce8ff"],
    ["ready", "READY", "#60ffc0"],
  ]) {
    const sheet = document.createElement("canvas");
    sheet.width = 768;
    sheet.height = 576;
    const c = sheet.getContext("2d");
    c.fillStyle = "#051117";
    c.fillRect(0, 0, 768, 576);
    c.fillStyle = color;
    c.strokeStyle = color;
    c.lineWidth = 21;
    c.lineCap = "round";
    c.lineJoin = "round";
    if (mode === "error") {
      // Bake the halo once, keeping the warning and lettering sharp.
      const halo = c.createRadialGradient(384, 284, 0, 384, 284, 380);
      halo.addColorStop(0, "rgba(255, 132, 0, 0.22)");
      halo.addColorStop(0.65, "rgba(255, 132, 0, 0.11)");
      halo.addColorStop(1, "rgba(255, 132, 0, 0)");
      c.fillStyle = halo;
      c.fillRect(0, 0, sheet.width, sheet.height);
      c.fillStyle = color;
      c.shadowColor = "#ff8900";
      c.shadowBlur = 54;
      c.beginPath();
      c.moveTo(384, 50);
      c.lineTo(300, 194);
      c.lineTo(468, 194);
      c.closePath();
      c.stroke();
      c.beginPath();
      c.moveTo(384, 109);
      c.lineTo(384, 137);
      c.stroke();
      c.beginPath();
      c.arc(384, 166, 10, 0, 2 * pi);
      c.fill();
    } else {
      c.beginPath();
      c.arc(384, 124, 76, 0, 2 * pi);
      c.stroke();
      c.beginPath();
      if (mode === "ready") {
        c.moveTo(345, 122);
        c.lineTo(375, 150);
        c.lineTo(423, 98);
      } else {
        c.moveTo(384, 84);
        c.lineTo(384, 124);
        c.lineTo(410, 141);
      }
      c.stroke();
    }
    c.textAlign = "center";
    c.font = "800 232px Manrope";
    c.fillText(label, 384, 437, 682);
    c.shadowBlur = 0;
    c.fillStyle = "#334953";
    c.fillRect(51, 493, 666, 26);
    const map = new T.CanvasTexture(sheet);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    textures[mode] = map;
  }
  const panel = mesh(
    lid,
    new T.PlaneGeometry(1.218, 0.914),
    new T.MeshBasicMaterial({ map: textures.error, toneMapped: false }),
    0,
    0.284,
    0.717,
  );
  panel.castShadow = false;
  const meter = mesh(
    lid,
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    0,
    0.284 - ((506 - 288) * 0.914) / 576,
    0.721,
  );
  meter.scale.y = (0.914 * 26) / 576;
  meter.castShadow = false;
  // Keep the materials outside the opaque geometry batch until they are grouped.
  meter.material.transparent = true;
  panel.userData.modes = textures;
  return (mode, progress, brightness = 1) => {
    panel.material.color.setScalar(mode === "error" ? brightness : 1);
    panel.material.map = textures[mode];
    const v = mode === "error" ? 0.16 : mode === "ready" ? 1 : progress;
    const total = (1.218 * 666) / 768;
    meter.scale.x = v * total;
    meter.position.x = ((v - 1) * total) / 2;
    meter.material.color.setHex(
      mode === "error" ? 0xffc059 : mode === "test" ? 0x8ce8ff : 0x60ffc0,
    );
  };
}
export function makeUnit() {
  const root = new T.Group(),
    body = turnGroup(root, "case"),
    tray = turnGroup(body, "back"),
    lid = turnGroup(body, "front"),
    seal = turnGroup(body, "gasket"),
    wire = turnGroup(body, "leads"),
    fasteners = turnGroup(body, "screws");
  // Back shell, inset shield and moulded standoffs
  slab(tray, bone, -0.595, 2.19, 4.96, 0.225, 0.493, 0.105);
  slab(tray, bone, -0.468, 2.19, 4.96, 0.555, 0.493, 0.036, 0.108);
  slab(tray, base, -0.381, 1.97, 4.74, 0.078, 0.395, 0.027);
  slab(tray, ebony, -0.306, 1.85, 4.52, 0.038, 0.3, 0.016);
  slab(tray, base, -0.271, 1.79, 4.44, 0.046, 0.257, 0.019);
  slab(tray, rubber, 0.075, 2.17, 4.94, 0.026, 0.488, 0.009, 0.1);
  slab(seal, ebony, 0.094, 2.19, 4.957, 0.06, 0.49, 0.017, 0.087);
  slab(seal, rubber, 0.142, 2.084, 4.845, 0.028, 0.435, 0.009, 0.063);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      box(
        tray,
        base,
        side * 0.943,
        -1.62 + 0.545 * i,
        -0.14,
        0.084,
        0.032,
        0.358,
        0.009,
      );
    }
    box(tray, rubber, 0, 2.297 * side, -0.12, 0.73, 0.27, 0.294, 0.048);
    for (let i = -1; i <= 1; i++) {
      box(tray, ebony, i * 0.21, 2.28 * side, 0.005, 0.126, 0.16, 0.083, 0.019);
      cyl(tray, brass, i * 0.21, 2.28 * side, 0.046, 0.042, 0.025);
    }
    cyl(tray, ebony, 0, 2.54 * side, -0.121, 0.344, 0.18, "y");
    const boot = cyl(
      tray,
      cable,
      0,
      2.743 * side,
      -0.121,
      0.317,
      0.322,
      "y",
      0.277,
    );
    if (side < 0) boot.rotation.z = pi;
    for (let i = 0; i < 4; i++)
      cyl(
        tray,
        ebony,
        0,
        (2.91 + i * 0.055) * side,
        -0.121,
        0.24 - i * 0.018,
        0.046,
        "y",
      );
    cyl(tray, dark, 0, 3.118 * side, -0.121, 0.15, 0.022, "y");
  }
  // Shallow chamfered lid, display recess and physical keys
  slab(lid, bone, 0.148, 2.2, 4.96, 0.493, 0.495, 0.164);
  slab(lid, ivory, 0.613, 1.69, 3.962, 0.077, 0.217, 0.033).position.y = -0.068;
  slab(lid, glass, 0.665, 1.47, 3.646, 0.045, 0.153, 0.021).position.y = -0.068;
  box(lid, ebony, 0, 0.284, 0.701, 1.303, 1.008, 0.021, 0.009);
  const updateScreen = screen(lid);
  for (let k = -1; k <= 1; k++) {
    const x = 0.457 * k;
    cyl(lid, dark, x, -0.608, 0.72, 0.125, 0.031);
    cyl(lid, button, x, -0.608, 0.74, 0.106, 0.038);
    if (k === -1) box(lid, ebony, x, -0.608, 0.761, 0.085, 0.081, 0.007, 0.003);
    else {
      const key = cyl(lid, ebony, x, -0.608, 0.761, 0.061, 0.006);
      key.geometry.dispose();
      key.geometry = new T.CylinderGeometry(0.061, 0.061, 0.006, 3);
      key.rotateY(k === 1 ? pi : 0);
    }
  }
  // Screw positions match board clearance holes
  const screws = [];
  for (let x of [-0.73, 0.73])
    for (let y of [-2.03, 2.03]) {
      cyl(tray, base, x, y, -0.199, 0.115, 0.177);
      cyl(tray, brass, x, y, -0.141, 0.084, 0.144);
      cyl(tray, ebony, x, y, -0.065, 0.052, 0.009);
      const screw = turnGroup(fasteners, "captive screw");
      screw.position.set(x, y, 0.018);
      cyl(screw, silver, 0, 0, -0.101, 0.041, 0.226);
      for (let i = 0; i < 7; i++)
        cyl(screw, silver, 0, 0, -0.197 + 0.024 * i, 0.048, 0.012);
      cyl(screw, silver, 0, 0, 0.02, 0.091, 0.049);
      cyl(screw, silver, 0, 0, 0.052, 0.081, 0.026);
      for (const a of [0, pi / 2])
        box(screw, ebony, 0, 0, 0.066, 0.107, 0.018, 0.005).rotation.z = a;
      batch(screw);
      screws.push(screw);
    }
  batch(tray);
  batch(lid);
  batch(seal);
  const { group: board, relay, target } = makeBoard();
  body.add(board);
  const replacement = relay.clone();
  board.add(replacement);
  // The replacement's tracking stripe follows it all the way to its seat.
  box(
    replacement,
    mat(0x00e889, 0.32, 0.08, { emissive: 0x00774b }),
    0,
    0.322,
    0.374,
    0.59,
    0.066,
    0.008,
    0.002,
  );
  const guides = turnGroup(board, "contact guides");
  const threads = [];
  for (const x of [-0.244, 0.244])
    for (const y of [-0.329, 0.329]) {
      const line = new T.Line(
        new T.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]),
        new T.LineDashedMaterial({
          color: 0x96b7c3,
          transparent: true,
          opacity: 0.64,
          dashSize: 0.04,
          gapSize: 0.028,
        }),
      );
      line.frustumCulled = false;
      guides.add(line);
      threads.push({
        line,
        pos: V(0.395 + x, -0.405 + y, 0.085),
        foot: V(x, y, 0.015),
      });
    }
  function traceLegs(object) {
    guides.visible = !!object;
    if (!object) return;
    object.updateMatrix();
    for (const { line, pos, foot } of threads) {
      const dest = foot.clone().applyMatrix4(object.matrix);
      const points = line.geometry.attributes.position;
      points.setXYZ(0, pos.x, pos.y, pos.z);
      points.setXYZ(1, dest.x, dest.y, dest.z);
      points.needsUpdate = true;
      if (!line.geometry.attributes.lineDistance) line.computeLineDistances();
      else {
        const d = line.geometry.attributes.lineDistance;
        d.setX(1, pos.distanceTo(dest));
        d.needsUpdate = true;
      }
    }
  }
  const attach = relay.position.clone();
  const outline = turnGroup(board, "inspection indicator");
  outline.position.copy(target);
  outline.position.z += 0.02;
  const outlineMat = new T.MeshBasicMaterial({
    color: 0xffa323,
    toneMapped: false,
    transparent: true,
    opacity: 0.85,
  });
  const border = rect(0.734, 0.914, 0.06)
    .getPoints(10)
    .map((p) => V(p.x, p.y, 0));
  mesh(
    outline,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(border, true),
      110,
      0.012,
      6,
      true,
    ),
    outlineMat,
  );
  // Flexible leads and loosely coiled cable exit together during bench inspection.
  const gun = makeGun(),
    plug = makePlug();
  wire.add(gun, plug);
  gun.scale.setScalar(1.12);
  gun.position.set(-5.3, -1.95, 0.06);
  gun.rotation.y = 0.17;
  plug.position.set(-2.64, -1.669, 0.2);
  plug.rotation.z = -0.115;
  const inputCable = pipe(wire, cable, 0.139, [
    [0, 3.05, -0.121],
    [0, 3.31, -0.121],
    [-0.18, 3.71, -0.13],
    [-0.58, 3.99, -0.17],
    [-1.08, 4.01, -0.199],
    [-1.55, 3.72, -0.22],
    [-1.64, 3.26, -0.214],
    [-1.59, 2.29, -0.2],
    [-1.61, -0.6, -0.18],
    [-1.7, -1.91, -0.07],
    [-2.11, -2.153, 0.06],
    [-2.453, -2.14, 0.18],
    [-2.6, -1.935, 0.2],
    [-2.64, -1.63, 0.2],
  ]);
  const pts = [
    [0, -3.037, -0.121],
    [0, -3.15, -0.27],
    [0.48, -3.31, -0.81],
    [0.94, -3.44, -0.75],
    [1.105, -3.47, -0.44],
  ];
  const turns = 2.5;
  for (let j = 0; j <= 61; j++) {
    let a = pi * (0 + (2 * turns * j) / 61);
    pts.push([
      -2.12 + 3.25 * Math.cos(a),
      -3.68 + 0.06 * Math.sin(a) + (0.82 * j) / 61,
      -0.18 + 1.46 * Math.sin(a),
    ]);
  }
  pts.push(
    [-5.357, -2.72, -0.33],
    [-5.3, -2.52, -0.2],
    [-5.31, -2.36, 0.04],
    [-5.3, -1.925, 0.06],
  );
  const outputCable = pipe(wire, cable, 0.148, pts);
  // Moving light follows each actual curved surface only during the illustrative bench test.
  const tLight = { value: 0 };
  const addSignal = (hose, backward) => {
    const surface = new T.ShaderMaterial({
      uniforms: { clock: tLight, backward: { value: backward } },
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -1,
      vertexShader:
        "varying vec2 surface; void main(){surface=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 surface;
       uniform float clock;uniform bool backward;
       void main(){
         float u=backward?1.-surface.x:surface.x;
         float front=backward?clock*2.8:(clock-.34)*1.85;
         float delta=front-u;
         float p=smoothstep(0.,.055,delta)*(1.-smoothstep(.06,.23,delta));
         float light=.68+.3*cos(6.28318*surface.y);
         gl_FragColor=vec4(.15,1.,.74,light*p);
       }`,
    });
    return mesh(wire, hose.geometry.clone(), surface);
  };
  const flow = [addSignal(inputCable, true), addSignal(outputCable, false)];
  flow.forEach((m) => {
    m.castShadow = m.receiveShadow = false;
    m.visible = false;
  });
  const updateLight = (tick) => {
    tLight.value = tick;
    flow.forEach((m) => (m.visible = tick > 0 && tick < 1.05));
  };
  batch(wire);

  // Keep one shader variant throughout. A depth prepass just while dissolving
  // keeps the cable, face and small text from showing through their own surfaces.
  const depthMat = new T.MeshBasicMaterial({
    colorWrite: false,
    side: T.FrontSide,
  });
  function dissolve(...groups) {
    const meshes = [],
      unique = new Map();
    for (const part of groups)
      part.traverse((m) => {
        if (m.isMesh && !m.material.isShaderMaterial) meshes.push(m);
      });
    const occluders = [];
    for (const m of meshes) {
      if (!unique.has(m.material)) {
        const mat = m.material.clone();
        mat.transparent = true;
        mat.forceSinglePass = true;
        unique.set(m.material, mat);
      }
      m.material = unique.get(m.material);
      const occ = new T.Mesh(m.geometry, depthMat);
      m.add(occ);
      occ.visible = false;
      occluders.push(occ);
    }
    let previous = -1;
    return (v) => {
      if (previous === v) return;
      previous = v;
      for (const part of groups) part.visible = v > 0.0001;
      for (const mat of unique.values()) mat.opacity = v;
      for (const occ of occluders) occ.visible = v > 0.0001 && v < 0.9999;
    };
  }
  const showCord = dissolve(wire),
    showShell = dissolve(tray, lid, seal, fasteners);
  const oldPart = dissolve(relay),
    newPart = dissolve(replacement);
  const guideOpacity = (v) => {
    for (const { line } of threads) line.material.opacity = v;
  };
  return {
    root,
    body,
    tray,
    board,
    relay,
    replacement,
    attach,
    target,
    outline,
    outlineMat,
    screws,
    lid,
    seal,
    wire,
    updateScreen,
    showCord,
    showShell,
    oldPart,
    newPart,
    traceLegs,
    guideOpacity,
    updateLight,
  };
}
