import { mountViewer } from "./viewer";
import { createRenderer } from "./renderer";
import { gate, end, faultBrightness } from "./motion";

jest.mock("./renderer", () => ({ createRenderer: jest.fn() }));

test("FAULT breathes smoothly over 2.4 seconds and stays steady with reduced motion", () => {
  expect(faultBrightness(0, false)).toBeCloseTo(0.7);
  expect(faultBrightness(1.2, false)).toBeCloseTo(1.9);
  expect(faultBrightness(2.4, false)).toBeCloseTo(0.7);
  for (const t of [0, 0.6, 1.2, 2.4]) expect(faultBrightness(t, true)).toBe(1);
});

// Drive the real timeline with a deterministic frame clock, without a GPU.
let viewer, frame, clock, visibility, state, canvas, renderer, failed;
const original = {};
function install(name, value) {
  original[name] = window[name];
  window[name] = value;
}
function advance(count) {
  for (let i = 0; i < count && frame; i++) {
    const tick = frame;
    frame = null;
    clock += 40;
    tick(clock);
  }
}

beforeEach(() => {
  clock = 0;
  frame = null;
  install("requestAnimationFrame", (tick) => {
    frame = tick;
    return 1;
  });
  install("cancelAnimationFrame", () => {
    frame = null;
  });
  install("matchMedia", () =>
    Object.assign(new EventTarget(), { matches: false }),
  );
  install(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  install(
    "IntersectionObserver",
    class extends window.ResizeObserver {
      constructor(callback) {
        super();
        visibility = (isIntersecting) => callback([{ isIntersecting }]);
      }
    },
  );
  canvas = document.createElement("canvas");
  renderer = { draw: jest.fn(() => ({ visible: false })), dispose: jest.fn() };
  createRenderer.mockReturnValue(renderer);
  failed = jest.fn();
  viewer = mountViewer(canvas, {
    pin: { current: null },
    slider: { current: null },
    publish: (next) => {
      state = next;
    },
    failed,
  });
});

afterEach(() => {
  viewer?.dispose();
  for (const [name, value] of Object.entries(original)) {
    if (value === undefined) delete window[name];
    else window[name] = value;
  }
});

test("idle glow redraws without advancing the journey and stops offscreen", () => {
  jest.useFakeTimers();
  try {
    advance(1);
    const first = renderer.draw.mock.calls.at(-1)[0];
    jest.advanceTimersByTime(80);
    advance(1);
    const next = renderer.draw.mock.calls.at(-1)[0];
    expect(next.time).toBe(0);
    expect(next.faultTime).toBeGreaterThan(first.faultTime);
    visibility(false);
    jest.advanceTimersByTime(100);
    expect(frame).toBeNull();
    visibility(true);
    advance(1);
    viewer.dispose();
    viewer = null;
    expect(jest.getTimerCount()).toBe(0);
  } finally {
    jest.useRealTimers();
  }
});

test("automatic playback waits for a demo decision and stops at the final test", () => {
  viewer.enter();
  advance(1000);
  expect(frame).toBeNull();
  expect(state).toMatchObject({ step: 2, playing: false, complete: false });
  expect(renderer.draw).toHaveBeenLastCalledWith(
    expect.objectContaining({ time: gate }),
  );
  viewer.next();
  advance(1000);
  expect(frame).toBeNull();
  expect(state).toMatchObject({ step: 4, playing: false, complete: true });
  expect(renderer.draw).toHaveBeenLastCalledWith(
    expect.objectContaining({ time: end }),
  );
  viewer.exit();
  advance(1);
  expect(state).toMatchObject({ demo: false, complete: false, step: 0 });
  expect(failed).not.toHaveBeenCalled();
});

test("offscreen time is ignored and a manual pause survives scrolling", () => {
  viewer.enter();
  advance(4);
  const last = renderer.draw.mock.calls.at(-1)[0].time;
  visibility(false);
  expect(frame).toBeNull();
  clock += 60000;
  visibility(true);
  advance(1);
  expect(renderer.draw).toHaveBeenLastCalledWith(
    expect.objectContaining({ time: last }),
  );
  viewer.toggle();
  visibility(false);
  visibility(true);
  advance(5);
  expect(state.playing).toBe(false);
  expect(frame).toBeNull();
});

test("closing the case reverses motion and leaving releases graphics and listeners", () => {
  viewer.peek();
  advance(20);
  viewer.peek();
  advance(100);
  expect(state).toMatchObject({ demo: false, open: false, playing: false });
  expect(renderer.draw).toHaveBeenLastCalledWith(
    expect.objectContaining({ time: 0 }),
  );
  viewer.enter();
  viewer.dispose();
  viewer = null;
  expect(frame).toBeNull();
  expect(renderer.dispose).toHaveBeenCalledTimes(1);
  canvas.dispatchEvent(new Event("webglcontextlost"));
  expect(failed).not.toHaveBeenCalled();
});
