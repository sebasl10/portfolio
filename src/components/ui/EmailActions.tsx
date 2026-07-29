"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuCopy, LuSend } from "react-icons/lu";

type Props = {
  email: string;
  /** "lg" for the hero block, "sm" for the footer. */
  size?: "sm" | "lg";
};

/**
 * The address in plain text, plus two distinct actions: copy it, or open a
 * compose window. Both are icon-only buttons with aria-labels — the address
 * next to them already says what they act on.
 */
export function EmailActions({ email, size = "lg" }: Props) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Needs a secure context and can be blocked by permissions; there is
      // nothing useful to show if it fails, so leave the button alone.
      return;
    }

    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  }

  const isLarge = size === "lg";
  const button =
    "inline-flex items-center justify-center rounded-lg border border-border bg-surface-2 text-muted transition-colors duration-200 hover:border-accent hover:text-text";
  const buttonSize = isLarge ? "size-10" : "size-9";
  const iconSize = isLarge ? "size-4" : "size-3.5";

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-xl border border-border bg-surface ${
        isLarge ? "p-2 pl-4" : "p-1.5 pl-3"
      }`}
    >
      <span className={`font-mono text-muted ${isLarge ? "text-sm" : "text-xs"}`}>{email}</span>

      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
        className={`${button} ${buttonSize}`}
      >
        {copied ? (
          <LuCheck aria-hidden className={`${iconSize} text-accent`} />
        ) : (
          <LuCopy aria-hidden className={iconSize} />
        )}
      </button>

      <a
        href={`mailto:${email}`}
        aria-label={`Send an email to ${email}`}
        className={`${button} ${buttonSize}`}
      >
        <LuSend aria-hidden className={iconSize} />
      </a>

      {/* Announced without moving focus. */}
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}
