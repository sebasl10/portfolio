import type { TechCategory } from "@/lib/types";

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
    items: ["git", "github", "pydanticai", "ollama", "docker", "vscode", "figma"],
  },
];
