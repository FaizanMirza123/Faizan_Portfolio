import { useState } from "react";
import { person } from "@/data/profile";

export default function Contact() {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Copying is blocked here. Select the address and copy it instead.");
    }
    window.setTimeout(() => setStatus(""), 2500);
  };

  return (
    <section id="contact" data-stage="5" className="section flex min-h-[80svh] items-center">
      <div className="wrap">
        <h2 className="h2">Contact</h2>
        <p className="lead">Email is the best way to reach me.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${person.email}`}
            className="break-all font-display text-[clamp(1.9rem,5vw,3.75rem)] leading-tight text-moon underline decoration-white/20 underline-offset-[10px] transition-colors hover:decoration-mint"
          >
            {person.email}
          </a>
          <button type="button" onClick={copy} className="btn-ghost text-sm">
            Copy address
          </button>
        </div>
        <p className="mt-3 min-h-6 text-sm text-mint" role="status">
          {status}
        </p>
        <ul className="mt-8 grid max-w-[40rem] gap-3 text-fog sm:grid-cols-2">
          <li>
            LinkedIn:{" "}
            <a className="link" href={person.linkedin.href} target="_blank" rel="noreferrer">
              faizan-saleh-6a0199247
            </a>
          </li>
          <li>
            GitHub:{" "}
            <a className="link" href={person.github.href} target="_blank" rel="noreferrer">
              FaizanMirza123
            </a>
          </li>
          <li>
            Phone:{" "}
            <a className="link" href={person.phoneHref}>
              {person.phone}
            </a>
          </li>
          <li>Based in {person.location} (UTC+5)</li>
        </ul>
      </div>
    </section>
  );
}
