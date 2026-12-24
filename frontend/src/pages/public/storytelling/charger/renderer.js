import * as T from "three";
import { makeUnit } from "./model.js";
import { studio } from "./light.js";
import { clamp, end, faultBrightness, pose, ramp, soft } from "./motion.js";

// The relay clones, cable prepasses and display modes share GPU resources.
function unitResources(root) {
  const textures = new Set(),
    materials = new Set(),
    geometries = new Set();
  root.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.material) {
      materials.add(object.material);
      if (object.material.map) textures.add(object.material.map);
    }
    if (object.userData.modes) {
      for (const map of Object.values(object.userData.modes)) textures.add(map);
    }
  });
  return {
    textures,
    dispose() {
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
      for (const texture of textures) texture.dispose();
    },
  };
}

// Supersample lower-density screens, with a fixed pixel budget for large displays.
const maxPixels = 9 * 1024 * 1024;
function resize(renderer, width, height, dpr) {
  const scale = Math.min(
    Math.max(2, dpr),
    Math.sqrt(maxPixels / (width * height)),
  );
  const w = Math.max(1, Math.round(width * scale)),
    h = Math.max(1, Math.round(height * scale));
  if (renderer.domElement.width !== w || renderer.domElement.height !== h) {
    renderer.setDrawingBufferSize(w, h, 1);
  }
}

function animateUnit(unit, lighting, center, p, t, yaw, pitch, brightness) {
  const {
    root,
    body,
    tray,
    board,
    relay,
    replacement,
    attach,
    outline,
    outlineMat,
    screws,
    lid,
    seal,
    wire,
  } = unit;
  root.rotation.set(pitch, yaw, 0, "YXZ");
  body.rotation.set(p.pitch, p.yaw, p.roll, "ZXY");
  center.set(2.12, 0, 0).applyEuler(body.rotation);
  body.position.copy(center).multiplyScalar(1 - p.center);
  body.position.y += p.dy;
  body.position.x -= p.dx;
  const apart = 1.17 * p.view;
  const trayX = -1.54 * p.split - apart,
    trayZ = -1.73 * p.split;
  tray.position.set(trayX, 0, trayZ);
  board.position.set(0, 0, -0.066 + 0.066 * p.split);
  board.rotation.y = -0.122 * p.shell;
  board.visible = p.shell > 0.0003 || p.split > 0.0003;
  lid.position.set(1.47 * p.shell + apart, 0.026 * p.shell, 1.96 * p.depth);
  lid.rotation.y = -0.119 * p.shell;
  seal.position.set(trayX + 0.54 * p.seal, 0, trayZ + 0.51 * p.seal);
  screws.forEach((s, i) => {
    const d = p.screws[i];
    s.position.z = 0.018 + 1.32 * d;
    s.position.x = (i > 1 ? 1 : -1) * 0.73 + d * 0.51 + apart;
    s.rotation.z = 9.42 * d;
  });
  wire.position.set(-0.39 * p.unplug, -0.08 * p.unplug, -1.41 * p.unplug);
  unit.showCord(1 - ramp(p.unplug, 0.001, 0.967));
  unit.showShell(1 - ramp(p.view, 0, 0.655));
  // Lateral drift and roll happen after the relay has cleared its pins.
  function moveRelay(o, up, away, dir) {
    const side = soft(up);
    o.position.copy(attach);
    o.position.z += 1.42 * up + 0.46 * away;
    o.position.x += 0.49 * side + 0.37 * away;
    o.position.y += 0.165 * side + dir * 1.56 * away;
    o.rotation.set(
      -0.32 * side + dir * 0.13 * away,
      -0.82 * side + 0.31 * dir * away,
      -0.105 * side - 0.09 * dir * away,
    );
  }
  moveRelay(relay, p.lift, p.exit, 1);
  moveRelay(replacement, 1 - p.seat, 1 - p.enter, -1);
  unit.oldPart(1 - ramp(p.exit, 0.05, 0.85));
  unit.newPart(ramp(p.enter, 0.15, 0.95));
  const guide =
    ramp(p.lift, 0.03, 0.51) -
    ramp(p.exit, 0, 0.22) +
    (ramp(p.enter, 0.76, 1) - ramp(p.seat, 0.5, 0.96));
  unit.traceLegs(guide > 0.001 ? (p.exit < 0.5 ? relay : replacement) : null);
  unit.guideOpacity(0.72 * guide);
  outline.visible = p.amber + p.green > 0.001;
  outlineMat.opacity = (p.amber + p.green) * 0.92;
  outlineMat.color.setHex(p.green > 0 ? 0x00f696 : 0xffb043);
  unit.updateScreen(
    t < 24.55 ? "error" : t < 27.46 ? "test" : "ready",
    p.test,
    brightness,
  );
  unit.updateLight(p.signal);
  lighting.update(p);
}

const hiddenPin = { x: 0, y: 0, visible: false, opacity: 0 };

// One renderer owns a single canvas. The caller controls playback and scheduling.
export function createRenderer(canvas) {
  const options = {
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
  };
  const context = canvas.getContext("webgl2", options);
  if (!context) throw new Error("The charger preview requires WebGL 2.");
  const renderer = new T.WebGLRenderer({ canvas, context, ...options });
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-6, 6, 5, -5, 0.1, 80);
  cam.position.set(0, 0, 27);
  const projected = new T.Vector3(),
    center = new T.Vector3();
  let unit,
    lighting,
    resources,
    disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    resources?.dispose();
    lighting?.dispose();
    scene.clear();
    renderer.dispose();
  }

  try {
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    lighting = studio(renderer, scene);
    unit = makeUnit();
    scene.add(unit.root);
    resources = unitResources(unit.root);
    unit.updateScreen("error", 0);
    for (const texture of resources.textures) renderer.initTexture(texture);
  } catch (error) {
    dispose();
    throw error;
  }

  function draw({
    time = 0,
    faultTime = time,
    yaw = 0,
    pitch = 0,
    zoom = 1,
    inspect = 0,
    compact = false,
    reducedMotion = false,
  }) {
    if (disposed) return hiddenPin;
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return hiddenPin;
    const dpr = window.devicePixelRatio || 1;
    resize(renderer, width, height, dpr);
    const aspect = width / height;
    const t = clamp(time, 0, end);
    const p = pose(t, clamp(inspect), aspect);
    // Leave space for the technician on phones, then center the open assembly.
    const shift = compact ? 0.105 * (1 - p.center) : 0;
    cam.left = -5 * aspect;
    cam.right = 5 * aspect;
    cam.zoom = (10 * zoom) / (p.span * (1 + 1.52 * shift));
    cam.position.x = (-shift * 10 * aspect) / cam.zoom;
    cam.updateProjectionMatrix();
    animateUnit(unit, lighting, center, p, t, yaw, pitch,
      faultBrightness(faultTime, reducedMotion),
    );
    renderer.render(scene, cam);

    // Project the relay into local CSS pixels only while its front face is visible.
    if (p.pin <= 0.001 || Math.cos(yaw) <= 0.4 || Math.abs(pitch) >= 0.83)
      return hiddenPin;
    projected
      .copy(unit.target)
      .applyMatrix4(unit.board.matrixWorld)
      .project(cam);
    const x = Math.round(((projected.x + 1) * width * dpr) / 2) / dpr;
    const y = Math.round(((1 - projected.y) * height * dpr) / 2) / dpr;
    return {
      x,
      y,
      visible: x >= 8 && x <= width - 6 && y >= 8 && y <= height - 10,
      opacity: p.pin,
    };
  }
  return { draw, dispose };
}
