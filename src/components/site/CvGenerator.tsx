import { useState } from "react";
import { Link } from "react-router-dom";
import { cvPdfHref, cvRoles, getCvRole } from "@/data/cv";
import type { Role } from "@/data/profile";

export default function CvGenerator() {
  const [role, setRole] = useState<Role>("research");
  const cfg = getCvRole(role);

  return (
    <section id="cv" data-stage="4" className="section">
      <div className="wrap">
        <h2 className="h2">Generate a CV for your role</h2>
        <p className="lead">
          Each CV is generated from the same facts as this page, so the two always match. Choose the role you are hiring or supervising for.
        </p>

        <fieldset className="mt-10 max-w-[42rem]">
          <legend className="sr-only">Role</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {cvRoles.map((r) => (
              <label key={r.id} className={`role-option ${role === r.id ? "is-active" : ""}`}>
                <input type="radio" name="cv-role" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} className="sr-only" />
                <span className="block text-lg text-moon">{r.label}</span>
                <span className="block text-sm text-fog">{r.audience}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div key={role} className="terminal mt-6 max-w-[42rem]" aria-live="polite">
          <p>
            <span className="text-mint">$</span> generate-cv --role {role}
          </p>
          {cfg.terminal.map((line, i) => (
            <p key={line} className="term-line" style={{ animationDelay: `${120 + i * 140}ms` }}>
              <span className="text-volt">✓</span> {line}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to={`/cv/${role}`} className="btn-primary">
            Generate the {cfg.noun} CV
          </Link>
          <a href={cvPdfHref(role)} download className="btn-ghost">
            Download PDF
          </a>
        </div>
        <p className="mt-4 max-w-[42rem] text-sm text-fog">{cfg.leadsWith}</p>
      </div>
    </section>
  );
}
