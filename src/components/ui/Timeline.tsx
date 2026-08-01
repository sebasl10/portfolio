import { TechPill } from "./TechPill";
import type { TimelineEntry } from "@/lib/types";

type Props = {
  entries: TimelineEntry[];
  /** Heading level for each entry, so the page keeps a clean h1 → h2 → h3 order. */
  headingLevel?: "h3" | "h4";
};

export function Timeline({ entries, headingLevel: Heading = "h3" }: Props) {
  return (
    <ol className="flex flex-col">
      {entries.map((entry, i) => (
        <li key={`${entry.org}-${entry.title}`} className="relative flex gap-5 pb-10 last:pb-0">
          <div className="relative flex w-2.5 flex-col items-center" aria-hidden>
            <span className="relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full border-2 border-accent bg-bg" />
            {i < entries.length - 1 ? (
              <span className="absolute left-1/2 top-4 bottom-[-2.875rem] w-px -translate-x-1/2 bg-border" />
            ) : null}
          </div>

          <div className="flex flex-1 flex-col gap-2 pb-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <Heading className="font-display text-lg font-semibold tracking-tight">
                {entry.title}
              </Heading>
              <span className="font-mono text-xs text-accent">{entry.org}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
              <span>{entry.period}</span>
              {entry.location ? (
                <>
                  <span aria-hidden>/</span>
                  <span>{entry.location}</span>
                </>
              ) : null}
            </div>

            <ul className="mt-1 flex flex-col gap-1.5">
              {entry.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-border-strong" />
                  <span className="text-pretty">{point}</span>
                </li>
              ))}
            </ul>

            {entry.tech?.length ? (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {entry.tech.map((slug) => (
                  <li key={slug}>
                    <TechPill slug={slug} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
