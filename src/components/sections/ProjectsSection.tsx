import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectPattern } from "@/components/graphics/ProjectPattern";
import { codingIntro, projects } from "@/content/projects";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusLabel: Record<Project["status"], string> = {
  active: "Active",
  paused: "Paused",
  shipped: "Shipped",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-line transition",
        "hover:border-accent/40",
      )}
    >
      <div className="relative h-28 overflow-hidden border-b border-line sm:h-32">
        <ProjectPattern id={project.id} />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent" />
        <p className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
          {statusLabel[project.status]}
          {project.year ? ` · ${project.year}` : ""}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="display text-xl font-semibold text-fg transition group-hover:text-accent sm:text-2xl">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-fg-muted transition group-hover:text-accent"
          />
        </div>

        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-fg-muted">
          {project.summary}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((h) => (
              <li key={h} className="text-sm text-fg-muted/90">
                · {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-fg"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell scroll-mt-24">
      <Reveal>
        <p className="section-label">{codingIntro.headline}</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          Selected builds.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-fg-muted sm:text-base">
          {codingIntro.body}
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={0.06 * i}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
