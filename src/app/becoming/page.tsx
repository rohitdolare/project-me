"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { pillars } from "@/content/becoming";
import { cn } from "@/lib/utils";

export default function BecomingPage() {
  const [active, setActive] = useState(pillars[0].id);
  const current = pillars.find((p) => p.id === active) ?? pillars[0];

  return (
    <main className="room-shell">
      <RoomHeader
        room="Constellation · Becoming"
        title="Six forges. One self."
        body="Not progress bars. Nodes in a private constellation — tap a star, read the signal."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="relative mx-auto aspect-square max-w-lg">
            <div className="absolute inset-[12%] rounded-full border border-glass-border/60" />
            <div className="absolute inset-[28%] rounded-full border border-accent/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass-strong flex h-28 w-28 items-center justify-center rounded-full text-center">
                <p className="display text-sm font-semibold leading-tight text-accent">
                  Stronger
                  <br />
                  not finished
                </p>
              </div>
            </div>
            {pillars.map((pillar, i) => {
              const angle = (i / pillars.length) * Math.PI * 2 - Math.PI / 2;
              const r = 42;
              const x = 50 + r * Math.cos(angle);
              const y = 50 + r * Math.sin(angle);
              const isActive = active === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActive(pillar.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <motion.span
                    layout
                    className={cn(
                      "glass flex h-16 w-16 items-center justify-center rounded-full text-[10px] uppercase tracking-[0.12em] transition md:h-20 md:w-20 md:text-[11px]",
                      isActive
                        ? "border-accent/50 text-accent shadow-[0_0_30px_rgba(126,224,255,0.25)]"
                        : "text-fg-muted hover:text-fg",
                    )}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    {pillar.name.slice(0, 4)}
                  </motion.span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.35 }}
            >
              <GlassPanel strong className="min-h-[280px] p-8">
                <p className="text-[10px] uppercase tracking-[0.24em] text-accent">
                  Node · {current.id}
                </p>
                <h2 className="display mt-3 text-4xl font-semibold">{current.name}</h2>
                <p className="mt-2 text-lg text-accent-warm">{current.signal}</p>
                <p className="mt-6 text-base leading-relaxed text-fg-muted">
                  {current.focus}
                </p>
              </GlassPanel>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </main>
  );
}
