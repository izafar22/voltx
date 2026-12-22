import * as T from "three";
// A black studio with long strip reflectors for a clean travelling highlight on the cable and housing.
export function studio(renderer, scene) {
  const env = new T.Scene();
  env.background = new T.Color(0.085, 0.099, 0.124);
  const card = (x, y, z, w, h, intensity, color) => {
    const p = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        color: new T.Color(color).multiplyScalar(intensity),
        side: T.DoubleSide,
      }),
    );
    p.position.set(x, y, z);
    p.lookAt(0, 0, 0);
    env.add(p);
  };
  card(-4, 4, 2.8, 2.85, 8.3, 4.8, 0xfffcf4);
  card(2.95, 6, -0.9, 7.8, 1.54, 6.1, 0xedf7ff);
  card(4.5, 1, -2, 1.08, 8.7, 8.5, 0xb7d9ff);
  card(-4, 1, -4, 2.1, 8, 4.7, 0xe0eaff);
  card(2.6, -4, 3, 5.8, 0.97, 1.4, 0xd2e9ff);
  card(-1.9, 0.7, 6, 0.64, 7.9, 1.64, 0xf6faff);
  const pmrem = new T.PMREMGenerator(renderer);
  let rad;
  try {
    rad = pmrem.fromScene(env, 0.025, 0.1, 50, { size: 128 });
  } finally {
    for (const o of env.children) {
      o.geometry.dispose();
      o.material.dispose();
    }
    pmrem.dispose();
  }
  scene.environment = rad.texture;
  scene.environmentIntensity = 0.72;
  const sun = (col, str, x, y, z) => {
    const l = new T.DirectionalLight(col, str);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  };
  const key = sun(0xfffbf5, 2.01, -4, 7, 6);
  const edge = sun(0xc8e3ff, 3.35, 6, 3, -3);
  const cool = sun(0xddecff, 0.47, 2, -1, 5);
  const hemi = new T.HemisphereLight(0xd3e3ff, 0xd1dcf2, 0.3);
  scene.add(hemi);
  const rim = new T.PointLight(0x7bffcb, 0, 3.55);
  scene.add(rim);
  const readyColor = new T.Color(0x58ffc1);
  return {
    dispose() {
      scene.environment = null;
      rad.dispose();
    },
    update(p) {
      scene.environmentRotation.y = -0.32 + 0.46 * p.exposure + 0.35 * p.macro;
      scene.environmentIntensity = 0.67;
      key.position.x = -4 + 1.68 * p.exposure - 1.48 * p.lean;
      cool.intensity = 0.31 + 0.16 * p.macro;
      edge.color.setHex(0xbfdfff).lerp(readyColor, 0.57 * p.ready);
      rim.position.set(0.82 - p.dx, -0.26 + p.dy, 1.28);
      rim.intensity = p.amber * 0.34 + p.green * 0.64;
      rim.color.setHex(p.green > 0 ? 0x35ffb6 : 0xffac42);
    },
  };
}
