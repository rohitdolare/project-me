import type { Metadata } from "next";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { storyChapters, philosophy } from "@/content/story";
import { quotes } from "@/content/quotes";

export const metadata: Metadata = {
  title: "Story",
};

export default function StoryPage() {
  return (
    <main className="room-shell">
      <RoomHeader
        room="Cinema · Story"
        title="The plot so far"
        body="Not an about page. Chapters with tension — quiet surface, sharp aim, endless forge, known enemy."
      />

      <div className="grid gap-4">
        {storyChapters.map((chapter, i) => (
          <Reveal key={chapter.id} delay={i * 0.05}>
            <GlassPanel className="grid gap-4 p-6 md:grid-cols-[140px_1fr] md:p-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-accent">
                  Act {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="display mt-2 text-2xl font-semibold">{chapter.title}</h2>
              </div>
              <p className="text-base leading-relaxed text-fg-muted md:text-lg">
                {chapter.body}
              </p>
            </GlassPanel>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <GlassPanel strong className="p-8 md:p-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
            {philosophy.headline}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {philosophy.pillars.map((p) => (
              <span
                key={p}
                className="rounded-full border border-glass-border bg-accent-dim px-4 py-2 text-sm text-fg"
              >
                {p}
              </span>
            ))}
          </div>
        </GlassPanel>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {quotes.map((q, i) => (
          <Reveal key={q.text} delay={i * 0.06}>
            <GlassPanel className="flex h-full flex-col justify-between p-6">
              <p className="display text-lg font-medium leading-snug text-fg">
                “{q.text}”
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                {q.context}
              </p>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
