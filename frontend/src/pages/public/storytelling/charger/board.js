import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const W = 1.72,
  H = 4.32,
  Z = 0.064,
  rx = 0.395,
  ry = -0.405,
  tau = Math.PI * 2;
const holes = [
  [-0.73, 2.03],
  [0.73, 2.03],
  [-0.73, -2.03],
  [0.73, -2.03],
];
const silk = "#ebfff5";

function texture(w, h, paint) {
  if (typeof document === "undefined") return null;
  const sheet = document.createElement("canvas");
  sheet.width = w;
  sheet.height = h;
  const c = sheet.getContext("2d");
  if (!c) return null;
  paint(c);
  const map = new THREE.CanvasTexture(sheet);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

function solderMask(c) {
  // Artwork and contact shadows share the actual XY component layout.
  c.translate(430, 1080);
  c.scale(500, -500);
  c.fillStyle = "#085547";
  c.fillRect(-W / 2, -H / 2, W, H);
  c.lineJoin = "round";
  c.lineCap = "round";
  function path(points, width, color) {
    c.lineWidth = width;
    c.strokeStyle = color;
    c.beginPath();
    for (let i = 0; i < points.length; i += 2)
      c.lineTo(points[i], points[i + 1]);
    c.stroke();
  }
  function via(x, y, r = 0.017) {
    for (const [f, t] of [
      ["#042e2a", 1.3],
      ["#dca55c", 1],
      ["#fce3a8", 0.76],
      ["#00221d", 0.58],
    ]) {
      c.fillStyle = f;
      c.beginPath();
      c.arc(x, y, r * t, 0, tau);
      c.fill();
    }
  }
  function trace(points, w = 0.012, color = "#38957a") {
    path(points, w + 0.007, "#023e36");
    path(points, w, color);
    via(points[0], points[1]);
    via(points.at(-2), points.at(-1));
  }
  function outline(x, y, w, h) {
    c.strokeStyle = silk;
    c.lineWidth = 0.006;
    c.strokeRect(x - w / 2, y - h / 2, w, h);
  }
  function text(x, y, t, sz = 0.056) {
    c.save();
    c.translate(x, y);
    c.scale(1, -1);
    c.fillStyle = silk;
    c.font = "bold " + sz * 1000 + "px monospace";
    c.scale(0.001, 0.001);
    c.fillText(t, 0, 0);
    c.restore();
  }
  function shadow(x, y, w, h) {
    c.save();
    c.translate(x + 0.015, y - 0.02);
    c.scale(w / 2 + 0.066, h / 2 + 0.063);
    const grad = c.createRadialGradient(0, 0, 0.32, 0, 0, 1.2);
    grad.addColorStop(0, "#010f0fed");
    grad.addColorStop(0.57, "#010f0fbb");
    grad.addColorStop(1, "#010f0f00");
    c.fillStyle = grad;
    c.fillRect(-1.2, -1.2, 2.4, 2.4);
    c.restore();
  }
  for (const x of [-1, 1]) {
    trace(
      [x * 0.4, 1.86, x * 0.4, 1.68, x * 0.535, 1.545, x * 0.535, 1.28],
      0.07,
    );
    trace(
      [
        x * 0.59,
        1.91,
        x * 0.754,
        1.746,
        x * 0.754,
        0.72,
        x * 0.594,
        0.56,
        x * 0.594,
        0.23,
      ],
      0.052,
    );
    trace(
      [
        x * 0.36,
        -1.86,
        x * 0.67,
        -1.55,
        x * 0.67,
        -1.265,
        x * 0.49,
        -1.085,
        x * 0.49,
        -0.83,
      ],
      0.067,
    );
    path([x * 0.82, 1.85, x * 0.82, -1.85], 0.005, silk);
    for (let j = 0; j < 29; j++) via(x * 0.788, 1.78 - 0.126 * j, 0.011);
  }
  for (let j = 0; j < 5; j++) {
    const d = j * 0.036;
    trace(
      [
        -0.635 + d,
        0.752,
        -0.635 + d,
        0.59,
        -0.392 + d,
        0.347,
        -0.392 + d,
        0.136,
      ],
      0.013,
    );
    trace(
      [
        -0.065,
        0.88 + d,
        -0.065,
        0.38 + d,
        0.07,
        0.245 + d,
        0.38 + d,
        0.245 + d,
        0.528 + d,
        0.097 + d,
      ],
      0.012,
    );
    trace(
      [
        -0.13,
        -0.31 + 0.053 * j,
        0.035,
        -0.31 + 0.053 * j,
        0.12,
        -0.225 + 0.053 * j,
        0.425,
        -0.225 + 0.053 * j,
      ],
      0.014,
    );
    trace(
      [
        -0.53 + d,
        -0.455,
        -0.53 + d,
        -0.72 - d,
        -0.35 + d,
        -0.9 - d,
        -0.35 + d,
        -1.16,
      ],
      0.013,
    );
    trace(
      [
        -0.69 + d,
        -0.39,
        -0.69 + d,
        -0.871 - d,
        -0.548 + d,
        -1.013 - d,
        -0.548 + d,
        -1.65,
      ],
      0.012,
    );
    trace(
      [
        0.11 + d,
        -0.8,
        0.11 + d,
        -1.14 - d,
        0.4 + d,
        -1.43 - d,
        0.4 + d,
        -1.688,
      ],
      0.014,
    );
    trace(
      [-0.59, 1.66 + d, -0.33, 1.66 + d, -0.23, 1.56 + d, -0.23, 1.34],
      0.014,
    );
  }
  for (let i = 0; i < 11; i++) {
    via(-0.66 + i * 0.115, -1.661, 0.016);
    via(-0.68 + i * 0.124, 0.455, 0.012);
  }
  for (const [x, y] of holes) {
    c.beginPath();
    c.arc(x, y, 0.103, 0, tau);
    c.strokeStyle = silk;
    c.lineWidth = 0.006;
    c.stroke();
  }
  for (const [x, y, w, h] of [
    [0, 1.886, 1.14, 0.35],
    [0, -1.892, 1.14, 0.35],
    [rx, ry, 0.722, 0.94],
    [-0.411, -0.16, 0.52, 0.52],
    [0.345, 0.68, 0.666, 0.23],
    [-0.423, -0.694, 0.385, 0.126],
    [-0.286, -1.362, 0.76, 0.242],
    [0.31, 1.224, 0.69, 0.685],
  ]) {
    outline(x, y, w + 0.036, h + 0.036);
    if (x !== rx) shadow(x, y, w, h);
  }
  for (const x of [-0.535, -0.17])
    for (const y of [1.405, 1.004]) {
      c.beginPath();
      c.arc(x, y, 0.174, 0, tau);
      c.strokeStyle = silk;
      c.lineWidth = 0.007;
      c.stroke();
      shadow(x, y, 0.34, 0.34);
    }
  text(-0.67, 0.79, "C4       C5");
  text(-0.67, 1.605, "C2       C3");
  text(-0.703, 0.144, "U2");
  text(-0.695, -0.524, "Y1");
  text(0.095, 0.105, "K1  RELAY", 0.063);
  text(-0.727, -1.175, "F1");
  text(0.134, -1.267, "D4");
  text(0.53, 1.61, "L1");
  text(-0.415, 2.093, "AC IN            CN1", 0.064);
  text(-0.415, -2.135, "OUTPUT           CN2", 0.064);
  text(-0.26, -1.565, "EVSE CTRL", 0.067);
  text(0.24, -0.63, "K1", 0.076);
  path([0.161, -0.37, 0.161, -0.516, 0.285, -0.516], 0.01, silk);
  path([0.285, -0.516, 0.481, -0.42], 0.01, silk);
  path([0.536, -0.516, 0.633, -0.516, 0.633, -0.37], 0.01, silk);
  outline(0.397, -0.27, 0.324, 0.104);
  for (const x of [0.259, 0.348, 0.437])
    path([x, -0.304, x + 0.06, -0.232], 0.007, silk);
  for (let i = 0; i < 12; i++) {
    const x = -0.567 + (i % 6) * 0.087,
      y = -0.933 - Math.floor(i / 6) * 0.113;
    shadow(x, y, 0.056, 0.084);
  }
}

export function makeBoard() {
  const group = new THREE.Group(),
    relay = new THREE.Group();
  group.name = "Illustrative control PCB";
  relay.name = "Switching relay";
  relay.position.set(rx, ry, Z + 0.006);
  group.add(relay);
  const batches = new Map();
  function mat(color, metalness = 0.05, roughness = 0.42, map = null) {
    return new THREE.MeshStandardMaterial({ color, metalness, roughness, map });
  }
  const silver = mat(0xc7d6dc, 0.72, 0.31),
    copper = mat(0xe6792b, 0.76, 0.29),
    gold = mat(0xe8b452, 0.71, 0.26),
    body = mat(0x171e26, 0.12, 0.42),
    chip = mat(0x242a30, 0.11, 0.54),
    ceramic = mat(0xe1d7c3),
    blue = mat(0x1e4058),
    oxide = mat(0x133b34),
    yellow = mat(0xe9af3d),
    black = mat(0x080d10);
  let parent = group;
  function add(g, m, x, y, z, ax = 0, ay = 0, az = 0) {
    if (g.index) g = g.toNonIndexed();
    if (ax || ay || az)
      g.applyMatrix4(
        new THREE.Matrix4().makeRotationFromEuler(
          new THREE.Euler(ax, ay, az, "ZYX"),
        ),
      );
    g.translate(x, y, z);
    if (!batches.has(parent)) batches.set(parent, new Map());
    const list = batches.get(parent);
    if (!list.has(m)) list.set(m, []);
    list.get(m).push(g);
  }
  function box(m, x, y, z, w, h, d, r = 0, turn = 0) {
    add(
      r
        ? new RoundedBoxGeometry(w, h, d, 1, r)
        : new THREE.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
      0,
      0,
      turn,
    );
  }
  function cap(m, x, y, z, r, d) {
    add(new THREE.CylinderGeometry(r, r, d, 28), m, x, y, z, Math.PI / 2);
  }
  function plate(m, x, y, z, w, h) {
    add(new THREE.PlaneGeometry(w, h), m, x, y, z);
  }
  const shape = new THREE.Shape(),
    a = W / 2,
    b = H / 2,
    r = 0.085;
  shape.moveTo(-a + r, -b);
  shape.lineTo(a - r, -b);
  shape.quadraticCurveTo(a, -b, a, -b + r);
  shape.lineTo(a, b - r);
  shape.quadraticCurveTo(a, b, a - r, b);
  shape.lineTo(-a + r, b);
  shape.quadraticCurveTo(-a, b, -a, b - r);
  shape.lineTo(-a, -b + r);
  shape.quadraticCurveTo(-a, -b, -a + r, -b);
  for (const [x, y] of holes) {
    const cut = new THREE.Path();
    cut.absarc(x, y, 0.056, 0, tau, true);
    shape.holes.push(cut);
    add(new THREE.RingGeometry(0.056, 0.092, 28), gold, x, y, Z + 0.001);
  }
  const slab = new THREE.ExtrudeGeometry(shape, {
    depth: Z,
    bevelEnabled: false,
    curveSegments: 12,
  });
  add(slab, oxide, 0, 0, 0);
  const mask = new THREE.ShapeGeometry(shape, 12),
    p = mask.attributes.position;
  for (let i = 0; i < p.count; i++)
    mask.attributes.uv.setXY(i, p.getX(i) / W + 0.5, p.getY(i) / H + 0.5);
  const ink = texture(860, 2160, solderMask);
  add(mask, mat(ink ? 0xffffff : 0x0b584c, 0.18, 0.48, ink), 0, 0, Z + 0.0005);
  // Screw terminals and plated wire entries.
  for (const dir of [-1, 1]) {
    const y = dir * 1.885;
    box(black, 0, y, 0.092, 1.1, 0.327, 0.055);
    for (const [i, x] of [-0.36, 0, 0.36].entries()) {
      box(i === 1 ? blue : ceramic, x, y, 0.222, 0.348, 0.338, 0.29, 0.019);
      cap(black, x, y, 0.367, 0.118, 0.009);
      cap(gold, x, y, 0.376, 0.094, 0.022);
      cap(silver, x, y, 0.388, 0.082, 0.011);
      box(chip, x, y, 0.395, 0.158, 0.024, 0.004, 0, 0.65 + dir * i);
      box(black, x, y + dir * 0.168, 0.2, 0.206, 0.012, 0.135);
      box(copper, x, y + dir * 0.175, 0.206, 0.143, 0.007, 0.08);
    }
  }
  for (const x of [-0.535, -0.17])
    for (const y of [1.405, 1.004]) {
      cap(black, x, y, 0.092, 0.163, 0.044);
      cap(blue, x, y, 0.238, 0.155, 0.302);
      cap(body, x, y, 0.389, 0.153, 0.015);
      cap(silver, x, y, 0.399, 0.131, 0.008);
      for (let j = 0; j < 3; j++)
        box(chip, x, y, 0.404, 0.219, 0.006, 0.002, 0, (Math.PI * j) / 3);
      add(
        new THREE.RingGeometry(0.126, 0.152, 16, 1, 0, 1.1),
        ceramic,
        x,
        y,
        0.4,
      );
    }
  // Copper winding follows a continuous helix around the ferrite ring.
  add(new THREE.TorusGeometry(0.229, 0.084, 12, 40), body, 0.338, 1.218, 0.213);
  const wire = [];
  for (let j = 0; j <= 720; j++) {
    const u = (tau * j) / 720,
      v = 26 * u,
      d = 0.229 + 0.098 * Math.cos(v);
    wire.push(
      new THREE.Vector3(d * Math.cos(u), d * Math.sin(u), 0.098 * Math.sin(v)),
    );
  }
  add(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(wire),
      600,
      0.015,
      6,
      true,
    ),
    copper,
    0.338,
    1.218,
    0.213,
  );
  box(yellow, 0.345, 0.68, 0.201, 0.656, 0.217, 0.266, 0.018);
  box(chip, 0.345, 0.68, 0.336, 0.326, 0.012, 0.002);
  // Fine-pitch controller and perimeter leads.
  const cx = -0.411,
    cy = -0.16;
  box(black, cx, cy, 0.145, 0.443, 0.443, 0.118, 0.016);
  box(chip, cx, cy, 0.204, 0.395, 0.395, 0.015, 0.007);
  cap(silver, cx - 0.158, cy + 0.158, 0.212, 0.017, 0.002);
  for (const dir of [-1, 1])
    for (let j = 0; j < 9; j++) {
      const d = (j - 4) * 0.042;
      box(silver, cx + dir * 0.246, cy + d, 0.102, 0.09, 0.02, 0.044);
      box(silver, cx + d, cy + dir * 0.246, 0.102, 0.02, 0.09, 0.044);
    }
  box(body, -0.422, -0.694, 0.11, 0.4, 0.137, 0.079, 0.035);
  box(silver, -0.422, -0.694, 0.165, 0.372, 0.112, 0.059, 0.027);
  const chipPrint = texture(256, 256, (c) => {
    c.fillStyle = "#20262a";
    c.fillRect(0, 0, 256, 256);
    c.fillStyle = "#dce4e8";
    c.textAlign = "center";
    c.font = "800 83px Manrope";
    c.fillText("MCU", 128, 159, 232);
  });
  if (chipPrint)
    plate(mat(0xffffff, 0.1, 0.58, chipPrint), cx, cy, 0.213, 0.288, 0.288);
  function smd(x, y, base, i) {
    box(silver, x, y, 0.085, 0.054, 0.102, 0.028);
    box(i % 3 ? base : ceramic, x, y, 0.103, 0.056, 0.061, 0.034, 0.004);
  }
  for (let j = 0; j < 12; j++) {
    smd(-0.574 + (j % 6) * 0.087, -0.937 - Math.floor(j / 6) * 0.123, chip, j);
    smd(-0.607 + (j % 6) * 0.089, 0.654 - Math.floor(j / 6) * 0.126, blue, j);
  }
  for (let j = 0; j < 6; j++) smd(0.025 + 0.113 * j, -1.075, chip, j);
  // Ceramic cartridge, metal end caps and clips.
  for (const [x, len, rad, material] of [
    [-0.286, 0.59, 0.077, ceramic],
    [-0.577, 0.125, 0.086, silver],
    [0.005, 0.125, 0.086, silver],
  ]) {
    add(
      new THREE.CylinderGeometry(rad, rad, len, 24),
      material,
      x,
      -1.362,
      0.19,
      0,
      0,
      Math.PI / 2,
    );
  }
  for (const x of [-0.565, -0.008])
    box(gold, x, -1.362, 0.118, 0.08, 0.189, 0.101);
  for (const x of [0.295, 0.552]) {
    cap(body, x, -1.414, 0.199, 0.104, 0.258);
    cap(silver, x, -1.414, 0.332, 0.091, 0.008);
    box(chip, x, -1.414, 0.337, 0.114, 0.008, 0.003, 0, Math.PI / 4);
  }
  // Plated sockets remain on the PCB when the relay is lifted.
  for (const x of [-0.244, 0.244])
    for (const y of [-0.329, 0.329]) {
      cap(gold, x + rx, y + ry, 0.072, 0.06, 0.013);
      cap(black, x + rx, y + ry, 0.08, 0.031, 0.005);
    }
  parent = relay;
  for (const x of [-0.244, 0.244])
    for (const y of [-0.329, 0.329]) cap(silver, x, y, 0.039, 0.024, 0.076);
  box(black, 0, 0, 0.075, 0.682, 0.86, 0.083, 0.022);
  box(chip, 0, 0, 0.225, 0.682, 0.86, 0.285, 0.022);
  box(yellow, 0, 0.322, 0.369, 0.58, 0.061, 0.005, 0.002);
  const relayPrint = texture(640, 670, (c) => {
    c.fillStyle = "#151c22";
    c.fillRect(0, 0, 640, 670);
    c.textAlign = "center";
    c.fillStyle = "#ffffff";
    c.font = "800 192px Manrope";
    c.fillText("RELAY", 320, 217, 576);
    c.fillStyle = "#e2e8eb";
    c.font = "700 111px Manrope";
    c.fillText("K1", 320, 365);
    c.lineWidth = 18;
    c.lineJoin = "round";
    c.strokeStyle = "#c9d9e2";
    c.beginPath();
    c.moveTo(31, 519);
    c.lineTo(254, 519);
    c.lineTo(414, 431);
    c.moveTo(443, 519);
    c.lineTo(609, 519);
    c.stroke();
    for (const x of [254, 443]) {
      c.beginPath();
      c.arc(x, 519, 19, 0, tau);
      c.fill();
    }
  });
  if (relayPrint)
    plate(mat(0xffffff, 0, 0.81, relayPrint), 0, -0.056, 0.369, 0.588, 0.616);
  for (const [object, parts] of batches)
    for (const [material, geometries] of parts) {
      const geometry =
        geometries.length === 1
          ? geometries[0]
          : mergeGeometries(geometries, false);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = mesh.receiveShadow = true;
      object.add(mesh);
    }
  return { group, relay, target: new THREE.Vector3(rx, ry, 0.439) };
}
