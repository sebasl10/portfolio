import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { TechIcon } from "@/components/ui/TechPill";
import type { Project } from "@/lib/types";

type Props = {
  project: Project;
  /** Set on cards rendered above the fold. */
  priority?: boolean;
  /**
   * The card title's level depends on what precedes it: h3 under the home
   * page's "Selected work" h2, but h2 on /projects where the cards sit
   * directly beneath the page h1.
   */
  headingLevel?: "h2" | "h3";
  className?: string;
};

/**
 * The entire card is one anchor, so keyboard users get a single stop and
 * screen readers announce one link rather than a pile of nested controls.
 */
export function ProjectCard({
  project,
  priority = false,
  headingLevel: Heading = "h3",
  className = "",
}: Props) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-lift ${className}`}
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-surface-2">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          // Two columns from the sm breakpoint up, so never more than half the
          // viewport on tablet and above.
          sizes="(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 rounded-full border border-border bg-bg/80 px-2.5 py-1 font-mono text-[0.6875rem] text-muted backdrop-blur-sm">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <Heading className="font-display text-lg font-semibold tracking-tight">
            {project.title}
          </Heading>
          <LuArrowUpRight
            aria-hidden
            className="mt-0.5 size-4 shrink-0 text-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>

        <p className="flex-1 text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>

        <ul className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((slug) => (
            <li key={slug}>
              <TechIcon slug={slug} />
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
