"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { SocialPills } from "@/components/glass/SocialPills";
import { ChessPulse } from "@/components/chess/ChessPulse";
import { InspirationPulse } from "@/components/cricket/InspirationPulse";
import { profile } from "@/content/profile";
import { currentFocus, signalLog } from "@/content/dashboard";
import type { ChessPulseData } from "@/lib/chess";

export function PortalHero({ chess }: { chess: ChessPulseData }) {
  const latest = signalLog[0];

  return (
    <main className="relative min-h-[100svh] overflow-hidden">
      <HeroCanvas />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
        <div className="mx-auto w-full max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-4 text-[11px] uppercase tracking-[0.32em] text-accent"
          >
            Portal · last signal {profile.lastUpdated}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="display max-w-4xl text-5xl font-bold leading-[0.95] text-fg md:text-7xl lg:text-8xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-5"
          >
            <SocialPills />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-6 max-w-xl text-lg text-fg-muted md:text-xl"
          >
            {profile.portalLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticLink
              href="/dashboard"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-fg transition hover:border-accent/40 hover:text-accent"
            >
              Enter mission control
              <ArrowUpRight size={16} />
            </MagneticLink>
            <MagneticLink
              href="/photography"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-fg-muted transition hover:text-accent"
            >
              Lens {profile.instagramHandle}
            </MagneticLink>
            <MagneticLink
              href="/story"
              className="rounded-full px-5 py-3 text-sm text-fg-muted transition hover:text-fg"
            >
              Read the myth
            </MagneticLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            <InspirationPulse />
            <GlassPanel className="p-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                Current focus
              </p>
              <p className="display mt-2 text-xl font-semibold text-fg">
                {currentFocus.primary}
              </p>
              <p className="mt-1 text-sm text-fg-muted">{currentFocus.secondary}</p>
            </GlassPanel>
            <GlassPanel className="p-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent-warm">
                Latest signal · {latest.date}
              </p>
              <p className="display mt-2 text-xl font-semibold text-fg">
                {latest.title}
              </p>
              <p className="mt-1 text-sm text-fg-muted">{latest.note}</p>
            </GlassPanel>
            <ChessPulse data={chess} compact className="h-full" />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
