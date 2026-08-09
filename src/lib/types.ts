/**
 * Every tech shown on the site must have a slug listed here. 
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
  | "vscode"
  | "figma";

export type TechCategory = {
  name: string;
  items: TechSlug[];
};

/**
 * A paragraph or a bulleted list. Authored via the `p()` and `list()` helpers
 * in lib/content.ts rather than built as object literals by hand.
 */
export type ContentBlock = { type: "p"; text: string } | { type: "list"; items: string[] };

export type ProjectImage = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  context: ContentBlock[];
  solution: ContentBlock[];
  outcome: ContentBlock[];
  /** First image is the cover: shown on cards and as the large lead image on the detail page. */
  images: ProjectImage[];
  tech: TechSlug[];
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
  period: string;
  location?: string;
  points: string[];
  tech?: TechSlug[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "resume";
};
