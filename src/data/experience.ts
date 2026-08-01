import type { TimelineEntry } from "@/lib/types";

export const experience: TimelineEntry[] = [
  {
    title: "AI developer",
    org: "CoreTechnologie",
    period: "May 2026 - August 2026",
    location: "Lyon, France",
    points: [
      "Built an internal AI chatbot enabling employees to search tickets and generate statistics through natural language.",
      "Designed a multi-agent architecture with an orchestrator agent delegating tasks to several specialized agents.",
      "Used a vector database to power both persistent agent memory and semantic ticket search.",
    ],
    tech: ["python", "fastapi", "ollama", "pydanticai", "chromadb"],
  },
  {
    title: "Fullstack developer",
    org: "CoreTechnologie",
    period: "June 2025 - September 2025",
    location: "Lyon, France",
    points: [
      "Contributed to the development and deployment of an internal web app for task and project management",
      "Improved the app's usability and added new features based on direct user feedback.",
      "Fixed bugs reported by the users, ensuring a stable and reliable experience."
    ],
    tech: ["php", "symfony", "javascript", "mysql", "html5", "css"],
  },
];

export const education: TimelineEntry[] = [
  {
    title: "Computer Science Engineering",
    org: "INSA Lyon",
    period: "2024 — 2027",
    location: "Lyon, France",
    points: [
      "Studied algorithms and data structures using C and C++.",
      "Learned core software engineering concepts, from design principles to code quality practices.",
      "Managed projects using Agile methodologies.",
      "Explored the logical foundations of artificial intelligence and machine learning.",
      "Practiced data mining techniques, including clustering, regression, and data cleaning and preprocessing.",
    ],
  },
  {
    title: "Preparatory Classes in Engineering (Formation Initiale aux Métiers de l'Ingénieur)",
    org: "INSA Lyon",
    period: "2022 — 2024",
    location: "Lyon, France",
    points: [
      "Introduction to programming with Python.",
      "Learned to design and query relational databases using SQL.",
      "Deepened my scientific foundation with advanced coursework in mathematics, chemistry, and physics."
    ]
  },
];
