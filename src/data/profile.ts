import type { SocialLink } from "@/lib/types";

/**
 * PLACEHOLDER CONTENT — replace every field marked TODO with your own.
 * Nothing else on the site hardcodes this information.
 */
export const profile = {
  name: "Sebastian Linares",
  // Shown under the portrait in the hero. Keep it short and concrete.
  role: "Fullstack & AI Developer",
  // Used for meta descriptions and social previews, not shown on the page.
  tagline:
    "I build web applications end to end — from the interface people touch to the data model underneath.",
  // The hero paragraph, to the right of the portrait.
  intro:
    "I'm a fullstack developer working across web applications and AI systems. I like the part of the job where a vague requirement turns into a working system, and I care about the details that survive contact with real users: performance, error states, and interfaces that make sense without a manual.",
  // Longer version, About page only.
  bio: [
    "TODO — Replace this paragraph with your story. Where you started, what pulled you into development, and what you have been building since.",
    "TODO — Second paragraph: how you work. The kind of problems you enjoy, the tools you reach for, how you approach a codebase you did not write.",
    "TODO — Third paragraph: where you are heading. What you want to work on next, and what kind of team you are looking for.",
  ],
  location: "TODO — City, Country",

  email: "juanselindel@gmail.com",
  githubUrl: "https://github.com/TODO",
  linkedinUrl: "https://www.linkedin.com/in/TODO",
  resumeUrl: "/cv/sebastian-linares-cv.pdf",

  avatar: "/photo.png",
  avatarAlt: "Portrait of Sebastian Linares",
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: profile.githubUrl, icon: "github" },
  { label: "LinkedIn", href: profile.linkedinUrl, icon: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
  { label: "Résumé", href: profile.resumeUrl, icon: "resume" },
];
