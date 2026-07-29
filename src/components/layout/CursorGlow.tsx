"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A soft cyan halo trailing the pointer.
 *
 * Deliberately bypasses React state: position updates happen straight on the
 * DOM node inside a rAF loop, so moving the mouse never triggers a render.
 * Mounts only for fine pointers (a touch device has no hover cursor to follow)
 * and only when the user has not asked for reduced motion.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    sync();

    // A user can plug in a mouse or flip the motion setting mid-session.
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const node = glowRef.current;
    if (!node) return;

    // Start off-screen so the halo does not flash at 0,0 before the first move.
    let targetX = -9999;
    let targetY = -9999;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;
    let visible = false;

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        // Jump to the pointer on the first move instead of gliding in from
        // off-screen, then fade in.
        currentX = targetX;
        currentY = targetY;
        visible = true;
        node.style.opacity = "1";
      }
    };

    const onPointerLeave = () => {
      visible = false;
      node.style.opacity = "0";
    };

    const tick = () => {
      // Exponential easing gives the halo a little lag behind the cursor.
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      node.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 size-[26rem] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      style={{
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 62%)",
      }}
    />
  );
}
