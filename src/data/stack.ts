import type { TechCategory } from "@/lib/types";

/** Keep only what you would be comfortable being interviewed on. */
export const stack: TechCategory[] = [
  {
    name: "Languages",
    items: ["python", "javascript", "typescript", "php", "java", "cpp", "html5", "css"],
  },
  {
    name: "Frameworks",
    items: ["react", "nextdotjs", "symfony", "tailwindcss", "fastapi"],
  },
  {
    name: "Databases",
    items: ["mysql", "postgresql", "mongodb", "chromadb"],
  },
  {
    name: "Tools",
    items: ["git", "github", "pydanticai", "ollama", "docker", "vscode"],
  },
];
