import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project/ProjectGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, projectTechSlugs } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects I've designed and built — web applications, tools and experiments, with the reasoning behind each one.",
};

export default function ProjectsPage() {
  // Newest first, so the most representative work leads.
  const sorted = [...projects].sort((a, b) => b.year - a.year);

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-10">
        <SectionHeading
          as="h1"
          description="Everything I've built and shipped, newest first. Each project has a full write-up: what it was for, what made it hard, and how I solved it."
        >
          Projects
        </SectionHeading>

        <ProjectGrid projects={sorted} filters={projectTechSlugs} />
      </div>
    </div>
  );
}
