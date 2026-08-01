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
  | "vscode";

export type TechCategory = {
  name: string;
  items: TechSlug[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  outcome: string;
  image: string;
  imageAlt: string;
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
