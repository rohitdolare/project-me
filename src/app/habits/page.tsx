import type { Metadata } from "next";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { disciplines, dreams, forgeIntro, goals } from "@/content/habits";

export const metadata: Metadata = {
  title: "Forge",
};

export default function HabitsPage() {
  return (
    <main className="room-shell">
      <RoomHeader room="Forge · Disciplines" title={forgeIntro.headline} body={forgeIntro.body} />

      <div className="grid gap-4 md:grid-cols-2">
        {disciplines.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.05}>
            <GlassPanel className="h-full p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                Discipline · {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="display mt-3 text-3xl font-semibold">{d.name}</h2>
              <p className="mt-3 text-fg">{d.focus}</p>
              <p className="mt-2 text-sm text-fg-muted">{d.ritual}</p>
            </GlassPanel>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <GlassPanel strong className="p-6 md:p-8">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent-warm">
              Active goals
            </p>
            <ul className="mt-5 space-y-5">
              {goals.map((g) => (
                <li key={g.title}>
                  <p className="display text-lg font-semibold">{g.title}</p>
                  <p className="mt-1 text-sm text-fg-muted">{g.detail}</p>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassPanel className="p-6 md:p-8">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
              Horizon
            </p>
            <ul className="mt-5 space-y-3">
              {dreams.map((dream) => (
                <li
                  key={dream}
                  className="border-l-2 border-accent/40 pl-4 text-fg-muted"
                >
                  {dream}
                </li>
              ))}
            </ul>
          </GlassPanel>
        </Reveal>
      </div>
    </main>
  );
}
