import type { ReactNode } from "react";
// Static TrueType weights, so Chrome embeds real fonts in the PDF that CV parsers can read
// (variable and CFF-outline fonts end up as Type 3 glyph drawings).
import "@fontsource/geist/latin-400.css";
import "@fontsource/geist/latin-500.css";
import "@fontsource/geist/latin-600.css";
import { getCvRole, type SectionKey } from "@/data/cv";
import { education, jobs, person, projects, researchInterests, skills, type Job, type Project, type Role } from "@/data/profile";

const pick = <T extends { id: string }>(list: T[], ids: string[]) =>
  ids.map((id) => list.find((item) => item.id === id)).filter((item): item is T => Boolean(item));

const Sep = () => <span className="cv-sep" aria-hidden="true"> | </span>;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section">
      <h2 className="cv-h2">{title}</h2>
      {children}
    </section>
  );
}

function EntryHead({ title, org, dates, sub }: { title: ReactNode; org?: ReactNode; dates?: string; sub?: ReactNode }) {
  return (
    <>
      <div className="cv-row">
        <p className="cv-title">
          <strong>{title}</strong>
          {org ? <>, {org}</> : null}
        </p>
        {dates ? <p className="cv-date">{dates}</p> : null}
      </div>
      {sub ? <p className="cv-sub">{sub}</p> : null}
    </>
  );
}

function JobEntry({ job, role }: { job: Job; role: Role }) {
  const bullets = job.bullets.filter((b) => b.roles.includes(role));
  const org = job.orgNote ? `${job.org} (${job.orgNote}), ${job.place}` : `${job.org}, ${job.place}`;
  return (
    <div className="cv-entry">
      <EntryHead title={job.role} org={org} dates={job.dates} sub={job.project} />
      {bullets.length > 0 && (
        <ul className="cv-list">
          {bullets.map((b) => (
            <li key={b.text}>{b.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectEntry({ project, role }: { project: Project; role: Role }) {
  const bullets = project.bullets.filter((b) => b.roles.includes(role));
  return (
    <div className="cv-entry">
      <EntryHead
        title={project.name}
        org={project.kind}
        dates={project.year}
        sub={
          <>
            {project.stack.join(", ")}
            {project.link ? (
              <>
                <Sep />
                <a href={project.link.href}>{project.link.label}</a>
              </>
            ) : null}
          </>
        }
      />
      <ul className="cv-list">
        {bullets.map((b) => (
          <li key={b.text}>{b.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CvDocument({ role }: { role: Role }) {
  const cfg = getCvRole(role);
  const fyp = projects.find((p) => p.id === "interview");

  const sections: Record<SectionKey, ReactNode> = {
    summary: cfg.summary ? (
      <Section title="Summary">
        <p className="cv-p">{cfg.summary}</p>
      </Section>
    ) : null,
    interests: (
      <Section title="Research interests">
        <ul className="cv-list cv-list-tight">
          {researchInterests.map((i) => (
            <li key={i.title}>
              <strong>{i.title}:</strong> {i.detail}
            </li>
          ))}
        </ul>
      </Section>
    ),
    education: (
      <Section title="Education">
        <div className="cv-entry">
          <EntryHead title={education.degree} org={`${education.school}, ${education.place}`} dates={education.dates} />
          <p className="cv-p cv-edu">
            CGPA {education.cgpa}
            {cfg.gpaDetail ? `; final-year GPA ${education.finalYearGpa}` : ""}. Final year project: {education.fyp}.
          </p>
        </div>
      </Section>
    ),
    researchExperience: (
      <Section title="Research experience">
        {jobs
          .filter((j) => j.kind === "research")
          .map((j) => (
            <JobEntry key={j.id} job={j} role={role} />
          ))}
      </Section>
    ),
    fyp: fyp ? (
      <Section title="Final year project">
        <div className="cv-entry">
          <EntryHead title={fyp.name} org="FAST-NUCES, graded A in both parts" dates={fyp.year} sub={`Built with ${fyp.stack.join(", ")}`} />
          <ul className="cv-list">
            {fyp.bullets
              .filter((b) => b.roles.includes(role))
              .map((b) => (
                <li key={b.text}>{b.text}</li>
              ))}
          </ul>
        </div>
      </Section>
    ) : null,
    experience: (
      <Section title={cfg.experienceTitle}>
        {pick(jobs, cfg.experience).map((j) => (
          <JobEntry key={j.id} job={j} role={role} />
        ))}
      </Section>
    ),
    projects: (
      <Section title={cfg.projectsTitle}>
        {pick(projects, cfg.projects).map((p) => (
          <ProjectEntry key={p.id} project={p} role={role} />
        ))}
      </Section>
    ),
    skills: (
      <Section title="Technical skills">
        <p className="cv-p">
          {cfg.skillsOrder.map((key, i) => (
            <span key={key}>
              <strong>{skills[key].label}:</strong> {skills[key].items.join(", ")}
              {i < cfg.skillsOrder.length - 1 ? ". " : "."}
            </span>
          ))}
        </p>
      </Section>
    ),
    coursework: (
      <Section title="Relevant coursework">
        <p className="cv-p">{education.coursework.join(", ")}</p>
      </Section>
    ),
    references: (
      <Section title="References">
        <p className="cv-p">Available on request.</p>
      </Section>
    ),
  };

  return (
    <article className="cv-paper" aria-label={`${person.name}, CV for ${cfg.label.toLowerCase()} roles`}>
      <header className="cv-header">
        <h1 className="cv-name">{person.name}</h1>
        {cfg.headline ? <p className="cv-headline">{cfg.headline}</p> : null}
        <p className="cv-contact">
          <span>{person.location}</span>
          <Sep />
          <a href={person.phoneHref}>{person.phone}</a>
          <Sep />
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </p>
        <p className="cv-contact">
          <a href={person.linkedin.href}>{person.linkedin.label}</a>
          <Sep />
          <a href={person.github.href}>{person.github.label}</a>
          <Sep />
          <a href={person.website.href}>{person.website.label}</a>
        </p>
      </header>
      {cfg.order.map((key) => (
        <div key={key}>{sections[key]}</div>
      ))}
    </article>
  );
}
