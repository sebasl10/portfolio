import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiCss,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiOllama,
  SiPhp,
  SiPostgresql,
  SiPydantic,
  SiPython,
  SiReact,
  SiSymfony,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import type { TechSlug } from "./types";

/**
 * ChromaDB has no entry in Simple Icons (or any other react-icons set), so its
 * mark is drawn here
 */
const ChromaIcon: IconType = (props) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" {...props}>
    <rect x="2" y="4" width="7" height="16" rx="3.5" fill="#FFDE2D" />
    <rect x="8.5" y="4" width="7" height="16" rx="3.5" fill="#327EFF" />
    <rect x="15" y="4" width="7" height="16" rx="3.5" fill="#FF6446" />
  </svg>
);

type TechMeta = {
  label: string;
  Icon: IconType;
  color: string;
  selfColored?: boolean;
};

export const TECH: Record<TechSlug, TechMeta> = {
  // Languages
  python: { label: "Python", Icon: SiPython, color: "#3776AB" },
  javascript: { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  php: { label: "PHP", Icon: SiPhp, color: "#8993BE" },
  java: { label: "Java", Icon: FaJava, color: "#F89820" },
  cpp: { label: "C++", Icon: SiCplusplus, color: "#659AD2" },
  html5: { label: "HTML", Icon: SiHtml5, color: "#E34F26" },
  css: { label: "CSS", Icon: SiCss, color: "#A57FE0" },

  // Frameworks
  react: { label: "React", Icon: SiReact, color: "#61DAFB" },
  nextdotjs: { label: "Next.js", Icon: SiNextdotjs, color: "#E8EAF0" },
  symfony: { label: "Symfony", Icon: SiSymfony, color: "#E8EAF0" },
  tailwindcss: { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  fastapi: { label: "FastAPI", Icon: SiFastapi, color: "#009688" },

  // Databases
  mysql: { label: "MySQL", Icon: SiMysql, color: "#7BA7CC" },
  postgresql: { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  mongodb: { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  chromadb: { label: "ChromaDB", Icon: ChromaIcon, color: "#FFDE2D", selfColored: true },

  // Tools
  git: { label: "Git", Icon: SiGit, color: "#F05032" },
  github: { label: "GitHub", Icon: SiGithub, color: "#E8EAF0" },
  pydanticai: { label: "Pydantic AI", Icon: SiPydantic, color: "#E520E9" },
  ollama: { label: "Ollama", Icon: SiOllama, color: "#E8EAF0" },
  docker: { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  vscode: { label: "VS Code", Icon: VscVscode, color: "#007ACC" },
  figma: { label: "Figma", Icon: SiFigma, color: "#F24E1E" },
};

export function getTech(slug: TechSlug): TechMeta {
  return TECH[slug];
}
