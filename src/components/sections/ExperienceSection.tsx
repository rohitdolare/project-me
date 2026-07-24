"use client";

import { Reveal } from "@/components/motion/Reveal";
import { experience, experienceIntro } from "@/content/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell scroll-mt-24">
      <Reveal>
        <p className="section-label">{experienceIntro.headline}</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          A path of shipping, learning, and impact.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-fg-muted sm:text-base">{experienceIntro.body}</p>
      </Reveal>

      <div className="relative mt-10 sm:mt-14">
        <div
          className="absolute top-2 bottom-2 left-[0.55rem] w-px bg-gradient-to-b from-accent/50 via-line to-transparent md:left-[0.7rem]"
          aria-hidden
        />

        <ol className="space-y-0">
          {experience.map((job, index) => {
            const isLast = index === experience.length - 1;
            return (
              <Reveal key={job.id} delay={0.06 * index}>
                <li className="relative grid gap-3 pb-10 pl-10 last:pb-0 sm:gap-4 sm:pb-12 md:grid-cols-[minmax(0,11rem)_1fr] md:gap-8 md:pl-12">
                  <span
                    className="absolute top-1.5 left-0 flex h-5 w-5 items-center justify-center rounded-full border border-accent/40 bg-bg"
                    aria-hidden
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                  </span>

                  <div className="text-sm text-fg-muted md:pt-0.5">
                    <p className="font-medium text-fg">
                      {job.start} – {job.end}
                    </p>
                    <p className="mt-1">{job.type}</p>
                    <p className="mt-1 text-xs leading-snug">{job.location}</p>
                  </div>

                  <div className={isLast ? "pb-0" : "border-b border-line pb-10 sm:pb-12"}>
                    <h3 className="display text-lg font-semibold text-fg sm:text-xl md:text-2xl">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-sm text-accent sm:text-base">{job.company}</p>

                    <ul className="mt-4 space-y-2 sm:mt-5">
                      {job.highlights.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 text-sm leading-relaxed text-fg-muted sm:text-[0.95rem] before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-accent/60 before:content-['']"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    {job.featuredMoment && (
                      <p className="mt-4 border-l-2 border-accent-warm/50 pl-3 text-sm leading-relaxed text-fg sm:mt-5 sm:pl-4">
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-warm">
                          Highlight
                        </span>
                        {job.featuredMoment}
                      </p>
                    )}

                    <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                      {job.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full bg-accent-dim px-2.5 py-1 text-xs text-accent"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
