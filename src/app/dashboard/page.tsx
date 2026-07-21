import type { Metadata } from "next";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { ChessPulse } from "@/components/chess/ChessPulse";
import { KohliField } from "@/components/cricket/KohliField";
import {
  atmosphere,
  currentFocus,
  signalLog,
  statusFields,
} from "@/content/dashboard";
import { profile } from "@/content/profile";
import { getChessPulse } from "@/lib/chess";

export const metadata: Metadata = {
  title: "Mission Control",
};

export default async function DashboardPage() {
  const chess = await getChessPulse();
  const boardField = statusFields.find((f) => f.label === "Board");
  const fields = statusFields.map((field) => {
    if (field.label !== "Board") return field;
    return {
      ...field,
      value: chess.primary
        ? `${chess.primary.label} ${chess.primary.last ?? "—"}`
        : field.value,
      detail: chess.online
        ? `Best ${chess.primary?.best ?? "—"} · ${profile.chessUsername}`
        : boardField?.detail,
    };
  });

  return (
    <main className="room-shell">
      <RoomHeader
        room="Mission control"
        title="Alive status"
        body={`Signals, not dashboards-for-hire. Updated ${profile.lastUpdated}.`}
      />

      <Reveal>
        <GlassPanel strong className="mb-6 p-6 md:p-8">
          <p className="text-[10px] uppercase tracking-[0.24em] text-accent">
            Primary vector
          </p>
          <h2 className="display mt-2 text-3xl font-semibold md:text-4xl">
            {currentFocus.primary}
          </h2>
          <p className="mt-2 text-fg-muted">{currentFocus.secondary}</p>
        </GlassPanel>
      </Reveal>

      <Reveal className="mb-6">
        <ChessPulse data={chess} />
      </Reveal>

      <Reveal className="mb-6">
        <div id="inspiration">
          <KohliField />
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field, i) => (
          <Reveal key={field.label} delay={i * 0.04}>
            <GlassPanel className="h-full p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                {field.label}
              </p>
              <p className="display mt-3 text-xl font-semibold text-fg">
                {field.value}
              </p>
              {field.detail && (
                <p className="mt-2 text-sm text-fg-muted">{field.detail}</p>
              )}
            </GlassPanel>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <GlassPanel className="p-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent-warm">
              Atmosphere
            </p>
            <ul className="mt-5 space-y-4">
              {atmosphere.map((item) => (
                <li
                  key={item.label}
                  className="border-b border-glass-border/50 pb-4 last:border-0"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-fg-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-fg">{item.value}</p>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassPanel className="p-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
              Signal log
            </p>
            <ul className="mt-5 space-y-5">
              {signalLog.map((entry) => (
                <li key={entry.date + entry.title} className="flex gap-4">
                  <span className="display shrink-0 text-sm text-accent">
                    {entry.date}
                  </span>
                  <div>
                    <p className="font-medium text-fg">{entry.title}</p>
                    <p className="mt-1 text-sm text-fg-muted">{entry.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </Reveal>
      </div>
    </main>
  );
}
