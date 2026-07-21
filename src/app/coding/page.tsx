import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { codingIntro, projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Lab",
};

const statusColor = {
  active: "text-accent",
  paused: "text-accent-warm",
  shipped: "text-fg-muted",
};

export default function CodingPage() {
  return (
    <main className="room-shell">
      <RoomHeader room="Lab · Coding" title={codingIntro.headline} body={codingIntro.body} />

      <div className="grid gap-4">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.05}>
            <GlassPanel className="p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p
                    className={cn(
                      "text-[10px] uppercase tracking-[0.22em]",
                      statusColor[project.status],
                    )}
                  >
                    {project.status}
                  </p>
                  <h2 className="display mt-2 text-2xl font-semibold md:text-3xl">
                    {project.title}
                  </h2>
                </div>
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-fg-muted transition hover:text-accent"
                  >
                    Open <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
              <p className="mt-4 max-w-2xl text-fg-muted">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-glass-border px-3 py-1 text-xs text-fg-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <GlassPanel strong className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-accent">GitHub</p>
            <p className="mt-1 text-fg-muted">Wire your profile when ready — structure is waiting.</p>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:text-accent"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
        </GlassPanel>
      </Reveal>
    </main>
  );
}
