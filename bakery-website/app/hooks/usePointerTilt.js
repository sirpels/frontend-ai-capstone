import { useEffect } from "react";

// Pointer-driven depth for [data-tilt] elements inside rootRef.
// While a mouse or pen moves over one, it gets --tilt-x and --tilt-y, from
// -1 to 1 (pointer position relative to its centre); CSS turns these into a
// gentle 3D tilt and an opposite shift of the image inside, for depth.
// One delegated listener for the whole page, throttled to one update per
// frame. Nothing is attached on touch screens or with reduced motion.
export default function usePointerTilt(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let active = null;
    let lastEvent = null;
    let frame = 0;

    const clamp = (value) => Math.max(-1, Math.min(1, value));

    const reset = (element) => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
    };

    const update = () => {
      frame = 0;
      if (!active || !lastEvent) return;
      const rect = active.getBoundingClientRect();
      const x = ((lastEvent.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((lastEvent.clientY - rect.top) / rect.height) * 2 - 1;
      active.style.setProperty("--tilt-x", clamp(x).toFixed(3));
      active.style.setProperty("--tilt-y", clamp(y).toFixed(3));
    };

    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      const element = event.target instanceof Element ? event.target.closest("[data-tilt]") : null;
      if (element !== active) {
        if (active) reset(active);
        active = element;
      }
      lastEvent = event;
      if (active && !frame) frame = requestAnimationFrame(update);
    };

    const onPointerLeave = () => {
      if (active) reset(active);
      active = null;
    };

    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      if (active) reset(active);
    };
  }, [rootRef]);
}
