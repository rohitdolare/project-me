import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { NodeMesh } from "@/components/graphics/NodeMesh";
import { profile } from "@/content/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-shell relative scroll-mt-24 overflow-hidden pb-20 sm:pb-24 md:pb-32"
    >
      <NodeMesh
        variant="contact"
        className="pointer-events-none absolute -right-8 bottom-8 hidden h-48 w-72 opacity-40 md:block lg:opacity-60"
      />

      <Reveal>
        <p className="section-label">Contact</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl lg:text-5xl">
          Let’s build something solid.
        </h2>
        <p className="mt-4 max-w-xl text-base text-fg-muted sm:text-lg">
          {profile.contactInvite}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:brightness-110 sm:w-auto"
          >
            <Mail size={16} />
            <span className="truncate">{profile.email}</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-6 py-3 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto"
          >
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-6 py-3 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto"
          >
            GitHub
            <ArrowUpRight size={14} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
