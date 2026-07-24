import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { NodeMesh } from "@/components/graphics/NodeMesh";
import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <section id="about" className="section-shell scroll-mt-24">
      <Reveal>
        <p className="section-label">About</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          Product-minded engineer shipping web and mobile.
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-[auto_1.35fr_1fr] md:items-start md:gap-10 lg:gap-14">
        <Reveal delay={0.05}>
          <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-2xl border border-glass-border sm:h-32 sm:w-32 md:mx-0">
            <Image
              src={profile.photo}
              alt={`${profile.name} — profile photo`}
              fill
              sizes="128px"
              className="object-cover object-[center_18%]"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="text-base leading-relaxed text-fg-muted text-balance sm:text-lg">
            {profile.about}
          </p>
          <p className="mt-4 text-sm text-fg-muted">
            Based in {profile.location} · From {profile.hometown}
          </p>
        </Reveal>

        <Reveal delay={0.14} className="relative">
          <NodeMesh className="pointer-events-none absolute -top-6 -right-4 hidden h-36 w-full max-w-[18rem] opacity-50 sm:block md:opacity-70" />
          <p className="relative mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-fg-muted">
            Core stack
          </p>
          <ul className="relative flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-line bg-bg/30 px-3 py-1.5 text-sm text-fg backdrop-blur-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
