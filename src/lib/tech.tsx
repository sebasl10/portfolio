import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiCss,
  SiDocker,
  SiFastapi,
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
 * mark is drawn here: three offset rounded bars in the brand's yellow, blue
 * and coral. Kept in the same shape as an IconType so callers cannot tell the
 * difference.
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
  /**
   * Brand colour. Applied directly to the icon, so logos always show in their
   * real colours. Monochrome marks (Next.js, GitHub) get a light neutral that
   * reads correctly on the dark surfaces rather than pure white.
   */
  color: string;
  /** Set when the icon paints its own colours and must not be tinted. */
  selfColored?: boolean;
};

/**
 * Single source of truth for tech presentation. The skills section, project
 * cards and project pages all read from here, so a label, icon or colour is
 * only ever corrected in one place.
 */
export const TECH: Record<TechSlug, TechMeta> = {
  // Languages
  python: { label: "Python", Icon: SiPython, color: "#3776AB" },
  javascript: { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  php: { label: "PHP", Icon: SiPhp, color: "#8993BE" },
  java: { label: "Java", Icon: FaJava, color: "#F89820" },
  // C++ and CSS ship very dark brand blues/purples (2.3:1 and 2.0:1 on our
  // surface). These are the official hues lightened to stay legible.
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
  // The MySQL mark is a thin outline, so its stock #4479A1 reads far weaker
  // than its 3.5:1 number suggests. Lightened to hold up as a line drawing.
  mysql: { label: "MySQL", Icon: SiMysql, color: "#7BA7CC" },
  postgresql: { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  mongodb: { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  chromadb: { label: "ChromaDB", Icon: ChromaIcon, color: "#FFDE2D", selfColored: true },

  // Tools
  git: { label: "Git", Icon: SiGit, color: "#F05032" },
  github: { label: "GitHub", Icon: SiGithub, color: "#E8EAF0" },
  pydanticai: { label: "Pydantic AI", Icon: SiPydantic, color: "#E520E9" },
  // Ollama's mark is solid black — same treatment as the other monochrome
  // brands above (Next.js, Symfony, GitHub).
  ollama: { label: "Ollama", Icon: SiOllama, color: "#E8EAF0" },
  docker: { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  vscode: { label: "VS Code", Icon: VscVscode, color: "#007ACC" },
};

export function getTech(slug: TechSlug): TechMeta {
  return TECH[slug];
}
