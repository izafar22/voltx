import { useEffect, useRef } from "react";
import { StoryImage } from "./StoryImage";
import "./WorkshopGlass.css";

export function WorkshopGlass() {
  const glass = useRef(null);

  useEffect(() => {
    const pane = glass.current;
    const stage = pane.parentElement;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    // Move only the reflected light. The photo and foreground stay fixed.
    function follow(event) {
      if (motion?.matches || event.pointerType === "touch") return;
      const rect = pane.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      pane.style.setProperty("--rx-view-x", String(2 * x - 1));
      pane.style.setProperty("--rx-view-y", String(2 * y - 1));
    }

    function reset() {
      pane.style.removeProperty("--rx-view-x");
      pane.style.removeProperty("--rx-view-y");
    }

    stage.addEventListener("pointermove", follow, { passive: true });
    stage.addEventListener("pointerleave", reset);
    stage.addEventListener("pointercancel", reset);
    motion?.addEventListener?.("change", reset);
    window.addEventListener("blur", reset);
    return () => {
      stage.removeEventListener("pointermove", follow);
      stage.removeEventListener("pointerleave", reset);
      stage.removeEventListener("pointercancel", reset);
      motion?.removeEventListener?.("change", reset);
      window.removeEventListener("blur", reset);
    };
  }, []);

  return (
    <div className="rx-workshop" ref={glass}>
      <StoryImage
        asset="hero"
        priority
        sizes="(max-width: 1280px) 100vw, 1184px"
      />
      <div className="rx-workshop-reflection" aria-hidden="true" />
      <div className="rx-workshop-edge" aria-hidden="true" />
      <div className="rx-workshop-mounts" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
