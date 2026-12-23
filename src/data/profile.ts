// Single source of truth for the site and every generated CV.
// Facts here are checked against Faizan's transcript, appointment and experience letters.

export type Role = "research" | "ai" | "backend" | "fullstack";

const ALL: Role[] = ["research", "ai", "backend", "fullstack"];

export interface Link {
  label: string;
  href: string;
}

export interface Bullet {
  text: string;
  roles: Role[];
}

export const person = {
  name: "Faizan Saleh",
  location: "Lahore, Pakistan",
  email: "faizanmirza4587@gmail.com",
  phone: "+92 300 9411439",
  phoneHref: "tel:+923009411439",
  linkedin: { label: "linkedin.com/in/faizan-saleh-6a0199247", href: "https://www.linkedin.com/in/faizan-saleh-6a0199247" },
  github: { label: "github.com/FaizanMirza123", href: "https://github.com/FaizanMirza123" },
  website: { label: "faizan-portfolio-dv8r.vercel.app", href: "https://faizan-portfolio-dv8r.vercel.app" },
};

export interface Interest {
  title: string;
  detail: string;
  color: string;
}

// Colours match the seven clusters the background point cloud forms in the Research section.
export const researchInterests: Interest[] = [
  { title: "LLM systems", detail: "retrieval, RAG and how to evaluate what models produce", color: "#00FFAA" },
  { title: "AI agents and voice AI", detail: "conversational agents that act on what people say", color: "#00AAFF" },
  { title: "Multimodal AI", detail: "talking avatars, lip-sync and speech", color: "#FF3C6E" },
  { title: "Software engineering and AI", detail: "testing and debugging AI systems, and AI for code", color: "#FFC857" },
  { title: "Serving AI in the cloud", detail: "cost, reliability and MLOps", color: "#8C7BFF" },
  { title: "AI in education", detail: "automatic grading and language learning", color: "#5CE1E6" },
  { title: "Human-AI interaction", detail: "how people respond to AI interviewers and tutors", color: "#FF8A5B" },
];

export const education = {
  degree: "BS Software Engineering",
  school: "FAST National University of Computer and Emerging Sciences (FAST-NUCES)",
  short: "FAST-NUCES",
  place: "Lahore, Pakistan",
  dates: "2022 – 2026",
  cgpa: "3.0 / 4.0",
  finalYearGpa: "3.17 / 4.0",
  fyp: "AI Interview System, graded A in both parts",
  coursework: [
    "Applied Artificial Intelligence",
    "Generative AI",
    "Design and Analysis of Algorithms",
    "Data Structures",
    "Database Systems",
    "Operating Systems",
    "Computer Networks",
    "Introduction to the Internet of Things",
    "Information Security",
    "Web Engineering",
    "Human Computer Interaction",
    "Software Design and Architecture",
    "Software Requirements Engineering",
    "Software Quality Engineering",
    "Software Re-Engineering",
    "Formal Methods",
    "Software for Mobile Devices",
    "Probability and Statistics",
    "Linear Algebra",
    "Operations Research",
  ],
};

export interface Job {
  id: string;
  kind: "industry" | "research";
  role: string;
  org: string;
  orgNote?: string;
  project?: string;
  place: string;
  dates: string;
  site: string;
  bullets: Bullet[];
}

