import { getTech } from "@/lib/tech";
import type { TechSlug } from "@/lib/types";

type Props = {
  slug: TechSlug;
  /** "sm" for dense card footers, "md" for detail pages and timelines. */
  size?: "sm" | "md";
};

/** Small labelled chip. Icons carry their real brand colour. */
export function TechPill({ slug, size = "sm" }: Props) {
  const { label, Icon, color, selfColored } = getTech(slug);
  const isSmall = size === "sm";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 font-mono text-muted transition-colors duration-200 hover:border-border-strong hover:text-text ${
        isSmall ? "px-2.5 py-1 text-[0.6875rem]" : "px-3 py-1.5 text-xs"
      }`}
    >
      <Icon
        aria-hidden
        className={`shrink-0 ${isSmall ? "size-3.5" : "size-4"}`}
        color={selfColored ? undefined : color}
      />
      {label}
    </span>
  );
}

/**
 * Icon-only badge for project card footers. The label stays available to
 * assistive tech and as a hover tooltip.
 */
export function TechIcon({ slug }: { slug: TechSlug }) {
  const { label, Icon, color, selfColored } = getTech(slug);

  return (
    <span
      title={label}
      className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 transition-colors duration-200 hover:border-border-strong"
    >
      <Icon aria-hidden className="size-5" color={selfColored ? undefined : color} />
      <span className="sr-only">{label}</span>
    </span>
  );
}
