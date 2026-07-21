"use client";

import dynamic from "next/dynamic";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { places, planned, travelIntro, treks } from "@/content/travel";

const TravelMap = dynamic(
  () => import("@/components/travel/TravelMap").then((m) => m.TravelMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] items-center justify-center rounded-3xl border border-glass-border bg-bg-elevated text-sm text-fg-muted">
        Loading map…
      </div>
    ),
  },
);

export function TravelRoom() {
  return (
    <main className="room-shell">
      <RoomHeader room="Travel" title={travelIntro.headline} body={travelIntro.body} />

      <Reveal className="mb-8">
        <TravelMap places={places} />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <GlassPanel className="p-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
              Places I’ve visited
            </p>
            <ul className="mt-5 space-y-4">
              {places.map((place) => (
                <li
                  key={place.name}
                  className="flex items-baseline justify-between gap-3 border-b border-glass-border/40 pb-3"
                >
                  <div>
                    <p className="font-medium text-fg">{place.name}</p>
                    <p className="text-sm text-fg-muted">{place.note}</p>
                  </div>
                  <span className="shrink-0 text-xs text-fg-muted">{place.year}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </Reveal>

        <div className="space-y-4">
          <Reveal delay={0.05}>
            <GlassPanel className="p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent-warm">
                Treks
              </p>
              <ul className="mt-5 space-y-4">
                {treks.map((trek) => (
                  <li key={trek.name}>
                    <p className="display text-lg font-semibold">{trek.name}</p>
                    <p className="text-sm text-fg-muted">
                      {trek.region} · {trek.year}
                    </p>
                    <p className="mt-1 text-sm text-fg-muted">{trek.note}</p>
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassPanel strong className="p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                Want to visit next
              </p>
              <ul className="mt-4 space-y-2">
                {planned.map((item) => (
                  <li key={item} className="text-fg-muted">
                    → {item}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
