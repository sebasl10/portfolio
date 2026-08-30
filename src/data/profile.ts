import type { SocialLink } from "@/lib/types";

export const profile = {
  name: "Sebastian Linares",
  role: "Fullstack & AI Developer",
  tagline:
    "I build web applications end to end — from the interface people touch to the data model underneath.",
  introGreeting: "Hi, I'm Sebastian !",
  intro:
    "I'm a full-stack developer and AI enthusiast in my final year of Computer Engineering at INSA Lyon. I love turning real needs into applications that make people's lives easier, and I bring that same mindset to AI, exploring how it can improve a company's processes and help build systems that truly fit those needs.",
  bio: [
    "I'm originally from Colombia. I moved to France to pursue my studies in Computer Engineering, and I have been living here for almost five years. I also spent five months in Spain as part of an Erasmus program at UPM in Madrid.",
    "I enjoy building full-stack web projects where I get to shape the whole picture: UI/UX, databases, and services. This interest goes beyond my coursework: I'm involved in student life at INSA, where I started as a member of the Student IT Association, building applications for campus life. I'm now an IT consultant at ETIC, INSA's junior enterprise, working on real projects for real clients. These experiences taught me how to work with clients who don't have a technical background, translating their needs into IT solutions that actually work for them.",
    "My current internship got me interested in AI solutions for businesses: identifying which processes in a company can be improved or automated through AI systems, and designing them using multi-agent architectures, persistent memory, tool use, skills, and RAG, among other techniques.",
    "I speak four languages: Spanish (native), French (C2), English (C1),  and Portuguese (B1). I have lived in France, Spain and Colombia, and I love traveling to new places and learning about different cultures.",
    "If I'm not coding, you can find me in the gym, playing football, or reading at the park.",
  ],
  location: "Lyon, France",

  email: "juanselindel@gmail.com",
  githubUrl: "https://github.com/sebasl10",
  linkedinUrl: "https://www.linkedin.com/in/sebastian-linares-delgado/",
  resumeUrl: "/cv/cv.pdf",

  avatar: "/photo.png",
  avatarAlt: "Portrait of Sebastian Linares",
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: profile.githubUrl, icon: "github" },
  { label: "LinkedIn", href: profile.linkedinUrl, icon: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
  { label: "Résumé", href: profile.resumeUrl, icon: "resume" },
];
