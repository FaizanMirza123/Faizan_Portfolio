import { jobs } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" data-stage="2" className="section">
      <div className="wrap">
        <h2 className="h2">Experience</h2>
        <ol className="relative mt-14 max-w-[40rem] border-l border-white/15 pl-8 md:pl-10">
          {jobs.map((j) => (
            <li key={j.id} className="relative pb-14 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-[0.55rem] h-2.5 w-2.5 rounded-full ring-4 ring-ink ${
                  j.kind === "research" ? "bg-mint shadow-[0_0_16px_#00FFAA]" : "bg-moon"
                } -left-[calc(2rem+5px)] md:-left-[calc(2.5rem+5px)]`}
              />
              <p className="text-sm tabular-nums text-fog">{j.dates}</p>
              <h3 className="mt-1 font-display text-[1.9rem] leading-tight text-moon md:text-[2.2rem]">{j.role}</h3>
              <p className="text-fog">
                {j.org}
                {j.orgNote ? `, ${j.orgNote}` : ""}, {j.place}
              </p>
              <p className="mt-3 text-moon/85">{j.site}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
