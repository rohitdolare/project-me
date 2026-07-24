import { Reveal } from "@/components/motion/Reveal";
import { awards, awardsIntro } from "@/content/awards";

export function AwardsSection() {
  return (
    <section id="awards" className="section-shell scroll-mt-24">
      <Reveal>
        <p className="section-label">{awardsIntro.headline}</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          Recognition & credentials.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-fg-muted sm:text-base">
          {awardsIntro.body}
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
        {awards.map((award, i) => (
          <Reveal key={award.id} delay={0.05 * i}>
            <article className="border-t border-line pt-5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {award.kind === "award" ? "Award" : "Certification"}
                </p>
                <p className="text-xs text-fg-muted">{award.date}</p>
              </div>
              <h3 className="display mt-2 text-lg font-semibold text-fg sm:text-xl">
                {award.title}
              </h3>
              <p className="mt-1 text-sm text-accent-warm">{award.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {award.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
