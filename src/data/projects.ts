import { list, p, projectImages } from "@/lib/content";
import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "comant-chatbot",
    title: "Comant Chatbot",
    summary: "An AI chatbot for CoreTechnologie's internal ticket management tool, letting employees search, explore and analyze tickets through natural language.",
    context: [
      p(
        "For my fourth-year internship in CoreTechnologie, the goal was to add an AI chatbot to Comant, the company's internal ticket management tool. From a single natural-language request, the chatbot had to support three main capabilities: searching tickets in the database using specific filters (project, product, client, assignee, date), performing a semantic search to surface tickets related to a topic described by the user, and returning the results of a requested statistic as a table or an appropriate chart.",
      ),
      p(
        "The whole system had to run on infrastructure the company controlled, which meant relying on an open-source AI model deployed locally rather than an external API.",
      ),
    ],
    solution: [
      p(
        "I built a chat interface inside Comant, backed by a dedicated FastAPI service holding all the chatbot logic: user messages are sent to this API, which returns the response.",
      ),
      p("Key features I put in place:"),
      list([
        "<strong>Multi-agent architecture</strong> : Using PydanticAI, I designed an orchestrator agent that receives the user's message and delegates it to the right specialized agent (filter search, semantic search, statistics, conversational or memory agent).",
        "<strong>Local model deployment</strong> : The agents run on an AI model deployed locally on the company's servers with Ollama. I evaluated several european open-source models to find the one that performed best on the available hardware while staying within the RAM budget.",
        "<strong>Agent design</strong> : Each agent has its own system prompt describing its task and a dedicated set of tools to interact with the application's database and the vector database.",
        "<strong>Text-to-SQL</strong> : The filter search and statistics agents translate natural-language requests into SQL queries, which are then executed against the application's database to retrieve the relevant results.",
        "<strong>Persistent memory</strong> : A memory agent identifies corrections or clarifications made by users and stores them in a vector database (ChromaDB). At runtime, each agent retrieves the memories that are semantically closest to the current request and injects them into its system prompt to refine its behavior.",
        "<strong>Semantic search</strong> : I embedded the content of every ticket into ChromaDB, which lets the system find tickets that are semantically close to a topic the user is searching for, beyond simple keyword matching.",
        "<strong>Dual-layer results display</strong> : Ticket search results and statistics are rendered directly in the application's interface (as tables or charts), while the chat only returns a concise natural-language summary of the results. This allows keeping the conversation readable while the detailed data lives where users expect it.",
        "<strong>Iterative prompt tuning</strong> : Once real users started using the chatbot, I refined each agent's system prompt with more precise instructions and more relevant examples based on observed failure cases.",
        "<strong>Modularity</strong> : The architecture was built to make it easy to add new capabilities or new specialized agents later on.",
      ]),
    ],
    outcome: [
      p(
        "Employees can now find tickets far faster, using whichever filters or topics they care about, instead of searching manually. Project leads can request statistics directly through the chatbot and get results visualized as tables or charts, which helps them track project progress, monitor time spent by employees, and estimate team efficiency.",
      ),
      p(
        "This project was a deep dive into AI agents, tool use, memory systems, local model deployment, and retrieval-augmented architectures built on vector databases, and into how these pieces come together to automate and simplify real business processes.",
      ),
      p(
        "Working on this project also meant spending time with the people who would actually use it (project leads and support employees who were not developers). Turning their sometimes vague use cases into precise, well-scoped features required asking the right questions and iterating on their feedback, which turned out to be as important as the technical implementation itself.",
      ),
      
      p(
        "Finally, deploying the model locally with Ollama, was a decision reflected the company's requirement to keep sensitive internal data on its own infrastructure. This gave me hands-on experience with the tradeoffs of self-hosting an LLM versus relying on a SaaS provider, from model selection to resource management.",
      ),
    ],
    images: projectImages("comant-chatbot", [
      "Comant chatbot architecture",
      "Comant chatbot salutation",
      "Comant chatbot ticket research",
      "Comant chatbot ticket research affinage",
      "Comant chatbot semantic research",
      "Comant chatbot statistics ",
      "Comant chatbot memory management",
    ]),
    tech: ["python", "fastapi", "pydanticai", "ollama", "chromadb", "javascript"],
    featured: true,
    year: 2026,
    links: {
      demo: "",
      repo: "",
    },
  },
  {
    slug: "future-check",
    title: "FutureCheck",
    summary: "An online test that evaluates users's ability to anticipate and shape their future.",
    context: [
      p(
        "I was brought on as a contributor to work on this project by ETIC, INSA Lyon's junior enterprise, alongside one other collaborator. The project was proposed by Fondation 2100, a foresight foundation operating under the aegis of the Fondation CNRS. The goal was to design a web application allowing anyone to assess their ability to anticipate, project themselves into, and act on the future, through a 10-question questionnaire adapted from the GFRI (Global Foresight Readiness Index), with the broader aim of raising public awareness about foresight and its role in everyday decision-making.",
      ),
    ],
    solution: [
      p(
        "A web application where visitors go through a guided journey: an introduction and consent screen, a few optional profile questions, then ten questions. At the end, they get a score placed on one of five maturity levels, a downloadable PDF summarizing their result, and a curated set of resources to keep exploring the topic.",
      ),
      p("Key features I put in place:"),
      list([
        "<strong>Design</strong> : The interface follows Fondation 2100's graphic identity and style guide, so the experience feels consistent with their existing brand.",
        "<strong>Questionnaire and scoring</strong> : Ten questions with a clean, focused interface designed to be completed in a couple of minutes. The answers are turned into a score and a maturity level",
        "<strong>Database</strong> : Responses are stored anonymously to help the foundation analyze trends. No IP addresses, no cookies, no tracking, and data is automatically deleted after five years.",
        "<strong>11 languages</strong> : The whole site is fully translated into French, English, Spanish, Portuguese, Chinese, Japanese, Russian, Arabic, Hebrew, Greek and Swahili.",
        "<strong>Content Management System (Sveltia CMS)</strong> : the foundation's team can edit the questions, the level descriptions and the resources themselves, through a simple admin interface, with no developer involved and nothing to maintain.",
        "<strong>Resources section</strong> : hand-picked readings and references by the foundation, matched to the result of the test, so the experience ends with something actionable.",
        "<strong>A downloadable PDF</strong> : The user can download a personalized summary of their result.",
        "<strong>Deployment</strong> : The database and the application were deployed on Fondation 2100's OVH infrastructure.",
      ]),
    ],
    outcome: [
      p(
        "This was my first project working directly with a client with no technical background. Our main contacts were the directors of Fondation 2100. It pushed me to communicate as an engineer using plain language, translating technical decisions and progress into terms that made sense to them.",
      ),
      p("Beyond development, I was responsible for most of the project management:"),
      list([
        "<strong>Planning</strong> : I broke the project down into phases (needs scoping, writing the questions and scoring methodology, mockups, development, and deployment), and defined the deliverables, effort estimates, and delivery schedule for each.",
        "<strong>Team coordination</strong> : I split the tasks with my fellow contributor and organized our workflow.",
        "<strong>Client communication</strong> : I ran regular meetings with the client to share progress and present intermediate deliverables.",
        "<strong>Deployment</strong> : Working alongside Fondation 2100's technical director, I learned to deploy an application on OVHCloud.",
      ]),
      p(
        "The client was very satisfied with the result, praising the quality of the work, the speed of our responses, and the attention to detail in every round of revisions.",
      ),
    ],
    images: projectImages("future-check", [
      "FutureCheck introduction screen with the Fondation 2100 branding, the test overview and the \"Commencer le test\" button",
      "Optional profile step asking for age range, sector of activity, continent and professional status",
      "One of the ten questionnaire questions, with five multiple-choice answers and a progress bar",
      "Results screen showing a circular score gauge, the maturity level and a scale from Émergent to Proactif",
    ]),
    tech: ["nextdotjs", "react", "typescript", "mysql", "tailwindcss", "figma"],
    featured: true,
    year: 2026,
    links: {
      repo: "https://github.com/diegoaquinoh/2100-public",
    },
  },
  {
    slug: "comant-web-app",
    title: "Comant",
    summary: "An internal web application for project management, team organization and task distribution through tickets, used daily across CoreTechnologie.",
    context: [
      p(
        "During a three-month full-stack internship at CoreTechnologie, I worked on Comant, the company's internal application for managing projects, organizing teams and distributing work through tickets. I joined the project shortly before its deployment on the company's servers, so my first weeks were spent fixing bugs and polishing details ahead of the release.",
      ),
      p(
        "Once the application went live, my role shifted: the users were my own colleagues, and I gathered their feedback directly to identify pain points, improvements and new features worth building. I worked alongside my supervisor, splitting the tasks between us and agreeing on deadlines for each new feature we shipped.",
      ),
    ],
    solution: [
      p(
        "Comant has a Symfony/PHP backend with an object-oriented domain model and a MySQL database, paired with a front end built to be immediately usable by non-technical colleagues.",
      ),
      p("What I built and worked on:"),
      list([
        "<strong>Backend architecture</strong> : Object-oriented PHP with the Symfony framework, with dedicated classes for tickets, users and projects, and full CRUD operations against a MySQL database.",
        "<strong>Help section</strong> : A page where administrators can write and maintain documentation on how to use the application, its domain-specific vocabulary, and internal best practices.",
        "<strong>Ticket search</strong> : A search page letting users combine filters (project, product, creator, assignee, and more) to find the tickets they need, with the ability to save a search and reuse it later.",
        "<strong>Multi-view mode</strong> : Previously, selecting a ticket or a project opened its details in a new tab. I implemented a split layout where the list stays in the upper half of the page and the details render below, so users can browse through items and read their details without ever leaving the page.",
        "<strong>Interface and UX</strong> : I mocked up interfaces in Figma before building them with HTML, CSS, JavaScript and Bootstrap. I paid attention to the details of the user experience, making sure that the application was easy to use and that the most important information was always visible.",
      ]),
    ],
    outcome: [
      p(
        "What made this project valuable was the constant communication with the people actually using the application. Being able to talk directly to my colleagues meant I could hear their frustrations firsthand, and turn vague requests into concrete features that made their daily work easier.",
      ),
      p(
        "This was also my first professional experience. I paid close attention to the quality of the code I delivered, following the practices my supervisor passed on to me, and I learned how code makes its way to production using Perforce as the version control system. Working to agreed deadlines forced me to organize my own time, and translating user requests into well-scoped features turned out to be as much of a skill as writing the code itself.",
      ),
      p(
        "My supervisors were very satisfied with my work and valued the help at a moment when it counted: I joined right at deployment and through the first weeks of real usage, a demanding period where developers need to react quickly to whatever surfaces. The features I built were well received by my colleagues, who used them daily.",
      ),
    ],
    images: projectImages("comant-web-app", [
      "Comant landing page",
      "Comant research page",
      "Comant create research page",
      "Comant multiview ticket's list and details",
      "Comant help page",
      "Comant article from help page",
    ]),
    tech: ["symfony", "php", "mysql", "javascript", "figma"],
    featured: true,
    year: 2025,
    links: {
      demo: "",
      repo: "",
    },
  },
  {
    slug: "mtow-fac",
    title: "MTOW FAC",
    summary: "A takeoff performance calculator used by Colombian Air Force pilots to determine the maximum takeoff weight of the C-295 aircraft.",
    context: [
      p(
        "A captain of the Colombian Air Force reached out to me after an aircraft accident brought attention to a fragile part of the pre-flight routine: crews were computing the maximum takeoff weight (MTOW) of the C-295 aircraft by hand, reading values off printed performance charts and interpolating between them under time pressure. In aviation, a takeoff computation error does not forgive.",
      ),
      p(
        "He explained the operational problem, and gave me the official performance data and the exact computation methods used by the Air Force for the C-295. My job was to turn that material into a tool that was fast enough to be used in the cockpit and faithful enough to be trusted: same inputs, same numbers as the charts, every time.",
      ),
    ],   
    solution: [
      p(
        "An application the pilot opens, fills in with the conditions of the day, and reads a decision from. The pilot picks the aerodrome, enters the outside air temperature, the pressure altitude, the available runway length and the wind component, and states whether the runway is dry or wet. The application immediately returns the authorized takeoff weight, which factor is limiting it, the required runway length, and the other figures needed to validate the takeoff.",
      ),
      p("Key features I put in place:"),
      list([
        "<strong>Three takeoff modes</strong> : Normal takeoff, Short field takeoff, and CAPS 2017, which reads directly from the Air Force's technical charts. Each mode has its own data, its own thresholds and its own rules.",
        "<strong>Calculation engine</strong> : The engine reproduces the manual procedure step by step using the official formulas and tables. It is fully typed, versioned, and tested, so the results are always correct and traceable to the source.",
        "<strong>Limiting factor and operational status</strong> : Beyond the number, the application tells the pilot why the weight is limited (runway, climb gradient, both, or neither) and shows a color indicator.",
        "<strong>Data extraction from the official spreadsheets</strong> : The charts were delivered as Excel workbooks. I converted them into typed, versioned data tables embedded in the application.",
        "<strong>Cockpit-oriented interface</strong> : Dark theme, large touch targets, high-contrast readouts, and results laid out so the decisive number is the first thing seen.",
        "<strong>One codebase, three platforms</strong> : iOS, Android and browser from the same source. In practice it is used as a web application: no installation, no app store, and an update reaching every pilot instantly.",
        "<strong>Deployment</strong> : Deployed on Vercel as a static web build, connected to the repository so every change is published automatically.",
      ]),
    ],
    outcome: [
      p(
        "The captain uses the application on a daily basis. It then spread on its own: first to the pilots of his crew, then to other crews. What used to take several minutes of manual chart reading, with a real risk of error, now takes a few seconds.",
      ),
      p (
        "This was also a good opportunity for me to work in a domain I did not know. Since I had no aviation background, a big part of the work was reading the Air Force's charts and procedures until I could state the rule precisely enough to encode it, and going back to the pilot whenever a chart was ambiguous, rather than guessing."
      ),
      p(
        "The project was a reminder that software engineering is not just about writing code. It is about understanding the problem, the context, and the people who will use the solution. It is about making decisions that balance technical constraints with human factors, and about delivering a product that is not only functional but also usable and trustworthy.",
      ),
      p(
        "Most of my projects, at INSA Lyon or elsewhere, are academic or client work. Building something that active pilots rely on to secure a takeoff is a different kind of responsibility, and it is the project that reminded me most clearly why I chose computer engineering.",
      ),
    ],
    images: projectImages("mtow-fac", [
      "MTOW FAC dashboard with faculty activity charts",
      "MTOW FAC dashboard with faculty activity charts",
    ]),
    tech: ["nextdotjs", "react", "typescript", "tailwindcss"],
    featured: false,
    year: 2026,
    links: {
      demo: "https://mtow-fac.vercel.app",
      repo: "https://github.com/sebasl10/mtow-c295",
    },
  },
  {
    slug: "insa-shop",
    title: "INSA Shop",
    summary: "The official INSA shop platform : an online shop for students and a management tool for the team running it.",
    context: [
      p(
        "As a member of the Service Informatique Associatif, a student association at INSA Lyon that builds web applications and platforms for other associations and for campus life, I worked on the platform for INSA Shop, the school's official store.",
      ),
      p(
        "INSA Shop is run by students on a voluntary basis, and until then they were tracking sales and stock in Excel spreadsheets. This was workable at a small scale, but fragile as soon as the catalogue and the number of orders grew. They needed a single platform that would let them manage products, collections, stock, availability and orders, while also serving as an online shop where students could browse and buy their products.",
      ),
    ],
    solution: [
      p(
        "A React front end with a Next.js backend. Within the team, I owned the product management side and contributed to the dashboard.",
      ),
      p("What I worked on:"),
      list([
        "<strong>Product variations</strong> : The core of the product page was handling variations (size, colour, material) where a single product exists in many purchasable combinations, each with its own stock and availability. Modelling this cleanly was the most demanding part of the feature.",
        "<strong>Product lifecycle</strong> : Full creation, editing and deletion flows for products, designed so that store managers could maintain the catalogue themselves without any technical support.",
        "<strong>Payment history</strong> : A record of every transaction with its receipt, covering both online orders and in-person sales at the store, so the team has a single, reliable view of everything sold rather than two disconnected sources of truth.",
        "<strong>Management dashboard</strong> : I designed the landing page for managers, surfacing the figures they actually act on. For example : best-selling products, total sales, most recent orders, and products running low on stock.",
      ]),
    ],
    outcome: [
      p(
        "I joined this association because I wanted to work on projects that students actually use, alongside a team of developers from my own school, and to contribute to campus life beyond my coursework and personal projects.",
      ),
      p(
        "The most valuable part of this project was working directly with the INSA Shop managers. We started by gathering their needs to define the specifications, then held regular intermediate meetings to show our progress, collect their feedback and refine or add features accordingly. Presenting the work to them meant dropping the technical vocabulary entirely and explaining what we had built in terms that made sense to them. That constraint sharpened my ability to communicate with clients.",
      ),
      p(
        "Another interesting aspect of this project was working along with a team of developers. We split the work into tasks, agreed on deadlines, and coordinated our efforts to deliver a coherent product. This was my first experience working in a team on a real project, and it taught me how to collaborate effectively, share knowledge, and integrate different pieces of work into a single application.",
      ),
      p(
        "The application is now used by the students working at INSA Shop across every INSA campus in France, and the customer-facing version is currently in development.",
      ),
    ],
    images: projectImages("insa-shop", [
      "INSA Shop management dashboard 1",
      "INSA Shop management dashboard 2",
      "INSA Shop management dashboard 3",
      "INSA Shop product page 1",
      "INSA Shop product page 2",
      "INSA Shop product bills",
    ]),
    tech: ["react", "nextdotjs", "typescript", "postgresql"],
    featured: false,
    year: 2025,
    links: {
      demo: "",
      repo: "https://gitlab.com/sia-insa-lyon/BdEINSALyon/insashop.git",
    },
  },
  {
    slug: "filmograph-if",
    title: "Filmograph'IF",
    summary: "A semantic web explorer that maps the collaborations between actors and directors, querying DBpedia with SPARQL and using a locally hosted LLM.",
    context: [
      p(
        "Filmograph'IF was a five-person team project built around a single question: how do you make the semantic web usable by someone who has never written a query? DBpedia holds a vast, structured description of cinema (films, actors, directors) but reaching it means writing SPARQL, and reading the answer means parsing raw result tables.",
      ),
      p(
        "Our goal was to sit an interface on top of that, so the user can give the name of an actor or a director, and get back a picture of their career and the people they have worked with, without ever seeing a query.",
      ),
    ],
    solution: [
      p(
      "We built an API with FastAPI. The user enters the name of an actor or a director, and the application queries DBpedia in SPARQL to retrieve their filmography along with their collaborators, meaning the actors a director has worked with, or the directors an actor has worked for. The results are then presented in three complementary ways:",
    ),
    list([
      "<strong>Summary card</strong> : A structured view listing the person's films and the actors or directors they have collaborated with.",
      "<strong>Collaboration graph</strong> : An interactive graph rendering the links between actors, films and directors, which makes recurring partnerships visible at a glance in a way a list cannot.",
      "<strong>LLM-generated synthesis</strong> : An optional step that hands the SPARQL results to an LLM, which turns them into a written summary highlighting notable films and the people this person has worked with most often. The model is llama3:70b, hosted on the LIRIS laboratory's servers, which we called through the OpenAI Python library by pointing it at the OpenAI-compatible endpoint the server exposes.",
    ]),
    ],
    outcome: [
      p(
        "This was the first project where I integrated AI into a real application. I learned that structuring the data you feed the mode and phrasing the instruction precisely, are what determine the quality of the result, far more than the model itself."
      ),
      p(
        "It was also my first real contact with the semantic web. Writing SPARQL against DBpedia meant learning to think in terms of triples and ontologies rather than tables and joins, and dealing with the reality of open knowledge bases (inconsistent labels, missing properties, and entities that exist under several forms).",
      ),
      p(
        "Working as a team of five on a short project meant splitting the work along clear boundaries, like querying, visualization, AI synthesis and interface. We had to agree on the data structures that connected them early, so the pieces would fit together at the end.",
      ),
    ],
    images: projectImages("filmograph-if", [
      "Filmograph'IF landing page",
      "Filmograph'IF AI recap",
      "Filmograph'IF results graph",
    ]),
    tech: ["python", "fastapi"],
    featured: false,
    year: 2025,
    links: {
      demo: "",
      repo: "https://github.com/nicocalu/cineConnect",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const projectTechSlugs = [...new Set(projects.flatMap((project) => project.tech))];
