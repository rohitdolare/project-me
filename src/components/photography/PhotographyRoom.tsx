"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";
import { RoomHeader } from "@/components/glass/RoomHeader";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { photoIntro, photos } from "@/content/photos";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export function PhotographyRoom() {
  const [active, setActive] = useState(0);
  const current = photos[active];

  return (
    <main className="room-shell !max-w-7xl">
      <RoomHeader
        room="Darkroom · Photography"
        title={photoIntro.headline}
        body={photoIntro.body}
      />

      <Reveal className="mb-6">
        <a
          href={profile.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="block"
        >
          <GlassPanel
            strong
            className="group flex flex-wrap items-center justify-between gap-4 p-6 transition hover:border-accent/40 md:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-dim text-accent">
                <Camera size={22} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                  Lens · Instagram
                </p>
                <p className="display mt-1 text-2xl font-semibold text-fg">
                  {profile.instagramHandle}
                </p>
                <p className="mt-1 text-sm text-fg-muted">
                  Live frames live here — open the feed.
                </p>
              </div>
            </div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-fg transition group-hover:text-accent">
              Open Instagram <ArrowUpRight size={14} />
            </span>
          </GlassPanel>
        </a>
      </Reveal>

      <Reveal>
        <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-3xl border border-glass-border">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                  {current.location}
                </p>
                <p className="display mt-2 text-2xl font-semibold md:text-3xl">
                  {current.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-[4/5] overflow-hidden rounded-2xl border transition",
              active === i
                ? "border-accent/60 shadow-[0_0_24px_rgba(126,224,255,0.2)]"
                : "border-glass-border opacity-70 hover:opacity-100",
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
              sizes="160px"
            />
          </button>
        ))}
      </div>
    </main>
  );
}
