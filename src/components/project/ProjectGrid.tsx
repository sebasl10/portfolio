"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { getTech } from "@/lib/tech";
import type { Project, TechSlug } from "@/lib/types";

type Props = {
  projects: Project[];
  filters: TechSlug[];
};

const ALL = "all" as const;

export function ProjectGrid({ projects, filters }: Props) {
  const [active, setActive] = useState<TechSlug | typeof ALL>(ALL);

  const visible = useMemo(
    () => (active === ALL ? projects : projects.filter((p) => p.tech.includes(active))),
    [projects, active],
  );

  return (
    <div className="flex flex-col gap-8">
      <div aria-label="Filter projects by technology" className="flex flex-wrap gap-2">
        <FilterChip
          label="All"
          count={projects.length}
          selected={active === ALL}
          onSelect={() => setActive(ALL)}
        />
        {filters.map((slug) => {
          const { label } = getTech(slug);
          const count = projects.filter((p) => p.tech.includes(slug)).length;
          return (
            <FilterChip
              key={slug}
              label={label}
              count={count}
              selected={active === slug}
              onSelect={() => setActive(slug)}
            />
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center font-mono text-sm text-muted">
          No projects use this technology yet.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                priority={i < 3}
                headingLevel="h2"
                className="h-full"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterChip({
  label,
  count,
  selected,
  onSelect,
}: {
  label: string;
  count: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 ${
        selected
          ? "border-accent bg-accent-soft text-text"
          : "border-border bg-surface text-muted hover:border-border-strong hover:text-text"
      }`}
    >
      {label}
      <span className={selected ? "text-accent" : "text-muted"}>{count}</span>
    </button>
  );
}
