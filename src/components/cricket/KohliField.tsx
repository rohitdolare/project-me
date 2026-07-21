"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cricket } from "@/content/cricket";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { cn } from "@/lib/utils";

export function KohliField({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const current = cricket.photos[active];

  return (
    <GlassPanel className={cn("relative overflow-hidden p-0", className)}>
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[320px] aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <p className="text-[10px] uppercase tracking-[0.28em] text-accent-warm">
              {cricket.tag}
            </p>
            <h3 className="display mt-2 text-4xl font-semibold text-fg md:text-5xl">
              {cricket.headline}
            </h3>
            <p className="mt-2 text-lg text-accent">{cricket.subhead}</p>
            <p className="mt-1 text-xs text-fg-muted">{current.caption}</p>
          </div>
        </div>

        <div className="flex flex-col border-t border-glass-border lg:border-t-0 lg:border-l">
          <div className="p-6 md:p-8">
            <p className="text-sm leading-relaxed text-fg-muted md:text-base">
              {cricket.body}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {cricket.why.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-glass-border bg-bg/40 p-3"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-fg-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto grid grid-cols-3 gap-2 p-4 md:p-5">
            {cricket.photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "relative aspect-[3/4] overflow-hidden rounded-xl border transition",
                  active === i
                    ? "border-accent/70 shadow-[0_0_20px_rgba(126,224,255,0.2)]"
                    : "border-glass-border opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover object-top"
                  sizes="120px"
                />
              </button>
            ))}
          </div>

          <p className="border-t border-glass-border/60 px-5 py-3 text-[10px] leading-relaxed text-fg-muted">
            Photos via Wikimedia Commons · {current.credit}
          </p>
        </div>
      </div>
    </GlassPanel>
  );
}
