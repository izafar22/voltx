import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Maximize,
  Minus,
  Pause,
  Play,
  Plus,
  Rotate3D,
  RotateCcw,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { WorkshopGlass } from "./WorkshopGlass";
import "./HomeHero.css";

const chapters = [
  [
    "Assess",
    "Charger won’t",
    "start?",
    "We check the plug, cable and control unit to find out why charging stopped.",
    "Open the charger",
  ],
  [
    "Diagnose",
    "Find the",
    "fault.",
    "In this example, a worn relay interrupts power to the car. Select the highlighted part for a closer look.",
    "See the next step",
  ],
  [
    "Approve",
    "You decide",
    "what’s next.",
    "We explain the fault and share an estimate. Work starts only when you approve it.",
    "Approve demo repair",
  ],
  [
    "Repair",
    "Replace the",
    "relay.",
    "In this example we replace the worn relay. You can opt in to WhatsApp updates as work progresses.",
    "See the test",
  ],
  [
    "Test",
    "Test before",
    "return.",
    "We reassemble the charger, check its performance and share the results before arranging its return.",
    "Replay the journey",
  ],
];

const initial = {
  step: 0,
  demo: false,
  open: false,
  playing: false,
  inspect: false,
  complete: false,
};
const turns = {
  ArrowLeft: [-0.22, 0],
  ArrowRight: [0.22, 0],
  ArrowDown: [0, 0.18],
  ArrowUp: [0, -0.18],
};
export function HomeHero({ children, booking, services }) {
  const canvas = useRef(null),
    pin = useRef(null),
    closeDetails = useRef(null),
    slider = useRef(null);
  const back = useRef(null),
    start = useRef(null),
    preview = useRef(null);
  const viewer = useRef(null),
    drag = useRef(null),
    mounted = useRef(false);
  const [status, setStatus] = useState("static");
  const [scene, setScene] = useState(initial);
  const { step, demo, open, playing, inspect, complete } = scene;
  const [name, first, second, description, next] = chapters[step];
  const busy = status === "loading",
    inactive = status === "unavailable";
  const interactive = status === "ready";
  const posterGlow = useRef(null);
  useEffect(() => {
    const glow = posterGlow.current;
    if (!glow || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      glow.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
    });
    observer.observe(glow);
    return () => observer.disconnect();
  }, [interactive]);

  const wasDemo = useRef(false);
  const autoEntry = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, []);
  useEffect(() => {
    viewer.current?.resize();
    if (wasDemo.current === demo) return;
    wasDemo.current = demo;
    // Only a manual start should move focus or scroll the page.
    if (autoEntry.current) {
      autoEntry.current = false;
      if (demo) return;
    }
    if (!viewer.current) return; // A graphics failure is not a manual exit.
    const focus = demo ? back.current : start.current || preview.current;
    focus?.focus({ preventScroll: true });
    const rect = preview.current.getBoundingClientRect();
    if (rect.top < 0 || (demo && rect.bottom > window.innerHeight))
      preview.current.scrollIntoView({ block: "start" });
  }, [demo]);
  useEffect(() => {
    if (inspect) closeDetails.current?.focus({ preventScroll: true });
  }, [inspect]);
  function fail() {
    viewer.current?.dispose();
    viewer.current = null;
    setScene(initial);
    setStatus("unavailable");
  }
  const mount = useCallback((mountViewer) => {
    viewer.current = mountViewer(canvas.current, {
      pin,
      slider,
      publish: setScene,
      failed: fail,
    });
    setStatus("ready");
  }, []);

  // Keep the first paint static. A visitor's actions always take priority,
  // including while the optional renderer is downloading.
  useEffect(() => {
    if (status !== "static" || !window.matchMedia) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = navigator.connection;
    // Input can precede React attaching the event listeners.
    if (motion.matches || connection?.saveData ||
        navigator.userActivation?.hasBeenActive ||
        document.activeElement !== document.body) return;
    let cancelled = false;
    let timer;
    const cancel = () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    const eligible = () => {
      if (cancelled || document.hidden || motion.matches || connection?.saveData || pending.current ||
          viewer.current || !preview.current) return false;
      const rect = preview.current.getBoundingClientRect();
      return rect.top >= 0 && rect.top < window.innerHeight / 2;
    };
    const schedule = () => {
      if (cancelled) return;
      timer = window.setTimeout(async () => {
        if (!eligible()) return;
        try {
          const { mountViewer } = await import("./charger/viewer");
          if (!eligible()) return;
          mount(mountViewer);
          autoEntry.current = true;
          viewer.current.enter();
        } catch {
          autoEntry.current = false;
          if (!cancelled) fail();
        }
      }, 4000);
    };
    const onConnectionChange = () => {
      if (connection.saveData) cancel();
    };
    connection?.addEventListener?.("change", onConnectionChange);
    const events = ["pointerdown", "keydown", "focusin", "scroll", "wheel"];
    events.forEach((event) => window.addEventListener(event, cancel, { capture: true, passive: true }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancel();
      connection?.removeEventListener?.("change", onConnectionChange);
      window.removeEventListener("load", schedule);
      events.forEach((event) => window.removeEventListener(event, cancel, true));
    };
  }, [mount, status]);

  const pending = useRef(null);
  async function run(action) {
    if (inactive) return;
    if (viewer.current) {
      action(viewer.current);
      return;
    }
    if (pending.current) return;
    pending.current = action;
    setStatus("loading");
    try {
      const { mountViewer } = await import("./charger/viewer");
      if (!mounted.current) return;
      mount(mountViewer);
      pending.current(viewer.current);
    } catch {
      if (mounted.current) fail();
    } finally {
      pending.current = null;
    }
  }
  function keyDown(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (turns[e.key]) run((v) => v.rotate(...turns[e.key]));
    else if (e.key === "Home") run((v) => v.reset());
    else if (["+", "=", "-"].includes(e.key))
      run((v) => v.zoom(e.key === "-" ? -0.2 : 0.2));
    else if (e.key === "Enter" && !demo) run((v) => v.enter());
    else return;
    e.preventDefault();
  }
  function pointerDown(e) {
    if (!e.isPrimary || e.button !== 0 || inactive) return;
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function pointerMove(e) {
    const pointer = drag.current;
    if (!pointer || pointer.id !== e.pointerId) return;
    const dx = e.clientX - pointer.x,
      dy = e.clientY - pointer.y;
    if (!pointer.moved && Math.hypot(dx, dy) < 4) return;
    pointer.moved = true;
    if (!busy) {
      run((v) => v.rotate(dx * 0.007, dy * 0.007));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
  }
  function pointerUp(e) {
    if (drag.current?.id === e.pointerId && !drag.current.moved && !demo)
      run((v) => v.enter());
    drag.current = null;
  }
  function closeInspect() {
    viewer.current?.reset();
    canvas.current.focus({ preventScroll: true });
  }
  return (
    <section
      className="rx-home-hero"
      aria-label="EV charger repair in Delhi NCR"
      data-demo={demo}
      ref={preview}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (inspect) closeInspect();
        else if (demo) viewer.current.exit();
        else viewer.current?.reset();
      }}
    >
      {demo && (
        <div className="rx-demo-bar">
          <button
            ref={back}
            onClick={() => viewer.current.exit()}
            type="button"
          >
            <ArrowLeft /> Back
          </button>
          <strong>Inside a repair</strong>
          <Link to="/repairs/new">
            Request a repair <ArrowUpRight />
          </Link>
        </div>
      )}
      <div className="rx-glass-stage">
        <WorkshopGlass />
        <div className="rx-intro-copy" hidden={demo}>
          {children}
          <div className="rx-actions">
            {booking}
            {!inactive && (
              <button
                type="button"
                className="rx-demo-start"
                ref={start}
                disabled={busy}
                onClick={() => run((v) => v.enter())}
              >
                <Play />
                <span>See a repair in 3D</span>
                <span>3D demo</span>
              </button>
            )}
          </div>
          {services}
          <span className="rx-viewer-status" role="status">
            {busy
              ? "Loading 3D…"
              : inactive
                ? "3D unavailable on this device."
                : ""}
          </span>
        </div>
        {demo && (
          <div className="rx-demo-copy">
            <div aria-live="polite" aria-atomic="true">
              <p className="rx-eyebrow">
                0{step + 1} / {name}
              </p>
              <h2>
                {first} <span>{second}</span>
              </h2>
              <p>{description}</p>
            </div>
            <button
              className="rx-demo-next"
              data-awaiting-approval={step === 2 && !playing}
              type="button"
              onClick={() => viewer.current.next()}
            >
              {next}
              {step === 2 ? (
                <Check />
              ) : step === 4 ? (
                <RotateCcw />
              ) : (
                <ArrowRight />
              )}
            </button>
          </div>
        )}
        <div className="rx-illustration">
          <div className="rx-model">
            {!interactive && (
              <img
                className="rx-charger-poster"
                src="/assets/illustrations/rushx-charger-closed.webp"
                width="1000"
                height="1000"
                decoding="async"
                alt="Illustration of an unbranded portable EV charger showing a fault."
              />
            )}
            {!interactive && (
              <svg
                ref={posterGlow}
                className="rx-idle-fault"
                viewBox="0 0 500 500"
                aria-hidden="true"
              >
                {/* Match the square poster's LCD, including its slight tilt. */}
                <defs>
                  <radialGradient id="rx-fault-amber">
                    <stop stopColor="#ffad30" stopOpacity=".85" />
                    <stop offset="1" stopColor="#ff8500" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="339" cy="234" rx="34" ry="26"
                  transform="rotate(6 339 234)" fill="url(#rx-fault-amber)" />
              </svg>
            )}
            <canvas
              ref={canvas}
              className="rx-charger-canvas"
              aria-hidden={inactive}
              role="group"
              tabIndex={inactive ? -1 : 0}
              aria-label="3D charger. Drag or use arrow keys to rotate, plus or minus to zoom, Home to reset."
              onKeyDown={keyDown}
              onPointerDown={pointerDown}
              onPointerMove={pointerMove}
              onPointerUp={pointerUp}
              onPointerCancel={() => {
                drag.current = null;
              }}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
            />
            {demo && (
              <button
                className="rx-relay"
                ref={pin}
                type="button"
                hidden
                onClick={() => viewer.current.inspect()}
                aria-label="Inspect relay"
              >
                <span>Inspect relay</span>
              </button>
            )}
            {inspect && (
              <div className="rx-relay-detail" role="status">
                <strong>Power relay</strong>
                <button
                  type="button"
                  ref={closeDetails}
                  aria-label="Close relay details"
                  onClick={closeInspect}
                >
                  <X />
                </button>
                <p>
                  {step === 3
                    ? "The replacement relay is in place. The assembled charger still needs testing."
                    : "The relay switches power to the car. Worn contacts can interrupt charging even when the display lights up."}
                </p>
              </div>
            )}
            {complete && (
              <span className="rx-test-done">
                <Check />
                Test complete
              </span>
            )}
          </div>
          {!inactive && (
            <div className="rx-model-tools">
              <span>
                <Rotate3D />
                Drag to rotate
              </span>
              {!demo ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => run((v) => v.peek())}
                >
                  <Layers />
                  {open ? "Close case" : "Open case"}
                </button>
              ) : (
                <>
                  <label>
                    Open case
                    <input
                      type="range"
                      min="0"
                      max="100"
                      ref={slider}
                      defaultValue="0"
                      onChange={(e) =>
                        viewer.current.scrub(Number(e.target.value))
                      }
                    />
                  </label>
                  <div className="rx-model-views">
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => viewer.current.zoom(-0.2)}
                    >
                      <Minus />
                    </button>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => viewer.current.zoom(0.2)}
                    >
                      <Plus />
                    </button>
                    <button
                      type="button"
                      aria-label="Reset view"
                      onClick={() => viewer.current.reset()}
                    >
                      <Maximize />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {demo && (
        <>
          <div className="rx-demo-player">
            <button
              type="button"
              onClick={() => viewer.current.toggle()}
              aria-label={
                playing
                  ? "Pause animation"
                  : complete
                    ? "Replay animation"
                    : step === 2
                      ? "Approve demo repair and continue"
                      : "Play animation"
              }
            >
              {playing ? <Pause /> : complete ? <RotateCcw /> : <Play />}
            </button>
            <div role="group" aria-label="Repair stages">
              {chapters.map(([label], i) => (
                <button
                  type="button"
                  key={label}
                  aria-current={step === i ? "step" : undefined}
                  onClick={() => viewer.current.select(i)}
                >
                  <span>0{i + 1}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <p className="rx-demo-note">
            Illustrative example. Repair options depend on the model and fault.
          </p>
        </>
      )}
    </section>
  );
}
