import { createRenderer } from "./renderer";
import { clamp, gate, end, times, caseOpen, fromSlider, stops } from "./motion";

const reset = { pitch: 0, yaw: 0, zoom: 1, inspect: 0 };
const steps = [0, stops[1], gate, 15.81, end];
const chapter = (time) =>
  time < times[1]
    ? 0
    : time < times[2]
      ? 1
      : time <= gate
        ? 2
        : time < times[4]
          ? 3
          : 4;

// Only the model, range input and marker move per frame. Publish changes of
// state to React separately so the surrounding page doesn't re-render at 60 Hz.
export function mountViewer(canvas, { pin, slider, publish, failed }) {
  const renderer = createRenderer(canvas);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const phone = window.matchMedia("(max-width: 760px)");
  let idleTimer = 0,
    frame = 0,
    last = 0,
    visible = true,
    disposed = false;
  let time = 0,
    target = null,
    speed = 1,
    demo = false,
    open = false,
    state;
  const pose = { ...reset },
    aim = { ...reset };
  function update() {
    const step = chapter(time);
    const playing = target !== null;
    const inspect = !!aim.inspect;
    const complete = time === end;
    if (
      !state ||
      step !== state.step ||
      state.playing !== playing ||
      demo !== state.demo ||
      open !== state.open ||
      inspect !== state.inspect ||
      complete !== state.complete
    ) {
      state = { step, playing, demo, open, inspect, complete };
      publish(state);
    }
  }
  function request() {
    clearTimeout(idleTimer);
    if (!frame && !disposed && visible && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (target !== null) {
      const increment = dt * speed;
      if (Math.abs(target - time) <= increment) {
        time = target;
        target = null;
      } else time += Math.sign(target - time) * increment;
    }
    let moving = false;
    for (const key of Object.keys(aim)) {
      const amount = aim[key] - pose[key];
      if (reduced.matches || Math.abs(amount) < 0.0002) pose[key] = aim[key];
      else {
        pose[key] +=
          amount * (1 - Math.exp(-dt * (key === "inspect" ? 6 : 21)));
        moving = true;
      }
    }
    try {
      const marker = renderer.draw({
        ...pose,
        time,
        faultTime: demo || target !== null ? time : now / 1000,
        reducedMotion: reduced.matches,
        compact: demo && phone.matches,
      });
      const el = pin.current;
      if (el) {
        el.hidden = !marker.visible || marker.opacity < 0.2 || !!aim.inspect;
        if (!el.hidden) {
          el.style.left = marker.x + "px";
          el.style.top = marker.y + "px";
          el.style.opacity = String(marker.opacity);
        }
      }
      if (slider.current)
        slider.current.value = String(Math.round(caseOpen(time) * 100));
      update();
    } catch {
      failed();
      return;
    }
    if (target !== null || moving) request();
    else {
      last = 0;
      // Only refresh the idle LCD at a low cadence. Input still renders immediately.
      if (!demo && !reduced.matches) idleTimer = setTimeout(request, 64);
    }
  }
  function seek(to, animate = false, rate = 1) {
    target = null;
    speed = rate;
    if (animate && to !== time) target = to;
    else time = to;
    update();
    request();
  }
  function resetView() {
    // Normalize full turns before easing back to the front.
    pose.yaw = Math.atan2(Math.sin(pose.yaw), Math.cos(pose.yaw));
    Object.assign(aim, reset);
  }
  function play() {
    resetView();
    if (time === end) time = 0;
    seek(time < gate ? gate : end, true);
  }
  function select(step) {
    resetView();
    if (reduced.matches) {
      seek(steps[step]);
      return;
    }
    if (step === 1 && time < stops[1]) seek(stops[1], true, 1.25);
    else if (step === 2 && chapter(time) === 1) seek(gate, true, 1.4);
    else if (step === 3) {
      time = gate + 0.001;
      seek(end, true);
    } else if (step === 4) {
      time = times[4];
      seek(end, true);
    } else seek(steps[step]);
  }
  function visibility() {
    last = 0;
    if (!visible || document.hidden) {
      clearTimeout(idleTimer);
      cancelAnimationFrame(frame);
      frame = 0;
    } else request();
  }
  function motionChange() {
    if (reduced.matches) seek(demo ? time : open ? stops[1] : 0);
    else request();
  }
  const resize = new ResizeObserver(request);
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibility();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", visibility);
  canvas.addEventListener("webglcontextlost", failed);
  reduced.addEventListener("change", motionChange);
  request();
  return {
    resize: request,
    peek() {
      open = !open;
      resetView();
      seek(open ? stops[1] : 0, !reduced.matches, 1.45);
    },
    enter() {
      demo = true;
      resetView();
      if (reduced.matches) seek(time);
      else play();
    },
    exit() {
      demo = false;
      open = false;
      resetView();
      seek(0);
    },
    select,
    next() {
      const step = chapter(time);
      if (step === 4) {
        time = 0;
        if (reduced.matches) seek(0);
        else play();
      } else select(step + 1);
    },
    toggle() {
      if (target !== null) seek(time);
      else play();
    },
    scrub(value) {
      resetView();
      seek(fromSlider(value / 100));
    },
    rotate(dx, dy) {
      aim.yaw += dx;
      aim.pitch = clamp(aim.pitch + dy, -1.28, 1.28);
      aim.inspect = 0;
      seek(time);
    },
    zoom(amount) {
      aim.zoom = clamp(aim.zoom + amount, 0.72, 1.6);
      seek(time);
    },
    reset() {
      resetView();
      update();
      request();
    },
    inspect() {
      resetView();
      aim.inspect = 1;
      seek(time);
    },
    dispose() {
      disposed = true;
      clearTimeout(idleTimer);
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
      canvas.removeEventListener("webglcontextlost", failed);
      reduced.removeEventListener("change", motionChange);
      observer.disconnect();
      resize.disconnect();
      renderer.dispose();
    },
  };
}