export const jobs: Job[] = [
  {
    id: "contour",
    kind: "industry",
    role: "Junior Software Engineer",
    org: "Contour Software",
    orgNote: "part of Constellation Software Inc.",
    place: "Lahore",
    dates: "Jun 2026 – Present",
    site:
      "Features across the frontend and backend of AI-powered enterprise software, in TypeScript, Node.js, React and PostgreSQL. Code reviews, sprint planning and stand-ups with senior engineers, QA and product.",
    bullets: [
      {
        text: "Build and maintain features across the frontend and backend of AI-powered enterprise software in TypeScript, Node.js, React and PostgreSQL.",
        roles: ALL,
      },
      {
        text: "Take part in code reviews, sprint planning and stand-ups, working with senior engineers and with QA and product teams.",
        roles: ["backend"],
      },
    ],
  },
  {
    id: "fast-ra",
    kind: "research",
    role: "Research Assistant (part-time)",
    org: "FAST-NUCES",
    project: "AI for Language Learning: A Training Initiative for English Language Teachers. Funded project led by Dr. Summaira Sarfraz (PI).",
    place: "Lahore",
    dates: "Oct 2025 – Nov 2026",
    site:
      "On AI for Language Learning, a funded FAST-NUCES research project led by Dr. Summaira Sarfraz, I built the platform's React frontend and FastAPI services, used daily by faculty and students, and designed the database schema and REST APIs behind its LLM-based pipeline that grades student responses automatically.",
    bullets: [
      {
        text: "Designed the database schema and REST APIs behind the project's LLM-based evaluation pipeline, which grades student responses automatically.",
        roles: ALL,
      },
      {
        text: "Built the React frontend and FastAPI services of the project's platform, used daily by faculty and students.",
        roles: ALL,
      },
      {
        text: "Turned the requirements of non-technical faculty into working features.",
        roles: ["research"],
      },
    ],
  },
  {
    id: "fast-intern",
    kind: "research",
    role: "Summer Intern",
    org: "FAST School of Computing, FAST-NUCES",
    project: "FAST School of Computing Summer Internship Program, supervised by Dr. Aamir Wali.",
    place: "Lahore",
    dates: "Jun – Aug 2025",
    site: "The FAST School of Computing summer internship program, supervised by Dr. Aamir Wali.",
    bullets: [],
  },
  {
    id: "wesolvd",
    kind: "industry",
    role: "Software Engineer",
    org: "WeSolvd",
    place: "Lahore",
    dates: "Jun 2025 – Mar 2026",
    site:
      "Client web apps in React, Next.js and TypeScript with Express.js and FastAPI APIs; Python automation, n8n and Zapier workflows, voice AI and Shopify integrations; Docker on Linux with Azure DevOps pipelines. Cut one client's yearly infrastructure cost by 33%, from US$18K to US$12K.",
    bullets: [
      {
        text: "Built web applications for clients in React, Next.js and TypeScript, with REST APIs in Express.js and FastAPI covering authentication, validation and third-party integrations.",
        roles: ALL,
      },
      {
        text: "Cut one client's yearly infrastructure cost by 33% (US$18K to US$12K) by restructuring the architecture and deployment.",
        roles: ALL,
      },
      {
        text: "Built AI-driven automations: Python scripts, n8n and Zapier workflows, voice AI, and Shopify API integrations with custom dashboards.",
        roles: ["research", "ai", "backend"],
      },
      {
        text: "Investigated production issues in live client systems to find their root causes, and fixed them.",
        roles: ["backend", "fullstack"],
      },
      {
        text: "Deployed with Docker on Linux and Azure DevOps pipelines, and kept deployment documentation for the team.",
        roles: ["backend", "fullstack"],
      },
    ],
  },
  {
    id: "devblends",
    kind: "industry",
    role: "Backend Developer Intern",
    org: "Dev Blends",
    place: "Lahore",
    dates: "Jun – Aug 2024",
    site: "REST APIs in Node.js and Express.js with request validation and error handling, plus query and response-time optimization.",
    bullets: [
      { text: "Built REST APIs in Node.js and Express.js with request validation and error handling.", roles: ALL },
      {
        text: "Optimized database queries and API response times, using Git and code reviews in a professional team.",
        roles: ["backend"],
      },
    ],
  },
];

export interface Project {
  id: string;
  name: string;
  kind: string;
  year: string;
  stack: string[];
  site: string;
  bullets: Bullet[];
  link?: Link;
}

