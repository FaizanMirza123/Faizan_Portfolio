import cvFiles from "./cv-files.json";
import type { Role, SkillKey } from "./profile";

export type SectionKey =
  | "summary"
  | "interests"
  | "education"
  | "researchExperience"
  | "fyp"
  | "experience"
  | "projects"
  | "skills"
  | "coursework"
  | "references";

export interface CvRole {
  id: Role;
  label: string;
  noun: string;
  audience: string;
  headline?: string;
  summary?: string;
  file: string;
  leadsWith: string;
  terminal: string[];
  order: SectionKey[];
  experience: string[];
  experienceTitle: string;
  projects: string[];
  projectsTitle: string;
  skillsOrder: SkillKey[];
  gpaDetail: boolean;
}

const files = cvFiles.files as Record<Role, string>;

export const cvRoles: CvRole[] = [
  {
    id: "research",
    label: "Research",
    noun: "research",
    audience: "PhD and thesis-MS applications",
    file: files.research,
    leadsWith: "Research experience, the final year project and research interests come first.",
    terminal: [
      "research experience first: AI for Language Learning, FAST-NUCES",
      "final year project: AI Interview System, graded A",
      "seven research interests, coursework and final-year GPA",
      "A4 PDF with selectable text, ready to attach",
    ],
    order: ["interests", "education", "researchExperience", "fyp", "experience", "projects", "skills", "coursework", "references"],
    experience: ["contour", "wesolvd", "devblends"],
    experienceTitle: "Industry experience",
    projects: ["aed", "chatify", "laws-api", "voice-api"],
    projectsTitle: "Selected projects",
    skillsOrder: ["ai", "backend", "data", "infra", "frontend", "languages"],
    gpaDetail: true,
  },
  {
    id: "ai",
    label: "AI and LLM engineer",
    noun: "AI and LLM engineer",
    audience: "AI, ML and LLM engineering roles",
    headline: "Software Engineer, AI and LLM systems",
    summary:
      "Software engineer who builds LLM systems that people use: retrieval over real documents, voice agents, a talking-avatar interviewer, and LLM-based grading for a funded university research project. 1.5+ years shipping production systems in Python and TypeScript.",
    file: files.ai,
    leadsWith: "RAG, agents, voice AI and LLM evaluation work come first.",
    terminal: [
      "summary: LLM systems, RAG and voice agents",
      "projects: AI Interview System, AED law RAG platform, Chatify AI",
      "skills: AI and LLM tools listed first",
      "A4 PDF with selectable text",
    ],
    order: ["summary", "experience", "projects", "skills", "education"],
    experience: ["contour", "fast-ra", "wesolvd", "devblends"],
    experienceTitle: "Experience",
    projects: ["interview", "aed", "chatify"],
    projectsTitle: "Projects",
    skillsOrder: ["ai", "backend", "data", "infra", "frontend", "languages"],
    gpaDetail: false,
  },
  {
    id: "backend",
    label: "Backend engineer",
    noun: "backend engineer",
    audience: "Backend and platform roles",
    headline: "Backend Software Engineer",
    summary:
      "Backend-focused software engineer with 1.5+ years of production work: REST APIs in FastAPI and Express.js, PostgreSQL, MongoDB and Redis, and Docker on Linux with Azure DevOps pipelines. Cut one client's yearly infrastructure cost by 33% by restructuring its architecture and deployment.",
    file: files.backend,
    leadsWith: "APIs, databases, deployment and the 33% cost cut come first.",
    terminal: [
      "summary: APIs, databases, Docker and CI/CD",
      "projects: Laws API, Breevias, Voice Agent API",
      "skills: backend, databases and infrastructure listed first",
      "A4 PDF with selectable text",
    ],
    order: ["summary", "experience", "projects", "skills", "education"],
    experience: ["contour", "fast-ra", "wesolvd", "devblends"],
    experienceTitle: "Experience",
    projects: ["laws-api", "breevias", "voice-api"],
    projectsTitle: "Projects",
    skillsOrder: ["backend", "data", "infra", "languages", "ai", "frontend"],
    gpaDetail: false,
  },
  {
    id: "fullstack",
    label: "Full-stack engineer",
    noun: "full-stack engineer",
    audience: "Full-stack and product engineering roles",
    headline: "Full-Stack Software Engineer",
    summary:
      "Full-stack software engineer with 1.5+ years of production work: React and Next.js frontends with the FastAPI and Express.js APIs behind them. Now building AI-powered enterprise software at Contour Software.",
    file: files.fullstack,
    leadsWith: "React and Next.js products, and the APIs behind them, come first.",
    terminal: [
      "summary: React, Next.js and the APIs behind them",
      "projects: Breevias, AED law platform, AI Interview System",
      "skills: frontend and backend listed first",
      "A4 PDF with selectable text",
    ],
    order: ["summary", "experience", "projects", "skills", "education"],
    experience: ["contour", "fast-ra", "wesolvd", "devblends"],
    experienceTitle: "Experience",
    projects: ["breevias", "aed", "interview"],
    projectsTitle: "Projects",
    skillsOrder: ["frontend", "backend", "data", "infra", "ai", "languages"],
    gpaDetail: false,
  },
];

export const isRole = (value: string | undefined): value is Role => cvRoles.some((r) => r.id === value);

export const getCvRole = (role: Role): CvRole => cvRoles.find((r) => r.id === role) ?? cvRoles[0];

export const cvPdfHref = (role: Role) => `/cv/${getCvRole(role).file}`;
