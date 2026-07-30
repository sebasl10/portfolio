/**
 * Every tech shown on the site must have a slug listed here. The slug is the
 * single key that maps to a label, an icon and a brand colour in lib/tech.tsx,
 * so adding a technology is a two-file change: add it here, describe it there.
 */
export type TechSlug =
  // Languages
  | "python"
  | "javascript"
  | "typescript"
  | "php"
  | "java"
  | "cpp"
  | "html5"
  | "css"
  // Frameworks
  | "react"
  | "nextdotjs"
  | "symfony"
  | "tailwindcss"
  | "fastapi"
  // Databases
  | "mysql"
  | "postgresql"
  | "mongodb"
  | "chromadb"
  // Tools
  | "git"
  | "github"
  | "pydanticai"
  | "ollama"
  | "docker"
  | "vscode";

export type TechCategory = {
  /** Shown as the group heading in the skills section. */
  name: string;
  items: TechSlug[];
};

export type Project = {
  /** URL segment: /projects/<slug>. Must be unique. */
  slug: string;
  title: string;
  /** One line, used on cards and as the meta description. */
  summary: string;
  /** Why this project exists — the brief, the constraint, the role. */
  context: string;
  /** The hard part. What made it non-trivial. */
  problem: string;
  /** How it was solved, and the notable decisions taken. */
  solution: string;
  /** What shipped, what it measures, or what was learned. */
  outcome: string;
  /** Path under /public, e.g. "/projects/my-app.png". */
  image: string;
  /** Describes the screenshot for screen readers. */
  imageAlt: string;
  tech: TechSlug[];
  /** Featured projects also appear on the home page. */
  featured: boolean;
  year: number;
  links: {
    demo?: string;
    repo?: string;
  };
};

export type TimelineEntry = {
  title: string;
  org: string;
  /** Free-form so ongoing roles can say "Present". */
  period: string;
  location?: string;
  /** Rendered as a bulleted list. */
  points: string[];
  /** Optional tech badges for work entries. */
  tech?: TechSlug[];
};

export type SocialLink = {
  label: string;
  href: string;
  /** Key into the icon map in lib/tech.tsx. */
  icon: "github" | "linkedin" | "mail" | "resume";
};
