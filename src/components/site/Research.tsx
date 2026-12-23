import { projects, researchInterests } from "@/data/profile";

export default function Research() {
  const fyp = projects.find((p) => p.id === "interview");

  return (
    <section id="research" data-stage="1" className="section">
      <div className="wrap">
        <h2 className="h2">Research</h2>
        <p className="lead">
          Until late 2026 I was a part-time research assistant on <em>AI for Language Learning</em>, a funded FAST-NUCES project led by Dr.
          Summaira Sarfraz. I built the platform that faculty and students used every day, and designed the database schema and REST APIs behind
          its LLM-based pipeline that grades student responses automatically.
        </p>

        {fyp && (
          <div className="mt-16 max-w-[38rem]">
            <h3 className="h3">Final year project: {fyp.name}</h3>
            <p className="mt-2 text-fog">FAST-NUCES, 2025 to 2026. Graded A in both parts.</p>
            <p className="mt-4 text-moon/85">{fyp.site}</p>
            <p className="mt-3 text-sm text-fog">Built with {fyp.stack.join(", ")}.</p>
          </div>
        )}

        <div className="mt-16 max-w-[38rem]">
          <h3 className="h3">What I want to research</h3>
          <ul className="mt-6 space-y-3.5">
            {researchInterests.map((i) => (
              <li key={i.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="mt-[0.6rem] h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: i.color, boxShadow: `0 0 14px ${i.color}` }}
                />
                <span>
                  <span className="text-moon">{i.title}</span>
                  <span className="text-fog">: {i.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-fog">The coloured clusters in the background are these seven topics.</p>
        </div>
      </div>
    </section>
  );
}
