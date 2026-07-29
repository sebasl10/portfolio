import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowUpRight, LuExternalLink } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { TechPill } from "@/components/ui/TechPill";
import { getProject, projects } from "@/data/projects";
import type { Project } from "@/lib/types";

type Params = { slug: string };

/** Pre-renders every project at build time; unknown slugs 404. */
export function generateStaticParams(): Params[] {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

const sections = [
  { key: "context", label: "Context" },
  { key: "problem", label: "The problem" },
  { key: "solution", label: "What I built" },
  { key: "outcome", label: "Outcome" },
] as const satisfies ReadonlyArray<{ key: keyof Project; label: string }>;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
      >
        <LuArrowLeft
          aria-hidden
          className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1"
        />
        All projects
      </Link>

      <header className="mt-8 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <span className="text-accent">{project.year}</span>
          <span aria-hidden>/</span>
          <span>{project.tech.length} technologies</span>
        </div>

        <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted text-pretty">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-3">
          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-mono text-xs font-medium text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              <LuExternalLink aria-hidden className="size-3.5" />
              Live site
            </a>
          ) : null}
          {project.links.repo ? (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 font-mono text-xs transition-colors duration-200 hover:border-accent"
            >
              <SiGithub aria-hidden className="size-3.5" />
              Source code
              <LuArrowUpRight
                aria-hidden
                className="size-3 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ) : null}
        </div>
      </header>

      <div className="relative mt-10 aspect-16/10 w-full overflow-hidden rounded-2xl border border-border bg-surface-2">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 896px) 896px, 100vw"
          priority
          className="object-cover"
        />
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_14rem] md:items-start">
        <div className="flex flex-col gap-10">
          {sections.map(({ key, label }) => (
            <section key={key} className="flex flex-col gap-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{label}</h2>
              <p className="text-base leading-relaxed text-pretty">{project[key] as string}</p>
            </section>
          ))}
        </div>

        <aside className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 md:sticky md:top-24">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Built with</h2>
          <ul className="flex flex-wrap gap-1.5">
            {project.tech.map((techSlug) => (
              <li key={techSlug}>
                <TechPill slug={techSlug} />
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
