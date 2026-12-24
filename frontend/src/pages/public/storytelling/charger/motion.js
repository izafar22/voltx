export const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)),
  mix = (a, b, t) => a + (b - a) * t;
// Use journey time so pausing and hiding the viewer also hold the LCD.
export function faultBrightness(seconds, reducedMotion) {
  if (reducedMotion) return 1;
  return 1.3 - 0.6 * Math.cos((2 * Math.PI * seconds) / 2.4);
}

export const soft = (t) => {
  t = clamp(t);
  return t * t * t * (10 + t * (-15 + 6 * t));
};
export const ramp = (t, a, b) => soft((t - a) / (b - a));
// A continuous dolly with a constant-speed middle and zero velocity and acceleration at rest.
export function glide(t, a, b, r = 0.32) {
  const v = clamp((t - a) / (b - a)),
    u = Math.min(v, 1 - v),
    x = u / r;
  const y = (u < r ? r * x * x * x * (1 - 0.5 * x) : u - 0.5 * r) / (1 - r);
  return v > 0.5 ? 1 - y : y;
}
export const stops = [0, 6.75, 11.2, 11.2, 20.45],
  times = [0, 4.3, 8.6, 11.2, 20.45, 28.6],
  gate = 11.2,
  end = 28.6;
export const caseOpen = (t) =>
  clamp((t - 0.84) / 5.91) * (1 - clamp((t - 21.18) / 5.52));
export const fromSlider = (v) => 0.84 + 5.91 * v;
export function pose(t, inspect, aspect) {
  const g = (a, b, r) => glide(t, a, b, r),
    s = (a, b) => ramp(t, a, b);
  const unplug = g(0.96, 3.3) - g(24.3, 26.57);
  const center = g(1.22, 4.24) - g(23.27, 26.33);
  const shell = g(2.43, 5.94) - g(21.48, 24.87);
  const split = g(3.09, 6.53) - g(21.26, 24.13);
  const depth = g(2.05, 5.01) - g(22.32, 25.25);
  const reveal = g(0.03, 4.44),
    orbit = g(4.14, 11.2, 0.42),
    settle = g(20.36, 25.15),
    final = g(24.32, 28.58, 0.42);
  const macro = g(11.2, 14.55, 0.41) - g(19.19, 22.82, 0.41);
  const isolate = g(11.2, 14.12) - g(19.73, 22.76);
  const lean = g(12.42, 16.3) - g(16.95, 21.0);
  const lift = g(13.66, 15.72, 0.4),
    exit = g(15.86, 17.46, 0.4),
    enter = g(16.6, 18.05, 0.4),
    seat = g(18.16, 20.04, 0.4);
  const view = 1 - (1 - isolate) * (1 - inspect);
  const pan = 1 - (1 - macro) * (1 - inspect);
  const sweep = g(11.2, 14.87) - g(18.86, 23.75);
  const push = g(0.0, 3.55) - g(23.74, 27.52);
  // Compose scale in logarithmic space for constant optical speed.
  const wide = Math.max(10.18 - 0.61 * push - 0.32 * final, 8.61 / aspect);
  const open = Math.max(
    7.76 - 0.42 * orbit + 0.31 * settle,
    (9.34 - 0.4 * orbit) / aspect,
  );
  const close = Math.max(3.38, 0.1 + 4.02 / aspect);
  const travel = mix(wide, open, center);
  const span = Math.exp(
    mix(
      mix(Math.log(travel), Math.log(close), macro),
      Math.log(Math.max(3.52, 3.22 / aspect)),
      inspect,
    ),
  );
  const pitch =
    -0.18 +
    0.086 * reveal -
    0.149 * depth +
    0.068 * orbit +
    0.064 * sweep -
    0.122 * lean +
    0.04 * final;
  const yaw =
    -0.34 +
    0.52 * reveal +
    0.46 * depth -
    0.214 * orbit +
    0.05 * sweep +
    0.164 * lean +
    0.08 * settle -
    0.275 * final;
  const roll =
    -0.143 +
    0.074 * reveal -
    0.126 * split +
    0.132 * orbit +
    0.038 * sweep -
    0.088 * lean -
    0.053 * settle +
    0.024 * final;
  const amber = s(5.31, 6.43) - s(12.47, 13.96),
    green = s(19.57, 20.12) - s(21.53, 22.7);
  return {
    unplug,
    center,
    shell,
    split,
    depth,
    macro,
    view,
    pan,
    lean,
    lift,
    exit,
    enter,
    seat,
    span,
    pitch: mix(pitch, -0.097, inspect),
    yaw: mix(yaw, 0.278, inspect),
    roll: mix(roll, -0.064, inspect),
    dx: mix(0.498 * macro + 0.36 * lean, 0.53, inspect),
    dy: mix(0.05 + 0.26 * macro, 0.38, inspect),
    amber,
    green,
    ready: s(27.43, 28.22),
    test: s(24.55, 27.48),
    signal: (t - 25.79) / 1.96,
    seal: g(2.87, 6.21) - g(21.46, 24.51),
    screws: [0, 0.11, 0.2, 0.29].map(
      (lag) => g(2.98 + lag, 5.04 + lag) - g(22.29 + lag, 24.14 + lag),
    ),
    pin: Math.max(
      s(5.9, 6.55) - s(11.2, 11.81),
      s(20.02, 20.67) - s(21.48, 22.19),
    ),
    exposure: g(0.1, 6.64) - g(19.6, 28.5),
  };
}
