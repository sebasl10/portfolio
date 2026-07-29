import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger index — each step adds 60ms of delay. */
  index?: number;
  className?: string;
};

/**
 * Staggered entrance, done entirely in CSS (see .reveal in globals.css).
 *
 * This was a Motion component driven by `initial={{ opacity: 0 }}`, which had
 * a nasty failure mode: the server-rendered markup carried inline opacity:0,
 * so any time the animation did not run — reduced-motion emulation, a JS
 * error, JS disabled — the page rendered permanently blank. CSS keyframes
 * cannot fail that way, and `prefers-reduced-motion` is handled by the
 * cascade rather than by a hook.
 */
export function Reveal({ children, index = 0, className = "" }: Props) {
  return (
    <div
      className={`reveal ${className}`}
      style={index ? ({ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
