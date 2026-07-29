import type { ReactNode } from "react";

type Props = {
  /** Two-digit index, e.g. "01". Sets the editorial rhythm down the page. */
  number?: string;
  children: ReactNode;
  description?: string;
  /** Rendered on the right, e.g. an "All projects" link. */
  action?: ReactNode;
  /** Defaults to h2; pass "h1" for page titles. */
  as?: "h1" | "h2";
};

export function SectionHeading({
  number,
  children,
  description,
  action,
  as: Tag = "h2",
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          {number ? (
            <span className="font-mono text-xs tracking-[0.2em] text-accent">{number}</span>
          ) : null}
          <Tag
            className={`font-display font-semibold tracking-tight text-balance ${
              Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"
            }`}
          >
            {children}
          </Tag>
        </div>
        {action}
      </div>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
