import { projects } from "@/data/profile";
import Tilt from "./Tilt";

export default function Projects() {
  return (
    <section id="projects" data-stage="3" className="section">
      <div className="wrap">
        <h2 className="h2">Projects</h2>
        <p className="lead">Things I have built and shipped, most of them for real users. Links go to the ones that are online today.</p>
        <ul className="mt-14 max-w-[44rem]">
          {projects.map((p) => (
            <li key={p.id} className="border-t border-white/10 last:border-b">
              <Tilt className="-mx-4 rounded-2xl px-4 py-8 hover:bg-ink-2/70 md:-mx-6 md:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display text-[2rem] leading-tight text-moon md:text-[2.5rem]">{p.name}</h3>
                  <p className="text-sm tabular-nums text-fog">{p.year}</p>
                </div>
                <p className="text-fog">{p.kind}</p>
                <p className="mt-3 text-moon/85">{p.site}</p>
                <p className="mt-3 text-sm text-fog">{p.stack.join(", ")}</p>
                {p.link && (
                  <a className="link mt-4 inline-block text-sm" href={p.link.href} target="_blank" rel="noreferrer">
                    Open {p.link.label}
                  </a>
                )}
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
