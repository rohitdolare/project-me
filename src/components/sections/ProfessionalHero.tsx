"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { HeroOrbit } from "@/components/graphics/HeroOrbit";

const spring = { type: "spring" as const, stiffness: 90, damping: 18 };

export function ProfessionalHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-14 pt-24 safe-x sm:px-5 sm:pb-20 sm:pt-28 md:px-10 md:pb-24">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 75% 35%, rgba(126,224,255,0.1), transparent 60%), radial-gradient(ellipse 45% 40% at 15% 80%, rgba(196,165,116,0.06), transparent 55%)",
        }}
      />

      <HeroOrbit className="pointer-events-none absolute top-[8%] right-[-18%] h-[min(72vw,28rem)] w-[min(72vw,28rem)] opacity-80 sm:top-[6%] sm:right-[-4%] sm:h-[min(55vw,34rem)] sm:w-[min(55vw,34rem)] md:right-0 md:h-[38rem] md:w-[38rem] lg:right-[4%]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.02 }}
          className="mb-6 flex flex-wrap items-center gap-4"
        >
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-accent/35 shadow-[0_0_0_4px_rgba(126,224,255,0.08)] sm:h-20 sm:w-20">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="80px"
              priority
              className="object-cover object-[center_18%]"
            />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-bg/40 px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] font-medium tracking-wide text-fg-muted">
              Open to opportunities
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.05 }}
          className="section-label mb-4 sm:mb-5"
        >
          {profile.role}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.12 }}
          className="display max-w-4xl text-[2.35rem] font-bold leading-[0.95] text-fg sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.2 }}
          className="mt-5 max-w-xl text-base text-fg-muted text-balance sm:mt-6 sm:text-lg md:text-xl"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.28 }}
          className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
        >
          <MagneticLink
            href="#contact"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110 sm:w-auto sm:min-h-11"
          >
            Contact
          </MagneticLink>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-5 py-2.5 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto sm:min-h-11"
          >
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-5 py-2.5 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto sm:min-h-11"
          >
            GitHub
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