// Links are listed only for demos that answered on 24 Dec 2026.
export const projects: Project[] = [
  {
    id: "interview",
    name: "AI Interview System",
    kind: "Final year project, graded A",
    year: "2025 – 2026",
    stack: ["Retell AI", "Django", "Next.js", "React"],
    site:
      "A hiring portal where HR posts a job and collects applications. A voice agent interviews each candidate in real time and hands HR the key information as structured data, while a talking avatar, rendered from a 15 to 20 second video of the HR person and lip-synced to the agent's speech, gives the interview a human face.",
    bullets: [
      { text: "Hiring portal: HR posts a job and collects applications and CVs; candidates apply through it.", roles: ["research", "fullstack"] },
      {
        text: "Voice agent that interviews each candidate in real time, keeps the conversation going and hands HR the key information from the answers as structured data.",
        roles: ALL,
      },
      {
        text: "Talking-avatar interviewer: from a 15 to 20 second video of the HR person, it renders a realistic talking face lip-synced to the agent's speech with open-source lip-sync models.",
        roles: ALL,
      },
    ],
  },
  {
    id: "aed",
    name: "US AED Law Research Platform",
    kind: "Retrieval-augmented research tool",
    year: "2024",
    stack: ["React", "Python", "FastAPI", "PostgreSQL", "PgVector", "GPT-4o"],
    site:
      "The official legal sources on AED (defibrillator) laws for every US state, scraped and structured in PostgreSQL, with a filtering app to find the law by state and a RAG chatbot that answers from the collected documents.",
    bullets: [
      {
        text: "Scraped the official legal sources on AED (defibrillator) laws for every US state and structured them in PostgreSQL, with a filtering app to find the law by state.",
        roles: ALL,
      },
      { text: "Added a RAG chatbot (GPT-4o with PgVector) that answers users' questions from the collected documents.", roles: ALL },
    ],
    link: { label: "justia.dipietroassociates.com", href: "https://justia.dipietroassociates.com" },
  },
  {
    id: "chatify",
    name: "Chatify AI",
    kind: "RAG chatbot platform",
    year: "2024",
    stack: ["React", "Python", "FastAPI", "LangChain", "FAISS", "ChromaDB", "Docker"],
    site:
      "A production chatbot that takes PDFs, Excel files, web pages and APIs as knowledge sources and streams its answers in real time over WebSockets.",
    bullets: [
      {
        text: "Production chatbot with a React interface that ingests PDFs, Excel files, web pages and APIs as knowledge sources and streams answers in real time over WebSockets.",
        roles: ALL,
      },
    ],
    link: { label: "chatbot.dipietroassociates.com", href: "https://chatbot.dipietroassociates.com/preview-javascript.html" },
  },
  {
    id: "laws-api",
    name: "Laws API",
    kind: "Public REST API",
    year: "2024",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    site: "A documented REST API over scraped US constitutional and statutory data, with filtering, search and pagination, used by external clients.",
    bullets: [
      {
        text: "Documented REST API over scraped US constitutional and statutory data, with filtering, search and pagination, used by external clients.",
        roles: ALL,
      },
    ],
    link: { label: "aed.dipietroassociates.com", href: "https://aed.dipietroassociates.com" },
  },
  {
    id: "voice-api",
    name: "Voice Agent API",
    kind: "Real-time voice backend",
    year: "2025",
    stack: ["FastAPI", "WebSockets", "Speech-to-text"],
    site: "A real-time voice processing API: low-latency WebSocket communication, speech-to-text and conversation context management.",
    bullets: [
      {
        text: "Real-time voice processing API with low-latency WebSocket communication, speech-to-text and conversation context management.",
        roles: ALL,
      },
    ],
  },
  {
    id: "breevias",
    name: "Breevias",
    kind: "E-commerce platform",
    year: "2024",
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Vercel"],
    site:
      "A full-stack storefront built and deployed solo: a Next.js frontend on Vercel with SEO and lazy loading, and a FastAPI backend with authentication, products, orders and payments.",
    bullets: [
      {
        text: "Built and deployed a full-stack storefront solo: Next.js, React and TypeScript frontend on Vercel, with a FastAPI backend and PostgreSQL.",
        roles: ALL,
      },
      { text: "Backend covers authentication, product management, order processing and payment integration.", roles: ["backend", "fullstack"] },
      { text: "SEO optimization and lazy loading for faster page loads.", roles: ["fullstack"] },
    ],
  },
  {
    id: "shopify",
    name: "Shopify inventory analytics",
    kind: "SaaS built at WeSolvd",
    year: "2025",
    stack: ["Express.js", "MongoDB", "Shopify API"],
    site: "Inventory analytics and automated reorder suggestions for Shopify stores.",
    bullets: [{ text: "Inventory analytics and automated reorder suggestions for Shopify stores, built on the Shopify API.", roles: ALL }],
    link: { label: "benefab.duckdns.org/docs", href: "https://benefab.duckdns.org/docs" },
  },
];

export type SkillKey = "languages" | "ai" | "backend" | "frontend" | "data" | "infra";

export const skills: Record<SkillKey, { label: string; items: string[] }> = {
  ai: {
    label: "AI and LLMs",
    items: ["LLM APIs (OpenAI, Anthropic)", "RAG", "LangChain", "FAISS", "ChromaDB", "PgVector", "Voice agents (Retell AI)", "Speech-to-text"],
  },
  backend: { label: "Backend", items: ["FastAPI", "Node.js", "Express.js", "Django", "REST API design", "WebSockets", "Authentication"] },
  frontend: { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  data: { label: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "SQLite"] },
  infra: { label: "Infrastructure", items: ["Docker", "Linux", "Nginx", "CI/CD", "Azure DevOps", "Vercel", "Git"] },
  languages: { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
};

export const testimonials = [
  {
    quote:
      "Faizan demonstrated exceptional technical skills during the hackathon. His understanding of cybersecurity concepts was impressive.",
    name: "Junaid Mughal",
    title: "Senior Developer",
    avatar: "/Junaid.jpg",
  },
  {
    quote: "I'll definitely give you first priority in the future for any other interview opportunities that may come up.",
    name: "Alona King",
    title: "Software Engineer, Upwork",
    avatar: "/AK.png",
  },
];
