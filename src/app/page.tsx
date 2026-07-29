import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { Hero } from "@/components/home/Hero";
import { Skills } from "@/components/home/Skills";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-24 px-5 py-12 sm:px-8 sm:py-20">
      <Reveal>
        <Hero />
      </Reveal>

      <Reveal index={1}>
        <section aria-labelledby="skills" className="flex flex-col gap-10">
          <SectionHeading number="01">
            <span id="skills">Skills</span>
          </SectionHeading>
          <Skills />
        </section>
      </Reveal>

      <Reveal index={2}>
        <section aria-labelledby="work" className="flex flex-col gap-10">
          <SectionHeading
            number="02"
            action={
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-lg font-mono text-xs text-accent transition-colors duration-200 hover:text-text sm:text-sm"
              >
                All projects
                <LuArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            }
          >
            <span id="work">Selected work</span>
          </SectionHeading>

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
