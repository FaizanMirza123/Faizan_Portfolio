import { person } from "@/data/profile";

const external = { target: "_blank", rel: "noreferrer" } as const;

export default function Hero() {
  return (
    <section id="top" data-stage="0" className="relative flex min-h-[100svh] items-center">
      <div className="wrap pb-20 pt-28">
        <h1 className="font-display text-[clamp(4.5rem,13vw,11.5rem)] leading-[0.84] tracking-[-0.02em] text-moon">
          <span className="rise block" style={{ animationDelay: "250ms" }}>
            Faizan
          </span>
          <span className="rise block" style={{ animationDelay: "420ms" }}>
            Saleh
          </span>
        </h1>
        <p className="rise mt-9 max-w-[34rem] text-[1.3rem] leading-relaxed text-moon/90 md:text-[1.45rem]" style={{ animationDelay: "800ms" }}>
          I build LLM systems people talk to: voice agents, talking avatars, retrieval over real documents and automatic grading of student
          answers.
        </p>
        <p className="rise mt-4 max-w-[34rem] text-fog" style={{ animationDelay: "950ms" }}>
          Junior Software Engineer at Contour Software in Lahore. Research assistant on AI for Language Learning at FAST-NUCES from 2025 to
          2026.
        </p>
        <div className="rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "1100ms" }}>
          <a href="#projects" className="btn-primary">
            See my projects
          </a>
          <a href="#cv" className="btn-ghost">
            Generate my CV
          </a>
        </div>
        <ul className="rise mt-10 flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem]" style={{ animationDelay: "1250ms" }}>
          <li>
            <a className="link" href={person.github.href} {...external}>
              GitHub
            </a>
          </li>
          <li>
            <a className="link" href={person.linkedin.href} {...external}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={`mailto:${person.email}`}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
