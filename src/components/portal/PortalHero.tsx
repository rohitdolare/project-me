"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { SocialPills } from "@/components/glass/SocialPills";
import { ChessPulse } from "@/components/chess/ChessPulse";
import { InspirationPulse } from "@/components/cricket/InspirationPulse";
import { Reveal } from "@/components/motion/Reveal";
import { profile } from "@/content/profile";
import { currentFocus, signalLog } from "@/content/dashboard";
import { exploreLinks } from "@/content/site";
import { cricket } from "@/content/cricket";
import { photos } from "@/content/photos";
import { storyChapters } from "@/content/story";
import type { ChessPulseData } from "@/lib/chess";

const spring = { type: "spring" as const, stiffness: 90, damping: 18 };

export function PortalHero({ chess }: { chess: ChessPulseData }) {
  const latest = signalLog[0];
  const aboutTeaser = storyChapters[0];
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.35]);

  return (
    <main className="relative overflow-x-hidden">
      <section ref={heroRef} className="relative min-h-[100svh] overflow-hidden">
        <HeroCanvas />

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-28 sm:pb-12 md:px-10 md:pb-14"
        >
          <div className="mx-auto w-full max-w-6xl">
            <motion.p
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ ...spring, delay: 0.05 }}
              className="mb-4 text-[11px] uppercase tracking-[0.28em] text-accent"
            >
              {profile.role} · Updated {profile.lastUpdated}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 56, scale: 0.96, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ ...spring, delay: 0.12 }}
              className="display max-w-4xl text-[2.75rem] font-bold leading-[0.95] text-fg sm:text-6xl md:text-7xl lg:text-8xl"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.22 }}
              className="mt-5"
            >
              <SocialPills />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.3 }}
              className="mt-6 max-w-2xl text-base text-fg-muted sm:text-lg md:text-xl"
            >
              {profile.portalLine}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticLink
                href="/dashboard"
                className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-fg transition hover:border-accent/40 hover:text-accent"
              >
                See what I’m doing now
                <ArrowUpRight size={16} />
              </MagneticLink>
              <MagneticLink
                href="/photography"
                className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-3 text-sm text-fg-muted transition hover:text-accent"
              >
                Photos · {profile.instagramHandle}
              </MagneticLink>
              <MagneticLink
                href="/story"
                className="inline-flex min-h-11 items-center rounded-full px-5 py-3 text-sm text-fg-muted transition hover:text-fg"
              >
                About me
              </MagneticLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.48 }}
              className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div className="sm:col-span-2 lg:col-span-1">
                <InspirationPulse />
              </div>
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
                  Latest update · {latest.date}
                </p>
                <p className="display mt-2 text-xl font-semibold text-fg">
                  {latest.title}
                </p>
                <p className="mt-1 text-sm text-fg-muted">{latest.note}</p>
              </GlassPanel>
              <ChessPulse data={chess} compact className="h-full" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 md:px-10 md:py-20">
        <Reveal y={48}>
          <p className="mb-5 text-[11px] uppercase tracking-[0.24em] text-accent">
            Explore
          </p>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exploreLinks.map((link, i) => (
            <Reveal key={link.href} delay={i * 0.05} y={40}>
              <Link
                href={link.href}
                className="glass group flex min-h-[96px] items-start justify-between gap-3 rounded-2xl p-5 transition hover:border-accent/40"
              >
                <div>
                  <p className="display text-lg font-semibold text-fg group-hover:text-accent">
                    {link.label}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted">{link.detail}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="mt-1 shrink-0 text-fg-muted group-hover:text-accent"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-5 py-10 md:px-10 md:py-16">
        <Reveal y={56} className="mx-auto w-full max-w-6xl">
          <GlassPanel className="overflow-hidden p-0">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[280px] sm:min-h-[340px]">
                <Image
                  src={cricket.photos[0].src}
                  alt={cricket.photos[0].alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-bg/90" />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-accent-warm">
                  {cricket.tag}
                </p>
                <h2 className="display mt-3 text-3xl font-semibold text-fg md:text-4xl">
                  {cricket.headline}
                </h2>
                <p className="mt-2 text-accent">{cricket.subhead}</p>
                <p className="mt-4 text-sm leading-relaxed text-fg-muted md:text-base">
                  {cricket.body}
                </p>
                <Link
                  href="/dashboard#inspiration"
                  className="glass mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-4 py-2 text-sm transition hover:text-accent"
                >
                  See the full gallery <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </GlassPanel>
        </Reveal>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-5 py-12 md:px-10 md:py-16">
        <Reveal y={40}>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-accent">
                Photography
              </p>
              <h2 className="display mt-2 text-3xl font-semibold md:text-4xl">
                Frames worth keeping
              </h2>
            </div>
            <Link
              href={profile.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm hover:text-accent"
            >
              {profile.instagramHandle} <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {photos.slice(0, 4).map((photo, i) => (
            <Reveal key={photo.src} delay={i * 0.06} y={48}>
              <Link
                href="/photography"
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-glass-border"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 text-sm text-fg">
                  {photo.caption}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-8 md:px-10 md:pb-28">
        <Reveal y={48}>
          <GlassPanel strong className="p-6 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-accent">
              About me
            </p>
            <h2 className="display mt-3 text-3xl font-semibold md:text-4xl">
              {aboutTeaser.title}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-muted md:text-lg">
              {aboutTeaser.body}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-muted md:text-lg">
              {profile.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/story"
                className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm transition hover:text-accent"
              >
                Read more about me <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-full px-5 py-2.5 text-sm text-fg-muted transition hover:text-fg"
              >
                Contact
              </Link>
            </div>
          </GlassPanel>
        </Reveal>
      </section>
    </main>
  );
}
