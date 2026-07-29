import type { Project } from "@/lib/types";

/**
 * PLACEHOLDER PROJECTS — replace with your own work.
 *
 * Adding a project is a single edit here: append an object, drop a screenshot
 * at public/projects/<slug>.png, and it appears in the grid, the detail route,
 * the tech filter and the sitemap automatically.
 *
 * Write each one as context → problem → solution → outcome. Recruiters skim
 * feature lists; they read stories about decisions.
 */
export const projects: Project[] = [
  {
    slug: "task-flow",
    title: "TaskFlow",
    summary: "A collaborative task board with real-time updates and offline support.",
    context:
      "TODO — Replace with the real brief. Who was this for, what did they need, and what was your role on it? If it was a personal project, say what problem of your own it solved.",
    problem:
      "TODO — The hard part. What made this more than CRUD? Concurrency, scale, a gnarly integration, an unclear spec, a performance ceiling?",
    solution:
      "TODO — How you solved it, and the two or three decisions you would defend in an interview. Name trade-offs you consciously accepted.",
    outcome:
      "TODO — What shipped and what it changed. Numbers if you have them; otherwise what you learned and would do differently.",
    image: "/projects/task-flow.png",
    imageAlt: "TaskFlow board view showing columns of task cards",
    tech: ["nextdotjs", "typescript", "postgresql", "tailwindcss"],
    featured: true,
    year: 2025,
    links: {
      demo: "https://example.com",
      repo: "https://github.com/TODO/task-flow",
    },
  },
  {
    slug: "pulse-analytics",
    title: "Pulse Analytics",
    summary: "A lightweight, privacy-first analytics dashboard for small sites.",
    context: "TODO — Replace with the real context for this project.",
    problem: "TODO — What made this technically interesting?",
    solution: "TODO — Your approach and the decisions behind it.",
    outcome: "TODO — Result, impact, or lessons learned.",
    image: "/projects/pulse-analytics.png",
    imageAlt: "Pulse Analytics dashboard with traffic charts",
    tech: ["react", "typescript", "mongodb", "docker"],
    featured: true,
    year: 2025,
    links: {
      repo: "https://github.com/TODO/pulse-analytics",
    },
  },
  {
    slug: "recipe-vault",
    title: "Recipe Vault",
    summary: "A recipe manager with full-text search and shopping-list generation.",
    context: "TODO — Replace with the real context for this project.",
    problem: "TODO — What made this technically interesting?",
    solution: "TODO — Your approach and the decisions behind it.",
    outcome: "TODO — Result, impact, or lessons learned.",
    image: "/projects/recipe-vault.png",
    imageAlt: "Recipe Vault search results page",
    tech: ["react", "typescript", "mysql", "tailwindcss"],
    featured: true,
    year: 2024,
    links: {
      demo: "https://example.com",
      repo: "https://github.com/TODO/recipe-vault",
    },
  },
  {
    slug: "transit-map",
    title: "Transit Map",
    summary: "An interactive map of local transit routes with live arrival times.",
    context: "TODO — Replace with the real context for this project.",
    problem: "TODO — What made this technically interesting?",
    solution: "TODO — Your approach and the decisions behind it.",
    outcome: "TODO — Result, impact, or lessons learned.",
    image: "/projects/transit-map.png",
    imageAlt: "Transit Map showing routes over a city map",
    tech: ["javascript", "python", "fastapi", "postgresql"],
    featured: false,
    year: 2024,
    links: {
      repo: "https://github.com/TODO/transit-map",
    },
  },
  {
    slug: "portfolio-site",
    title: "This Portfolio",
    summary: "The site you are looking at — a static Next.js build with a data-driven content layer.",
    context: "TODO — Replace with the real context for this project.",
    problem: "TODO — What made this technically interesting?",
    solution: "TODO — Your approach and the decisions behind it.",
    outcome: "TODO — Result, impact, or lessons learned.",
    image: "/projects/portfolio-site.png",
    imageAlt: "Home page of this portfolio",
    tech: ["nextdotjs", "typescript", "tailwindcss", "react"],
    featured: false,
    year: 2026,
    links: {
      repo: "https://github.com/TODO/portfolio",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Tech slugs actually used by at least one project — drives the filter UI. */
export const projectTechSlugs = [...new Set(projects.flatMap((p) => p.tech))];
