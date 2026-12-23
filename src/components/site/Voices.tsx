import { testimonials } from "@/data/profile";

export default function Voices() {
  return (
    <section id="voices" data-stage="3" className="section">
      <div className="wrap">
        <h2 className="h2">Kind words</h2>
        <div className="mt-12 max-w-[40rem] space-y-14">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote className="font-display text-[1.75rem] leading-snug text-moon/95 md:text-[2.1rem]">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-fog">
                <img src={t.avatar} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                <span>
                  <span className="text-moon">{t.name}</span>, {t.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
